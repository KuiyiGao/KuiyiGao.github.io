(() => {
  const theme = document.querySelector('.theme');
  const root = document.documentElement;
  theme.hidden = false;
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('kg-theme', root.dataset.theme); } catch {}
  });
  const filters = document.querySelector('.filters');
  if (filters) {
    const buttons = filters.querySelectorAll('button');
    const papers = document.querySelectorAll('[data-topics]');
    const status = document.getElementById('result-count');
    filters.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.filter;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      let count = 0;
      for (const paper of papers) {
        paper.hidden = key !== 'all' && !paper.dataset.topics.split(' ').includes(key);
        if (!paper.hidden) count++;
      }
      status.textContent = count + (count === 1 ? ' study shown' : ' studies shown');
    }));
  }
  const contents = document.querySelector('.contents');
  if (contents) {
    const links = Array.from(contents.querySelectorAll('a'));
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    function indicate() {
      let active = 0;
      for (let i = 1; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 95) active = i;
      }
      if (Math.ceil(window.scrollY + innerHeight) >= root.scrollHeight - 1) active = sections.length - 1;
      links.forEach((link, i) => {
        if (i === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    indicate();
    window.addEventListener('scroll', indicate, { passive: true });
    window.addEventListener('resize', indicate);
  }
})();
