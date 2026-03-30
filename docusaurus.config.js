// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'QuikGIF Docs',
  tagline: 'Record polished GIF demos from the command line',
  favicon: 'img/favicon.svg',

  url: 'https://docs.quikgif.com',
  baseUrl: '/',

  organizationName: 'ringo380',
  projectName: 'quikgif-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/ringo380/quikgif-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'QuikGIF',
        logo: {
          alt: 'QuikGIF Logo',
          src: 'img/favicon.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Docs',
          },
          {
            href: 'https://quikgif.com',
            label: 'Website',
            position: 'right',
          },
          {
            href: 'https://github.com/ringo380/quikgif',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Getting Started', to: '/' },
              { label: 'MCP Server', to: '/mcp-server' },
              { label: 'Scripting', to: '/scripting' },
              { label: 'CLI Reference', to: '/cli' },
            ],
          },
          {
            title: 'QuikGIF',
            items: [
              { label: 'Website', href: 'https://quikgif.com' },
              { label: 'App Store', href: 'https://apps.apple.com/app/id6759543201' },
              { label: 'Homebrew', href: 'https://github.com/ringo380/homebrew-tap' },
            ],
          },
          {
            title: 'More',
            items: [
              { label: 'GitHub', href: 'https://github.com/ringo380/quikgif' },
              { label: 'Support', href: 'https://quikgif.com/#support' },
              { label: 'Press Kit', href: 'https://quikgif.com/press.html' },
            ],
          },
        ],
        copyright: `Copyright ${new Date().getFullYear()} Robworks Software LLC`,
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['bash', 'json', 'swift'],
      },
    }),
};

module.exports = config;
