// GenevaERS addition: list the second-level headings (##) of the current page
// under its entry in the side navigation.
// Only runs on pages that have `nav_headings: true` (set by folder in _config.yml),
// which head_custom.html turns into a <meta name="nav-headings"> tag.
jtd.onReady(function () {
  var flag = document.querySelector('meta[name="nav-headings"]');
  var link = document.querySelector('#site-nav a.nav-list-link.active');
  var content = document.getElementById('main-content');
  if (!flag || !link || !content) { return; }

  var item = link.parentNode;
  // Pages that already have child pages keep their own children.
  if (item.querySelector(':scope > ul.nav-list')) { return; }

  var list = document.createElement('ul');
  list.className = 'nav-list';

  content.querySelectorAll('h2[id]').forEach(function (heading) {
    var copy = heading.cloneNode(true);
    copy.querySelectorAll('.anchor-heading').forEach(function (anchor) { anchor.remove(); });
    var text = copy.textContent.trim();
    if (!text) { return; }

    var entry = document.createElement('li');
    entry.className = 'nav-list-item';
    var entryLink = document.createElement('a');
    entryLink.className = 'nav-list-link';
    entryLink.href = '#' + heading.id;
    entryLink.textContent = text;
    entry.appendChild(entryLink);
    list.appendChild(entry);
  });

  if (!list.children.length) { return; }

  var button = document.createElement('button');
  button.className = 'nav-list-expander btn-reset';
  button.setAttribute('aria-label', link.textContent.trim() + ' headings');
  button.setAttribute('aria-expanded', 'true');
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use xlink:href="#svg-arrow-right"></use></svg>';

  item.insertBefore(button, link);
  item.appendChild(list);
  item.classList.add('active');
});
