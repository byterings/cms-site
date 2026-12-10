import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { MarketplaceBrowser } from '@/components/marketplace-browser';
import { ListingCard, PageHero } from '@/components/ui';
import { allListings } from '@/data/marketplace';

export const metadata: Metadata = {
  title: 'Marketplace',
  description: 'Find the official ByteContent publishing plugin, the Headless CMS template, and previews of planned extensions.',
  alternates: { canonical: '/marketplace/' },
};

export default function MarketplacePage() {
  const listings = allListings();
  const available = listings.filter((l) => l.status === 'available');
  return (
    <>
      <PageHero eyebrow="Marketplace" title="Plugins and templates for ByteContent">
        <p>
          Explore the official publishing plugin, the Headless CMS template, and previews of future extensions.
        </p>
        <div className="buttons">
          <a className="button primary" href="#browse">
            Browse all
          </a>
          <Link className="button" href="/marketplace/publish/">
            <Icon name="upload" size={16} /> Publisher information
          </Link>
        </div>
      </PageHero>

      <div className="container">
        <div className="notice">
          <Icon name="sparkles" size={20} />
          <p>
            <strong>Marketplace preview.</strong> The official plugin and CMS template are available now. Public submissions
            and checkout are planned. Prices on preview listings are indicative.
          </p>
        </div>

        <section className="mp-section">
          <h2>Available now</h2>
          <div className="listing-grid">
            {available.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mp-section" id="browse">
          <h2>Browse</h2>
          <MarketplaceBrowser listings={listings} />
        </section>

        <section className="mp-publish-band">
          <div>
            <h2>Build for the ByteContent ecosystem</h2>
            <p>
              Build and test a plugin for your own installation. The publisher page describes the planned submission workflow.
            </p>
          </div>
          <div className="buttons">
            <Link className="button primary" href="/marketplace/publish/">
              Read about publishing
            </Link>
            <Link className="button" href="/docs/build-a-plugin/">
              Build a plugin
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
