import { siteConfig } from '@/site.config';

/** ByteContent release highlights. */
export interface Release {
  version: string;
  date: string | null;
  title: string;
  status: 'released' | 'upcoming';
  url?: string;
  groups: { title: string; items: string[] }[];
}

export const releases: Release[] = [
  {
    version: siteConfig.releaseVersion,
    date: '2026-12-08',
    title: 'Self-hosted beta',
    status: 'released',
    url: `${siteConfig.repository}/releases/tag/v${siteConfig.releaseVersion}`,
    groups: [
      {
        title: 'Installation',
        items: [
          'The published installer creates an editable Docker project locally or pulls versioned Linux x86-64 images in server mode.',
          'The guided native installer checks PostgreSQL before the first migration.',
          'Server installations default invitation and password reset links to the configured HTTPS domain.',
        ],
      },
      {
        title: 'SDK and plugins',
        items: [
          'The TypeScript SDK adds createPublicClient for typed, anonymous reads of published content.',
          'The official CMS publishing helpers plugin is available in the versioned release catalog.',
        ],
      },
    ],
  },
  {
    version: 'Next',
    date: null,
    title: 'Hosted Cloud and marketplace',
    status: 'upcoming',
    groups: [
      {
        title: 'Planned',
        items: [
          'ByteContent Cloud managed hosting',
          'Public publisher submissions and marketplace purchases',
        ],
      },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-02',
    title: 'Developer preview',
    url: `${siteConfig.repository}/tree/v0.1.0`,
    status: 'released',
    groups: [
      {
        title: 'Platform',
        items: [
          'Multi-tenant workspaces with members, roles (viewer, editor, admin, owner) and API keys',
          'PostgreSQL row-level security on every tenant-owned table',
          'Single or multi tenancy mode per installation',
          'Sessions with Argon2id passwords, CSRF protection and rate limiting',
        ],
      },
      {
        title: 'Content',
        items: [
          'Entities and 11 field types, with field-level read and write permissions',
          'Relations, unique fields, soft delete and optimistic concurrency',
          'Media library on local disk or S3-compatible storage',
          'CMS starter template with safe upgrades and history',
        ],
      },
      {
        title: 'APIs and tools',
        items: [
          'REST API documented with OpenAPI 3.1',
          'Read-only public content API',
          'Typed TypeScript SDK',
          'CLI for schema export, diff, push and type generation',
          'Trusted plugins with record hooks',
        ],
      },
      {
        title: 'Operations',
        items: [
          'Structured JSON logs with request ids',
          'Tenant quotas and usage',
          'Backup and restore scripts with an automated restore drill',
          'Production Docker images and Docker Compose with automatic HTTPS',
        ],
      },
    ],
  },
];
