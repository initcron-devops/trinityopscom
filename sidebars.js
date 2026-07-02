// @ts-check
// The page tree for the TrinityOps canon.
// Grow this as you publish. Start lean; add categories only when you have pages to fill them.

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  canon: [
    {
      type: 'category',
      label: 'Start Here',
      collapsed: false,
      items: ['what-is-trinityops', 'three-pillars'],
    },
    {
      type: 'category',
      label: 'Patterns',
      link: { type: 'generated-index', title: 'TrinityOps Patterns', description: 'Practical, reusable patterns for AI-native engineering — one real problem, one guide.' },
      items: ['patterns/kubernetes-pod-rca'],
    },
    {
      type: 'category',
      label: 'Use-Case Library',
      items: ['use-case-library'],
    },
    // Add later as you build:
    // { type: 'category', label: 'Reference Architectures', items: [...] },
    // { type: 'category', label: 'Playbooks', items: [...] },
    // { type: 'category', label: 'Resources', items: ['readiness-checklist', 'glossary'] },
  ],
};

module.exports = sidebars;
