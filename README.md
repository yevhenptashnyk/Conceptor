# Conceptor

**Repo:** https://github.com/yevhenptashnyk/Conceptor · **Site:** https://yevhenptashnyk.github.io/Conceptor/

A personal tool for building visual concepts from a library of design techniques.

Save a reference and keep just one ingredient of it: a color, a font, a visual rhythm, a dramatic situation. Then spin the **reels**. Each reel is one category, and together they land on a unique combination that defines a visual style. Export it as a Markdown skill set.

## Features

**MVP:**
- Reels for six starter categories: color (primary and secondary), font (primary and secondary), visual rhythm and dramatic situation.
- A random spin, and locks for the reels you want to keep.
- Export of a combination to `.md`.
- Your own elements alongside a curated seed library.
- Local storage only.

**Next:**
- Saved combinations.
- Custom categories.
- AI-generated previews.
- Mobile layout.

**Stack:** the prototype is plain HTML and CSS with a little vanilla JS, and keeps its data in IndexedDB. It is hosted on GitHub Pages from the root of `main`. Only the start page and the repo navigator exist so far.

The full product brief is in [CLAUDE.md](CLAUDE.md).

## Index

| Artifact | What it is |
|---|---|
| [index.html](index.html) ([live](https://yevhenptashnyk.github.io/Conceptor/)) | Start page with a short product overview |
| [CLAUDE.md](CLAUDE.md) | Full product brief and working rules |
| [_nav/tree.js](_nav/tree.js) | Page tree for the repo navigator |
| [_nav/nav.js](_nav/nav.js), [_nav/nav.css](_nav/nav.css) | Navigator script and styles |
| [research/screens/](research/screens/) | Screens collected during research (empty for now) |
