/*
 * Repo navigator: builds the left sidebar from window.NAV_TREE (_nav/tree.js).
 * Each page declares the repo root on <body data-root="./">, relative to itself,
 * so links work from disk (file://) and on GitHub Pages at any folder depth.
 */
(function () {
  var tree = window.NAV_TREE || [];
  var root = document.body.getAttribute('data-root') || './';
  if (root.slice(-1) !== '/') root += '/';

  function norm(href) {
    var u = new URL(href, location.href);
    var p = decodeURIComponent(u.pathname);
    if (p.slice(-1) === '/') p += 'index.html';
    return u.protocol + '//' + u.host + p;
  }
  var here = norm(location.href);

  function pageItem(node) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = root + node.path;
    a.textContent = node.page;
    if (norm(a.href) === here) {
      a.className = 'nav-current';
      a.setAttribute('aria-current', 'page');
    }
    li.appendChild(a);
    if (node.children && node.children.length) li.appendChild(list(node.children));
    return li;
  }

  function branchItem(node) {
    var li = document.createElement('li');
    li.className = 'nav-branch';
    var h = document.createElement('span');
    h.className = 'nav-branch-title';
    h.textContent = node.branch;
    li.appendChild(h);
    li.appendChild(list(node.items || []));
    return li;
  }

  function list(nodes) {
    var ul = document.createElement('ul');
    nodes.forEach(function (n) {
      ul.appendChild(n.branch ? branchItem(n) : pageItem(n));
    });
    return ul;
  }

  var nav = document.createElement('nav');
  nav.className = 'repo-nav';
  nav.setAttribute('aria-label', 'Repo navigator');
  var title = document.createElement('a');
  title.className = 'repo-nav-title';
  title.href = root + 'index.html';
  title.textContent = 'Conceptor';
  nav.appendChild(title);
  nav.appendChild(list(tree));

  document.body.insertBefore(nav, document.body.firstChild);
  document.documentElement.classList.add('has-repo-nav');
})();
