// 바깥 페이지와 주고받는 것: 어느 화면을 열지, 몇 번째 기능을 따라 할지, 지금 높이
(() => {
  const c = new URLSearchParams(location.search).get('c');
  if (/^[0-9a-f]{6}$/.test(c)) { document.documentElement.style.setProperty('--acc', '#' + c); document.documentElement.style.setProperty('--acc-bg', '#' + c + '14'); }
  const all = [...document.querySelectorAll('.frame .panel[data-p]')];
  let now;
  const open = key => {
    const p = all.find(x => x.dataset.p === key) || all[0];
    if (p === now) return;
    if (window.__coStop) window.__coStop();
    now = p;
    const v = p.closest('.view'), f = p.closest('.frame');
    document.querySelectorAll('.view').forEach(x => { x.hidden = x !== v; });
    const t = [...f.querySelectorAll('.ft')].find(x => x.dataset.t === key);
    if (t) t.click();
    f.querySelectorAll('.panel[data-p]').forEach(x => { x.hidden = x !== p; });
    dispatchEvent(new Event('resize'));
    tell();
  };
  let last = 0;
  const tell = () => {
    if (!now) return;
    const h = Math.ceil(now.getBoundingClientRect().height);
    if (h && Math.abs(h - last) > 1) { last = h; parent.postMessage({ play: 'height', h }, '*'); }
  };
  addEventListener('message', e => {
    if (e.source !== parent || !e.data) return;
    if (e.data.play === 'open') { last = 0; open(e.data.key); }
    if (e.data.play === 'guide' && now && now.__co) now.__co(e.data.i);
  });
  open(decodeURIComponent(location.hash.slice(1)));
  new ResizeObserver(tell).observe(document.querySelector('main'));
  setInterval(tell, 400);
  parent.postMessage({ play: 'ready' }, '*');
})();
