# Maintaining the documentation site

This site is built by GitHub Pages with the [Just the Docs](https://just-the-docs.com/) theme. This guide explains how the side panel works and how to add pages and sections. It is not published on the site.

## How the side panel is built

The side panel is generated from the **front matter** at the top of each page. There is no separate menu file.

| What you want to change | Where |
|---|---|
| Add, rename, move or reorder a page | The page's front matter |
| Add a sub-heading label in the panel | `nav_heading` in the front matter of the first page in the group |
| Hide a page from the panel and search | `nav_exclude` and `search_exclude`, normally set per folder in `_config.yml` |
| Theme version, logo, colour scheme | `_config.yml` |
| Cayman-style banner, heading colours, sub-heading label style | `_sass/custom/custom.scss` |
| Sidebar background and link colours | `_sass/color_schemes/geneva.scss` |
| Code for the sub-heading labels | `_includes/components/nav/links.html` |
| Code for the `##` headings listed under the current page | `_includes/js/custom.js` and `_includes/head_custom.html` |

## Front matter fields

```yaml
---
title: "Column Assignment"       # text shown in the panel
parent: "Advanced Features"      # title of the parent page (leave out for top level)
grand_parent: "Reference"        # only for pages three levels deep
nav_order: 1                     # position among its siblings
nav_heading: "Workbench"         # optional label shown above this page
has_children: true               # only on pages that have child pages
has_toc: false                   # only if the page has its own list of links to its children
---
```

## Add a page to an existing section

1. Create the `.md` file in the section's folder.
2. Add front matter with `title`, `parent` and `nav_order`.
3. Check the position in the panel (see [Check your change](#check-your-change)).

To insert a page between two others without renumbering, use a decimal, for example `nav_order: 2.5`.

If the section's index page has its own hand-written list of links, add the new page there too. Those lists don't update themselves.

## Add a new section

For a new top-level section called "Troubleshooting":

1. Create `docs/Troubleshooting/index.md`:

   ```yaml
   ---
   title: "Troubleshooting"
   nav_order: 50
   has_children: true
   ---
   ```

   The top-level sections currently use `nav_order` 10 (Get Started), 20 (Setup and Use), 30 (Advanced Features) and 40 (Reference).

2. Add each page in the section:

   ```yaml
   ---
   title: "Common errors"
   parent: "Troubleshooting"
   nav_order: 1
   ---
   ```

3. Nothing else changes. Don't edit `_config.yml`, the templates or the script.

By default a page with `has_children: true` shows a generated list of its children under its text. Add `has_toc: false` only if the page already has its own list.

## Add a sub-heading inside a section

Sub-headings are labels in the panel (for example WORKBENCH under Reference). They are not pages and can't be clicked.

Put `nav_heading: "Label"` on the **first** page of the group:

```yaml
---
title: "How to use the RCA"
parent: "Reference"
nav_order: 11
nav_heading: "Run Control App"
---
```

The label is drawn above a page when the previous page in the panel has a different `nav_heading` (or none). So:

- The pages in a group must have consecutive `nav_order` values.
- Only the first page in a group needs the field. Repeating it on later pages is harmless.
- Pages with children (such as the logic text groups under Reference) sit inside the group and keep their own children.

## Pages that are only included in other pages

Some pages exist only to be pulled into another page with the `include_relative` tag. They must not appear in the panel or in search. Folders of these pages are listed in the `defaults:` block in `_config.yml`, with `nav_exclude: true` and `search_exclude: true`:

- `AdvancedFeatures/MetaData/includes`
- `Reference/includes`
- `Reference/Workbench/includes`
- `Reference/Workbench/LogicText/Descriptions`
- `Reference/Workbench/LogicText/Examples`
- `Reference/Workbench/LogicText/SyntaxDiagrams`

If you add a new folder of include-only pages, add a matching entry. For a single page, put `nav_exclude: true` and `search_exclude: true` in its front matter.

## Headings listed under the current page

When you open a page, its `##` headings are listed as links under its entry in the panel. This is done in the browser by `_includes/js/custom.js`, because the panel is shared by all pages.

- It is on for every page. To turn it off for one page, add `nav_headings: false` to its front matter. To turn it off for a folder, add a `defaults:` entry in `_config.yml`.
- Pages whose headings start at `###` list nothing.
- A page that already has child pages keeps its children and does not list headings.
- Without JavaScript the panel still works but the heading lists are missing.

## Common mistakes

- **`parent` doesn't match.** `parent` must match the parent page's `title` exactly. A typo moves the page to the top level or hides it. If you rename a page, update `parent` on every child.
- **No front matter.** A page without front matter still appears, as a top-level entry titled from its first heading. Always add front matter.
- **Duplicate titles.** Two pages can share a title if they have different parents (for example IF statements). A child must not have the same title as its own parent.
- **Wrong `nav_order` type.** Use numbers without quotes. Numbers and text sort separately.
- **Heading label missing.** The label appears only above a page whose `nav_heading` differs from the page before it. If the pages around it are out of order, labels split or repeat.

## Check your change

Run from the `docs` folder:

```
bundle exec jekyll serve
```

Open http://127.0.0.1:4000/ and look at the panel. The theme is downloaded when the site builds, so you need network access. On Windows, if Bundler fails with a `tzinfo` error, check the `tzinfo` line in the `Gemfile`.

## Upgrading the theme

The theme version is set in `_config.yml` (`remote_theme: just-the-docs/just-the-docs@v0.12.0`). It is pinned on purpose so the site doesn't change unexpectedly.

Two files depend on the theme's internals:

- `_includes/components/nav/links.html` is a copy of the theme file with the sub-heading code added.
- `_includes/js/custom.js` relies on the theme's panel markup and the `jtd.onReady` function.

When you change the version:

1. Compare `_includes/components/nav/links.html` with the same file in the new theme version and carry over the `nav_heading` block.
2. Build the site and check that the panel, the sub-headings and the heading lists under a page still work.
3. Review other changes in the theme's release notes.
