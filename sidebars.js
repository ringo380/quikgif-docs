/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/index',
        'getting-started/installation',
        'getting-started/first-recording',
        'getting-started/configuration',
      ],
    },
    {
      type: 'category',
      label: 'MCP Server',
      collapsed: false,
      items: [
        'mcp-server/index',
        'mcp-server/installation',
        'mcp-server/tools',
        'mcp-server/resources',
        'mcp-server/examples',
      ],
    },
    {
      type: 'category',
      label: 'Scripting Reference',
      collapsed: true,
      items: [
        'scripting/index',
        'scripting/commands',
        'scripting/settings',
        'scripting/variables',
        'scripting/examples',
      ],
    },
    {
      type: 'category',
      label: 'CLI Reference',
      collapsed: true,
      items: [
        'cli/index',
        'cli/record',
        'cli/process',
        'cli/script',
        'cli/mcp-commands',
        'cli/list-windows',
        'cli/benchmark',
      ],
    },
  ],
};

module.exports = sidebars;
