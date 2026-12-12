import SiteShell from '../../src/components/SiteShell';
import UnsubscribeForm from './UnsubscribeForm';

export const metadata = {
  title: 'Unsubscribe',
  robots: { index: false, follow: false }
};

export default async function UnsubscribePage({ searchParams }) {
  const { e, t } = await searchParams;
  return (
    <SiteShell>
      <div className="container" style={{ padding: '72px 24px', maxWidth: '560px', textAlign: 'center' }}>
        <h1 className="section-title">Unsubscribe from Cozy Cubs emails</h1>
        <UnsubscribeForm email={typeof e === 'string' ? e : ''} token={typeof t === 'string' ? t : ''} />
      </div>
    </SiteShell>
  );
}
