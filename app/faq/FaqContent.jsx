import SiteShell from '../../src/components/SiteShell';
import FaqSection from '../../src/components/FaqSection';

export default function FaqContent() {
  return (
    <SiteShell>
      <div style={{ padding: '40px 16px' }}>
        <FaqSection headingLevel="h1" />
      </div>
    </SiteShell>
  );
}
