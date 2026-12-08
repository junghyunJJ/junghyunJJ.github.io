(() => {
  const viewer = document.querySelector('.figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const viewport = viewer.querySelector('.figure-viewport');
  document.querySelectorAll('.publication-figure-link').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewport.replaceChildren(image);
      event.preventDefault();
      viewer.showModal();
      viewport.scrollTo(0, 0);
    });
  });
})();
