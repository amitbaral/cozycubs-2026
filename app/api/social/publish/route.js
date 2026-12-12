import { NextResponse } from 'next/server';
import { studioAuthError } from '../../../../src/lib/auth';
import { clean, clientIp, isRateLimited, jsonError, readJson } from '../../../../src/lib/forms';
import { SITE_URL } from '../../../../src/lib/site';

const GRAPH = 'https://graph.facebook.com/v19.0';
const PLATFORMS = ['facebook', 'instagram'];

async function graphPost(path, params) {
  const res = await fetch(`${GRAPH}/${path}`, { method: 'POST', body: new URLSearchParams(params) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error || !data.id) {
    throw new Error(data.error?.message || `Meta returned HTTP ${res.status}`);
  }
  return data;
}

async function publishToInstagram({ accountId, token, imageUrl, text }) {
  const container = await graphPost(`${accountId}/media`, { image_url: imageUrl, caption: text, access_token: token });
  const published = await graphPost(`${accountId}/media_publish`, { creation_id: container.id, access_token: token });

  // The post is live at this point, so a failed permalink lookup must not turn it into an error.
  const permalink = await fetch(`${GRAPH}/${published.id}?fields=permalink&access_token=${encodeURIComponent(token)}`)
    .then((res) => res.json())
    .then((data) => data.permalink)
    .catch(() => null);
  return { postId: published.id, postUrl: permalink || 'https://www.instagram.com/ocozycubso' };
}

async function publishToFacebook({ pageId, token, imageUrl, text }) {
  const post = await graphPost(`${pageId}/feed`, { message: text, link: imageUrl, access_token: token });
  const [page, story] = post.id.split('_');
  return { postId: post.id, postUrl: story ? `https://www.facebook.com/${page}/posts/${story}` : `https://www.facebook.com/${post.id}` };
}

export async function POST(request) {
  if (await isRateLimited(`social:${clientIp(request)}`, 30)) return jsonError('Too many requests. Please try again later.', 429);
  const authError = studioAuthError(request);
  if (authError) return authError;

  const body = await readJson(request);
  if (!body) return jsonError('Invalid request body.');

  const platform = PLATFORMS.includes(body.platform) ? body.platform : 'facebook';
  const caption = clean(body.caption, 5000);
  if (!caption) return jsonError('Write a caption before publishing.');
  const hashtags = (Array.isArray(body.hashtags) ? body.hashtags : [body.hashtags])
    .map((tag) => clean(tag, 100))
    .filter(Boolean)
    .join(' ');
  const text = hashtags ? `${caption}\n\n${hashtags}` : caption;

  // Meta downloads the image itself, so an uploaded preview (a data: URL) can't be published.
  let imageUrl = `${SITE_URL}/og-image.jpg`;
  if (body.imageUrl) {
    if (typeof body.imageUrl !== 'string' || !/^https:\/\/[^\s]+$/.test(body.imageUrl) || body.imageUrl.length > 2000) {
      return jsonError('Uploaded images can\u2019t be published directly because Meta needs a public image link. Pick a catalog product image instead.');
    }
    imageUrl = body.imageUrl;
  }

  const token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!token) return jsonError('Publishing is not set up: FACEBOOK_PAGE_ACCESS_TOKEN is missing.', 503);
  const accountId = process.env.INSTAGRAM_ACCOUNT_ID;
  if (platform === 'instagram' && !accountId) {
    return jsonError('Instagram publishing is not set up: INSTAGRAM_ACCOUNT_ID is missing.', 503);
  }

  try {
    const result = platform === 'instagram'
      ? await publishToInstagram({ accountId, token, imageUrl, text })
      : await publishToFacebook({ pageId: process.env.FACEBOOK_PAGE_ID || 'cozycubsau', token, imageUrl, text });

    return NextResponse.json({
      success: true,
      platform,
      ...result,
      message: platform === 'instagram' ? '🎉 Published LIVE to Instagram!' : '🎉 Published LIVE to Facebook Page!'
    });
  } catch (err) {
    console.error(`Meta publish to ${platform} failed:`, err.message);
    return jsonError(`Nothing was posted. Meta rejected the request: ${err.message}`, 502);
  }
}
