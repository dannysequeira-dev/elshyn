import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Proposed configuration; not build-tested. Pin dependencies at C0.
export default defineConfig({
  integrations: [starlight({
    title: 'Elshyn',
    sidebar: [
      { label: 'Overview', link: '/' },
      { label: 'Getting started', link: '/quickstart/' },
      { label: 'Concepts', autogenerate: { directory: 'concepts' } },
      { label: 'Adapters', autogenerate: { directory: 'adapters' } },
      { label: 'Architecture', link: '/architecture/' },
      { label: 'API reference', link: '/api/' },
      { label: 'Compatibility', link: '/compatibility/' },
      { label: 'Performance', link: '/performance/' },
      { label: 'CLI', link: '/cli/' },
      { label: 'Security', link: '/privacy/' },
      { label: 'Contributing', link: '/contributing/' },
      { label: 'Help', link: '/help/' },
    ],
  })],
});
