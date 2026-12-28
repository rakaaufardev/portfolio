(() => {
  'use strict';

  // Scroll-spy: highlight the nav link of the section currently being read.
  const links = [...document.querySelectorAll('.site-nav ul a')].filter((a) => document.getElementById(a.hash.slice(1)));
  const sections = links.map((a) => document.getElementById(a.hash.slice(1)));

  const update = () => {
    const line = window.innerHeight * 0.4;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) current = i;
    });
    if (atBottom) current = sections.length - 1;
    links.forEach((a, i) => {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  // Browsers already dispatch scroll at most once per frame, so no extra throttling is needed.
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();

  // Contact details are kept out of the HTML so address-harvesting bots that read
  // the markup find nothing. The real link is built only when a person goes to use it.
  const decode = (s) => atob([...s].reverse().join(''));
  const contact = {
    email: () => 'mailto:' + decode('t92YuwWah12ZAhTMyFmZ1FWYrFmc'),
    whatsapp: () => 'https://wa.me/' + decode('==AM5cTOzEzMxMTM4IjN'),
  };
  const arm = (a) => { a.href = contact[a.dataset.contact](); };
  const contactLinks = document.querySelectorAll('[data-contact]');
  contactLinks.forEach((a) => {
    for (const type of ['pointerenter', 'focus', 'touchstart', 'click']) {
      a.addEventListener(type, () => arm(a), { once: true, passive: true });
    }
  });
  window.addEventListener('beforeprint', () => contactLinks.forEach(arm));

  // YouTube facade: swap the poster for the privacy-enhanced player on click.
  // Without JS the link simply opens the video on YouTube.
  document.querySelectorAll('a[data-youtube]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&rel=0`;
      frame.title = link.getAttribute('aria-label');
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      link.parentElement.replaceChildren(frame);
    });
  });

  console.log(
    '%cHi, fellow developer 👋%c\nHand-written, zero dependencies. Say hello through the contact section.',
    'font: 700 16px system-ui; color: #4ade80', 'font: 13px system-ui'
  );
})();
