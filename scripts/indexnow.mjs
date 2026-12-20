// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver, Yep) about every URL in the live sitemap.
// Run after a deploy that adds or changes pages: `npm run indexnow`
// The key is public by design: IndexNow checks it against public/<key>.txt on the site.
const HOST = 'www.cozycubs.au';
const KEY = 'ea7155527813986a110caf65c8514998';

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) throw new Error('No URLs found in sitemap');

// IndexNow accepts up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: urls.slice(i, i + 10000)
    })
  });
  console.log(`IndexNow: submitted ${Math.min(urls.length - i, 10000)} URLs -> HTTP ${res.status}`);
  if (!res.ok && res.status !== 202) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}
