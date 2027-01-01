import { readFileSync } from 'node:fs';

// One source-to-route map for publication, navigation and preservation checks.
export const PUBLICATIONS = [
  ...JSON.parse(readFileSync(new URL('../../docs/adoption/sidebar-map.json', import.meta.url), 'utf8')).pages.map(p => ({ file: p.source, route: p.route.replace(/\/$/, ''), sidebar: p.sidebar })),
  { file: 'docs/current-rules.md', route: 'current-rules', description: "The binding register of current Space Works design rules, with permanent IDs, dates and authority. Start here when older passages disagree with each other.", sidebar: 'Start here > Current rules' },
  { file: 'docs/voice-and-content.md', route: 'voice-and-content', description: "Space Works voice and content guidance for labels, helper text, validation, feedback, notifications and in-product docs: clear, warm and specific.", sidebar: 'Content > Voice and content' },
  { file: 'docs/motion-flow.md', route: 'motion/flow', description: "Space Works motion flow: choreography, token timing, interruption, focus and accessible end states for the 14 portable motion families, under decision 399.", sidebar: 'Motion > Motion flow' },
  { file: 'tokens/ARCHITECTURE.md', route: 'tokens/architecture', description: "The portable Space Works token architecture: sources and derivation, primitive, semantic and component layers, native units, tenant boundaries and exports.", sidebar: 'Foundations > Token architecture' },
  { file: 'tokens/USAGE.md', route: 'tokens/usage', description: "The Space Works token usage reference: every semantic and component token with its purpose, scope, override rule, legacy name and CSS variable.", sidebar: 'Foundations > Token usage' },
  { file: 'tokens/contrast-matrix.md', route: 'tokens/contrast-matrix', description: "The Space Works token contrast matrix: every colour token tested against every surface in light and dark, with required pairs and WCAG 2.2 thresholds.", sidebar: 'Foundations > Contrast matrix' },
  { file: 'docs/whats-new-v3.0.md', route: 'whats-new-v3', sidebar: "Start here > What's new in v3.0" },
  { file: 'docs/docs-standard.md', route: 'docs-standard', description: "The Space Works product documentation standard: the page tree, feature and role manual templates, generated references, viewer checklist and tests.", sidebar: 'Product engineering rules > Product documentation standard' },
  { file: 'docs/whats-new-v2.8.md', route: 'whats-new-v2-8', sidebar: "Start here > What's new in v2.8" },
  { file: 'docs/whats-new-v2.7.4.md', route: 'whats-new-v2-7-4', sidebar: "Start here > What's new in v2.7.4" },
  { file: 'docs/whats-new-v2.7.3.md', route: 'whats-new-v2-7-3', sidebar: "Start here > What's new in v2.7.3" },
  { file: 'docs/whats-new-v2.7.2.md', route: 'whats-new-v2-7-2', sidebar: "Start here > What's new in v2.7.2" },
  { file: 'docs/whats-new-v2.7.1.md', route: 'whats-new-v2-7-1', sidebar: "Start here > What's new in v2.7.1" },
  { file: 'docs/whats-new-v2.7.md', route: 'whats-new-v2-7', sidebar: "Start here > What's new in v2.7" },
  { file: 'docs/whats-new-v2.6.3.md', route: 'whats-new-v2-6-3', sidebar: "Start here > What's new in v2.6.3" },
  { file: 'docs/whats-new-v2.6.2.md', route: 'whats-new-v2-6-2', sidebar: "Start here > What's new in v2.6.2" },
  { file: 'docs/whats-new-v2.6.1.md', route: 'whats-new-v2-6-1', sidebar: "Start here > What's new in v2.6.1" },
  { file: 'docs/whats-new-v2.6.md', route: 'whats-new-v2-6', description: "What changed in Space Works Design System v2.6: one list of sign-in methods, one contract for outside services and the full analytics list for every product.", sidebar: "Start here > What's new in v2.6" },
  { file: 'docs/whats-new-v2.5.1.md', route: 'whats-new-v2-5-1', description: "What changed in Space Works Design System v2.5.1: fixed theme toggle colours, one docs-hosting rule for every product and screenshots in both themes.", sidebar: "Start here > What's new in v2.5.1" },
  { file: 'docs/whats-new-v2.5.md', route: 'whats-new-v2-5', description: "What changed in Space Works Design System v2.5: one uniform rule set, hosting on its own address and a landing page that matches the Space Works website.", sidebar: "Start here > What's new in v2.5" },
  { file: 'docs/whats-new-v2.1.md', route: 'whats-new-v2-1', description: "What changed in Space Works Design System v2.1: current rules, 19 component pages, adoption starters, portable token exports, a contrast matrix and motion flow.", sidebar: "Start here > What's new in v2.1" },
];

export function publicationItems(prefix) {
  const entries = PUBLICATIONS.filter(p => p.sidebar.startsWith(prefix + ' > '));
  const items = [];
  for (const p of entries) {
    const parts = p.sidebar.slice(prefix.length + 3).split(' > ');
    let level = items;
    while (parts.length > 1) {
      const label = parts.shift();
      let group = level.find(item => item.label === label && item.items);
      if (!group) { group = { label, collapsed: true, items: [] }; level.push(group); }
      level = group.items;
    }
    level.push({ slug: p.route, label: parts[0] });
  }
  return items;
}
