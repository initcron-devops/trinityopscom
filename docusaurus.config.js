// @ts-check
// TrinityOps canon — Docusaurus v3 config
// Docs-only mode: aitrinityops.com serves the body of knowledge directly.

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TrinityOps',
  tagline: 'The practical body of knowledge for AI-native engineering',
  favicon: 'img/logo.svg',

  url: 'https://aitrinityops.com',
  baseUrl: '/',

  organizationName: 'initcron-devops', // GitHub org that owns the site repo
  projectName: 'trinityopscom',
  trailingSlash: false,

  onBrokenLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  // Mermaid support (pattern pages use it for architecture diagrams)
  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'warn' },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',            // docs ARE the site (the canon)
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/initcron-devops/trinityopscom/edit/main/',
        },
        blog: false,                     // no blog — the newspaper lives on Substack
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.svg',
      navbar: {
        title: 'TrinityOps',
        logo: { alt: 'TrinityOps', src: 'img/logo.svg' },
        items: [
          { to: '/', label: 'Start Here', position: 'left' },
          { to: '/three-pillars', label: 'The Three Pillars', position: 'left' },
          { to: '/use-case-library', label: 'Use-Case Library', position: 'left' },
          {
            href: 'https://dispatch.trinityops.com',
            label: 'Subscribe (Dispatch)',
            position: 'right',
          },
          {
            href: 'https://www.youtube.com/@schoolofdevops',
            label: 'YouTube',
            position: 'right',
          },
          {
            href: 'https://github.com/openagentix',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Learn',
            items: [
              { label: 'What is TrinityOps?', to: '/' },
              { label: 'The Three Pillars', to: '/three-pillars' },
              { label: 'Use-Case Library', to: '/use-case-library' },
            ],
          },
          {
            title: 'Build with me',
            items: [
              { label: 'TrinityOps Dispatch', href: 'https://dispatch.trinityops.com' },
              { label: 'School of DevOps & AI (YouTube)', href: 'https://www.youtube.com/@schoolofdevops' },
              { label: 'OpenAgentix (GitHub)', href: 'https://github.com/openagentix' },
            ],
          },
          {
            title: 'Work with me',
            items: [
              { label: 'Workshops & Training', href: 'https://schoolofdevops.com' },
              { label: 'Consulting (Initcron AI)', href: 'https://initcron.com' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} TrinityOps by Gourav Shah. Built in public.`,
      },
      prism: {
        additionalLanguages: ['bash', 'yaml', 'json', 'hcl'],
      },
    }),
};

module.exports = config;
