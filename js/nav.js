(function () {
  const root = window.location.pathname.includes('/posts/') ? '../' : '';
  const tags  = [...new Set(posts.map(p => p.tag))];   // preserve section order

  function getActiveTag() {
    return new URLSearchParams(window.location.search).get('tag') || null;
  }

  function renderNavDropdown() {
    const activeTag = getActiveTag();
    const btn  = document.getElementById('categoriesBtn');
    const menu = document.getElementById('dropdownMenu');
    if (!btn || !menu) return;
    btn.classList.toggle('active', !!activeTag);
    menu.innerHTML = ['all', ...tags].map(t => {
      const isActive = t === 'all' ? !activeTag : t === activeTag;
      const href     = t === 'all' ? `${root}index.html` : `${root}index.html?tag=${encodeURIComponent(t)}`;
      const onclick  = `if(window.setFilter){window.setFilter('${t}');return false;}`;
      return `<a href="${href}" onclick="${onclick}" class="${isActive ? 'active' : ''}">${t}</a>`;
    }).join('');
  }

  function renderMobileFilter() {
    const activeTag = getActiveTag();
    let strip = document.getElementById('mobileFilter');
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'mobileFilter';
      strip.className = 'mobile-filter';
      const status = document.querySelector('.status');
      if (status) status.insertAdjacentElement('afterend', strip);
    }
    strip.innerHTML = ['all', ...tags].map(t => {
      const isActive = t === 'all' ? !activeTag : t === activeTag;
      const href     = t === 'all' ? `${root}index.html` : `${root}index.html?tag=${encodeURIComponent(t)}`;
      const onclick  = `if(window.setFilter){window.setFilter('${t}');return false;}`;
      return `<a href="${href}" onclick="${onclick}" class="${isActive ? 'active' : ''}">${t}</a>`;
    }).join('');
  }

  window.toggleDropdown = function () {
    document.getElementById('dropdownMenu').classList.toggle('open');
  };

  document.addEventListener('click', function (e) {
    const menu = document.getElementById('dropdownMenu');
    if (menu && !e.target.closest('.nav-dropdown')) menu.classList.remove('open');
  });

  function renderAll() { renderNavDropdown(); renderMobileFilter(); }
  renderAll();
  window.renderNavDropdown = renderAll;
})();
