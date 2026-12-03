const rafters = document.getElementById('rafters');

if (rafters) {
  const banners = [...rafters.querySelectorAll('[data-rafters-year]')];
  const slips = [...rafters.querySelectorAll('[data-rafters-slip]')];
  const touchPhone = matchMedia('(max-width: 580px) and (pointer: coarse)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let openBanner;

  function showSeason(banner) {
    openBanner = banner;
    for (const item of banners) {
      const expanded = item === banner;
      item.setAttribute('aria-expanded', String(expanded));
      item.querySelector('.rafters-open span').textContent = expanded ? '−' : '+';
    }
    for (const slip of slips) {
      const opened = slip.dataset.raftersSlip === banner?.dataset.raftersYear;
      slip.toggleAttribute('data-open', opened);
      if (!opened) {
        const status = slip.querySelector('[role="status"]');
        status.hidden = true;
        status.replaceChildren();
      }
    }
  }

  function syncHash() {
    showSeason(banners.find(banner => banner.hash === location.hash));
  }

  function changeSeason(banner) {
    const top = window.scrollY;
    const url = new URL(location.href);
    url.hash = banner ? banner.hash : '';
    history.replaceState(history.state, '', url);
    showSeason(banner);
    // Keep the reading position when the replacement slip has a different height.
    if (window.scrollY !== top) window.scrollTo({ top, behavior: 'instant' });
  }

  function closeSeason(restoreView = false) {
    const closed = openBanner;
    changeSeason(undefined);
    closed?.focus({ preventScroll: true });
    if (restoreView && closed) {
      const contents = document.querySelector('.phone-chapters');
      if (closed.getBoundingClientRect().top < (contents?.getBoundingClientRect().bottom ?? 0)) {
        closed.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      }
    }
  }

  function revealSlip(banner) {
    const slip = document.getElementById(banner.getAttribute('aria-controls'));
    const headerBottom = slip.querySelector('header').getBoundingClientRect().bottom;
    const viewportBottom = window.visualViewport?.height ?? window.innerHeight;
    const distance = headerBottom + 54 - viewportBottom;
    if (distance > 0) {
      window.scrollBy({ top: distance, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  }

  for (const banner of banners) {
    banner.setAttribute('aria-controls', `rafters-slip-${banner.dataset.raftersYear}`);
  }
  for (const button of rafters.querySelectorAll('[data-rafters-copy]')) {
    button.hidden = false;
  }
  syncHash();
  rafters.setAttribute('data-rafters-enhanced', '');
  window.addEventListener('hashchange', syncHash);

  rafters.addEventListener('click', async event => {
    const banner = event.target.closest('[data-rafters-year]');
    const close = event.target.closest('[data-rafters-close]');
    const copy = event.target.closest('[data-rafters-copy]');
    if ((banner || close) && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      const phoneTap = touchPhone.matches && event.detail > 0;
      if (close || banner === openBanner) closeSeason(Boolean(close && phoneTap));
      else {
        const firstOpen = !openBanner;
        changeSeason(banner);
        if (firstOpen && phoneTap) revealSlip(banner);
      }
    }
    if (copy) {
      const slip = copy.closest('[data-rafters-slip]');
      const status = slip.querySelector('[role="status"]');
      const link = new URL(`/#rafters-${slip.dataset.raftersSlip}`, location.origin).href;
      status.hidden = false;
      try {
        await navigator.clipboard.writeText(link);
        status.textContent = 'Link copied.';
      } catch {
        const field = document.createElement('input');
        field.readOnly = true;
        field.value = link;
        field.setAttribute('aria-label', 'Championship record link');
        status.replaceChildren('Copy the selected link.', field);
        field.select();
      }
    }
  });

  rafters.addEventListener('keydown', event => {
    if (event.key === 'Escape' && openBanner) {
      event.preventDefault();
      closeSeason();
    }
    if (event.key === ' ' && event.target.matches('[data-rafters-year], [data-rafters-close]')) {
      event.preventDefault();
      if (!event.repeat) event.target.click();
    }
  });
}
