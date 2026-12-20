
/* Keep old deep links working and let the overview open service details. */
(() => {
  const overview = document.getElementById('service-overview');
  if (!overview) return;
  const links = Array.from(overview.querySelectorAll('a[href^="#"]'));
  const panels = Array.from(document.querySelectorAll('.sb-service-detail'));
  function openTarget(hash, focus) {
    if (!hash || hash === '#') return;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (!target) return;
    const panel = target.closest('.sb-service-detail');
    if (!panel) return;
    // Open the target before the browser scrolls, including legacy nested links.
    panel.open = true;
    links.forEach(link => {
      if (link.hash === '#' + panel.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (focus) panel.querySelector('summary').focus({preventScroll:true});
    if (!focus && target !== panel) requestAnimationFrame(() => target.scrollIntoView({block:"start"}));
  }
  links.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    openTarget(link.hash, true);
  }));
  panels.forEach(panel => panel.addEventListener('toggle', () => {
    const link = links.find(item => item.hash === '#' + panel.id);
    if (link) {
      if (panel.open) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
  }));
  window.addEventListener('hashchange', () => openTarget(location.hash, false));
  openTarget(location.hash, false);
})();
