import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@/components/code';
import { Icon } from '@/components/icon';
import { FeatureCard, PageHero, SectionHeader } from '@/components/ui';
import { siteConfig } from '@/site.config';

export const metadata: Metadata = {
  title: 'Publish your plugin',
  description: 'Build plugins for ByteContent and see the plans for public marketplace submissions.',
  alternates: { canonical: '/marketplace/publish/' },
};

const MANIFEST = `{
  "id": "reading-time",
  "name": "Reading time",
  "version": "1.0.0",
  "description": "Calculates the reading time of articles.",
  "capabilities": ["records:modify"],
  "entities": ["article"],
  "main": "index.js"
}`;

export default function PublishPage() {
  const applyHref = siteConfig.contact.email
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent('Marketplace publisher')}`
    : `${siteConfig.repository}/discussions`;
  return (
    <>
      <PageHero eyebrow="For developers" title="Build plugins for ByteContent">
        <p>
          Build and share trusted plugins for self-hosted installations. A marketplace submission and review process is planned.
        </p>
        <div className="buttons">
          <Link className="button primary" href="/docs/build-a-plugin/">
            Build your first plugin
          </Link>
          <a className="button" href={applyHref} rel="noopener">
            Discuss plugin development
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeader title="Develop on the open-source core" />
          <div className="feature-grid three">
            <FeatureCard icon="heart" title="Choose a licence">
              Choose a licence for the plugin source you share.
            </FeatureCard>
            <FeatureCard icon="users" title="Reach every workspace">
              Workspace administrators can enable installed plugins for their own workspace.
            </FeatureCard>
            <FeatureCard icon="shield" title="Declare capabilities">
              Declare the hooks your plugin uses in its manifest. Operators review and approve plugin code before installing it.
            </FeatureCard>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <SectionHeader eyebrow="Marketplace plans" title="From idea to listing" center={false} />
            <ol className="timeline">
              <li>
                <strong>Build</strong>
                <p>Write a plugin with a manifest and a register function. Test it against a local ByteContent.</p>
              </li>
              <li>
                <strong>Submit</strong>
                <p>Public submissions are planned. Prepare a manifest, setup instructions and compatibility information for your plugin.</p>
              </li>
              <li>
                <strong>Review</strong>
                <p>Publisher review and catalog moderation are planned.</p>
              </li>
              <li>
                <strong>Publish & earn</strong>
                <p>Public listings and checkout are planned. Today, you can share source for operators to review and install.</p>
              </li>
            </ol>
          </div>
          <div>
            <CodeBlock title="plugin.json" code={MANIFEST} />
            <p className="footnote">
              Every plugin starts with a manifest. See the <Link href="/docs/plugin-sdk/">Plugin SDK reference</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader title="Guidelines" />
          <div className="guidelines">
            <div>
              <h3>
                <Icon name="check" size={18} /> Do
              </h3>
              <ul>
                <li>Ask only for the capabilities you use</li>
                <li>Keep hooks fast (they are time-limited)</li>
                <li>Document setup and configuration</li>
                <li>Follow semantic versioning</li>
                <li>Respond to security reports quickly</li>
              </ul>
            </div>
            <div>
              <h3>
                <Icon name="x" size={18} /> Don&apos;t
              </h3>
              <ul>
                <li>Collect data you do not need, or send it elsewhere without saying so</li>
                <li>Bundle obfuscated code in free plugins</li>
                <li>Use the ByteContent or ByteRings names in your plugin name or logo</li>
                <li>Bypass validation or permissions</li>
              </ul>
            </div>
          </div>
          <p className="footnote">
            Revenue share, payouts and review times will be published with the final{' '}
            <Link href="/legal/marketplace-terms/">marketplace terms</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
