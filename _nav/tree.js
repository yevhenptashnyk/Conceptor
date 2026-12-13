/*
 * Page tree for the repo navigator. Single source of truth for _nav/nav.js.
 *
 * Rules:
 * - List only pages that exist. A branch appears together with its first page.
 * - path is relative to the repo root.
 * - children are nested pages (e.g. screen states), shown indented under their page.
 *
 * Shape:
 *   { page: 'Title', path: 'dir/page.html', children: [ ...pages ] }
 *   { branch: 'Title', items: [ ...pages ] }
 */
window.NAV_TREE = [
  { page: 'Home', path: 'index.html' },
  { branch: 'Ресерч', items: [
    { page: 'Research', path: 'research/research.html' }
  ] }
];
