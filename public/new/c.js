// 다. 펼침: 모든 장을 벽에 펼쳐 놓고, 한 장을 누르면 크게 넘겨 본다. 내용은 pages.js
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const ALLP = BOOK.flatMap(c => c.pages.map(p => Object.assign(p, { c })));
const at = id => ALLP.findIndex(p => p.id === id);
const josa = w => (w.charCodeAt(w.length - 1) - 44032) % 28 ? '이' : '가';
const plain = s => s.replace(/<[^>]+>/g, '');
const titleOf = p => p.lay === 'cover' ? '송지혜 포트폴리오' : p.lay === 'play' ? `직접 써 보기, ${p.c.t}` : p.t;

/* 한 장 그리기. mini면 벽에 붙는 작은 장이라 프로토타입 대신 그림을 쓴다 */
const pts = (l, c = '') => l ? `<dl class="pts ${c}">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '';
const h = p => `<h1>${p.t}</h1>`;
const LAY = {
  cover: () => `<div class="cv"><h1>복잡한 운영 데이터에서<br>지금 할 일이 보이게 합니다</h1><div class="cb"><p>B2B 서비스 기획자 송지혜입니다. 모니터링 신제품을 기획 단계부터 출시까지 맡았고, 지금은 클라우드 관리 플랫폼과 기획팀의 AI 도구를 만듭니다.</p>${F.im('dash_live', '위젯을 엮어 만든 운영 화면')}</div></div>`,
  ways: p => h(p) + `<ul class="ways">${WAYS.map((w, i) => `<li>${F.im(['dash_widget', 'inc_after', 'g52_2', 'axs_rule'][i], w[0])}<b>${w[0]}</b><p>${w[1]}</p><p class="go">${w[2].map(id => `<a href="#${id}">${CASE(id).name}</a>`).join('')}</p></li>`).join('')}</ul>`,
  career: p => h(p) + `<div class="car">${CAREER.map(c => `<div><span>${c[0]}</span><b>${c[1]}</b><p>${c[2]}</p></div>`).join('')}</div><h2>이 포트폴리오에 담은 것</h2><ol class="toc">${BOOK.slice(1).map(c => `<li><a href="#${c.pages[0].id}"><b>${c.t}</b><span>${c.s}</span></a></li>`).join('')}</ol>`,
  open: p => {
    const c = CASE(p.case), n = c.nums || c.d2.nums, tr = c.trio ? [...c.trio.slice(0, 2), ...(c.d2.turn ? [['전환점', ...c.d2.turn]] : []), c.trio[2]] : [['문제', c.q], ['결정', c.d], ['결과', c.r]];
    return `<div class="op"><div class="ol">${h(p)}<dl class="how">${['어떤 데이터', '어느 부분', '어떻게 보여 줬나'].map((k, i) => `<div><dt>${k}</dt><dd>${c.how[i]}</dd></div>`).join('')}</dl></div>${F.im(p.img, p.t)}</div><div class="tr" style="--n:${tr.length}">${tr.map(x => `<div><span>${x[0]}</span><b>${x[1]}</b>${x[2] ? `<p>${x[2]}</p>` : ''}</div>`).join('')}</div>${n ? `<div class="nums">${n.map(x => `<p><b>${x[0]}</b>${x[1]}</p>`).join('')}</div>` : ''}`;
  },
  scope: p => { const d = CASE(p.case).d2; return h(p) + F.ba(['전', `<p class="lg">${d.from}</p>`], ['후', `<p class="lg">${d.to}</p>`]) + pts([['기간', d.when], ...d.scope], 'col') + `<p class="learn"><span>배운 것</span>${d.learn}</p>`; },
  side: p => `<div class="sd"><div>${h(p)}${p.p ? `<p class="ld">${p.p}</p>` : ''}${pts(p.pts)}</div><div class="fg">${p.fig}</div></div>`,
  wide: p => h(p) + (p.p ? `<p class="ld">${p.p}</p>` : '') + `<div class="fg">${p.fig}</div>` + pts(p.pts, 'row'),
  notes: p => h(p) + `<div class="nt" style="--n:${p.notes.length > 3 ? 2 : p.notes.length}">${p.notes.map(x => `<div><h2>${x[0]}</h2><p>${x[1]}</p></div>`).join('')}</div>`,
  shots: p => h(p) + F.ims(p.l, p.l.length === 4 ? 2 : p.l.length === 2 ? 2 : 3),
  made: p => h(p) + `<table class="tb md"><thead><tr><th>이름</th><th>하는 일</th><th>사람이 하는 일</th></tr></thead><tbody>${CASE(p.case).d2.made.map(m => `<tr><td><b>${m[0]}</b></td><td>${m[1]}</td><td>${m[2]}</td></tr>`).join('')}</tbody></table>`,
  play: (p, mini) => mini ? h(p) + F.im(p.img, p.c.t + ' 프로토타입') : `<div class="ply" data-id="${p.case}">${h(p)}${PLAY[p.case].length > 1 ? `<div class="pt">${PLAY[p.case].map((x, i) => `<button type="button" data-pt="${i}" aria-pressed="${!i}">${x.name}</button>`).join('')}</div>` : ''}<div class="phw">${playHead(p.case, 0)}</div><iframe title="${p.c.t} 프로토타입" src="play/index.html?c=0b6e5f#${PLAY[p.case][0].key}"></iframe><p class="note">실제 화면을 바탕으로 다시 만든 화면입니다. 이름과 숫자는 예시입니다.</p></div>`
};
const playHead = (id, n) => { const p = PLAY[id][n]; return `<div><h2>${p.now}</h2><p>${p.who}${josa(p.who)} ${p.goal}</p><button type="button" class="btn" data-g="-1">사용법 따라 하기</button></div><ol>${p.does.map((x, i) => `<li><button type="button" data-g="${i}"><b>${x[0]}</b><span>${x[1]}</span></button></li>`).join('')}</ol>`; };
const sheet = (p, mini) => `<article class="sheet l-${p.lay}">${LAY[p.lay](p, mini)}</article>`;

/* 벽 */
const KIND = [['', '전체'], ['rule', '정한 기준'], ['shot', '화면과 기획서'], ['play', '직접 써 보기']];
let kind = '', back = 0, scaler;
const wall = () => `<div class="wall" data-k="${kind}"><header class="wt"><div><h1>송지혜 포트폴리오</h1><p>한 장에 이야기 하나씩, 모두 ${ALLP.length}장입니다. 궁금한 장을 누르면 크게 넘겨 볼 수 있습니다.</p></div><div class="kinds" role="group" aria-label="골라 보기">${KIND.map(([k, t]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${t}<small>${k ? ALLP.filter(p => p.tag === k).length : ALLP.length}</small></button>`).join('')}</div></header>${BOOK.map(c => `<section id="${c.id}"><h2>${c.t}<small>${c.s}</small></h2><ul>${c.pages.map((p, i) => `<li class="${!i ? 'lead' : ''}" data-tag="${p.tag || ''}"><a href="#${p.id}"><div class="mini" data-p="${p.id}"></div><span>${titleOf(p)}</span></a></li>`).join('')}</ul></section>`).join('')}</div>`;
const hang = () => {
  if (scaler) scaler.disconnect();
  scaler = new IntersectionObserver(l => l.forEach(x => {
    if (!x.isIntersecting || x.target.firstChild) return;
    const m = x.target; m.innerHTML = sheet(ALLP[at(m.dataset.p)], 1); m.firstChild.inert = true;
    m.firstChild.setAttribute('aria-hidden', 'true'); $$('[id]', m).forEach(e => e.removeAttribute('id'));
  }), { rootMargin: '600px' });
  $$('.mini').forEach(e => scaler.observe(e)); fit();
};
const fit = () => $$('.mini').forEach(e => e.style.setProperty('--s', e.clientWidth / 1080));

/* 위쪽 줄 */
const top_ = i => {
  const p = ALLP[i], l = p && p.c.pages, k = p && l.findIndex(x => x.id === p.id), rv = 'review' in document.documentElement.dataset;
  $('#top').innerHTML = (p ? `<a class="tb1" href="#wall">모두 펼치기</a>` : `<b class="tb1">송지혜</b>`) +
    `<details class="mn"><summary>${p ? p.c.t : '차례'}</summary><ol>${BOOK.map(c => `<li><a href="#${p ? c.pages[0].id : c.id}">${c.t}<small>${c.pages.length}장</small></a></li>`).join('')}</ol></details>` +
    (p ? `<ol class="dots" aria-label="${p.c.t}의 장">${l.map((x, j) => `<li><a href="#${x.id}" ${j === k ? 'aria-current="page"' : ''} aria-label="${titleOf(x)}" title="${titleOf(x)}"></a></li>`).join('')}</ol>` : '<span class="dots"></span>') +
    (rv && window.ORIG && p && p.src ? `<button type="button" class="og">원본 ${p.src.join(', ')}쪽</button>` : '') +
    (rv ? `<button type="button" class="pcb" aria-pressed="${pc}">${pc ? '휴대폰 화면' : 'PC 화면'}</button>` : '') +
    `<a class="pdf" href="songjihye_portfolio.pdf">PDF</a>`;
};
let pc = false;

const show = first => {
  const id = decodeURIComponent(location.hash.slice(1)), i = at(id), m = $('#main');
  if (document.body.dataset.at === 'wall') back = scrollY;
  if (i < 0) {
    const was = document.body.dataset.at;
    if (was !== 'wall') { m.innerHTML = wall(); document.body.dataset.at = 'wall'; hang(); }
    top_(-1);
    const s = BOOK.some(c => c.id === id) && document.getElementById(id);
    if (s) s.scrollIntoView(); else if (was && was !== 'wall') scrollTo(0, back);
    document.title = '송지혜 포트폴리오, 펼침';
    return;
  }
  const p = ALLP[i], a = ALLP[i - 1], b = ALLP[i + 1];
  document.body.dataset.at = 'page'; document.title = titleOf(p) + ', 송지혜';
  m.innerHTML = `<div class="read">${sheet(p)}<nav class="pn" aria-label="앞뒤 장">${a ? `<a href="#${a.id}" rel="prev"><small>이전</small>${titleOf(a)}</a>` : '<span></span>'}${b ? `<a href="#${b.id}" rel="next"><small>다음${b.c !== p.c ? ', ' + b.c.t : ''}</small>${titleOf(b)}</a>` : '<a href="#wall" rel="next"><small>끝</small>모두 펼치기</a>'}</nav></div>`;
  top_(i); scrollTo(0, 0); $('#view').scrollLeft = 0;
  if (first !== true) m.focus({ preventScroll: true });
};
addEventListener('hashchange', show);

const frame = () => $('.ply iframe'), tell = msg => frame() && frame().contentWindow.postMessage(msg, '*');
addEventListener('message', e => { const f = frame(); if (f && e.source === f.contentWindow && e.data && e.data.play === 'height') f.style.height = Math.min(3000, Math.max(200, +e.data.h || 0)) + 'px'; });
document.addEventListener('click', e => {
  const q = s => e.target.closest(s), z = $('#zoom');
  const s = q('.shot'), k = q('[data-kind]'), t = q('[data-pt]'), g = q('[data-g]');
  if (s) { z.className = ''; $('div', z).innerHTML = `<img src="img/${s.dataset.img}.webp" alt="${s.dataset.cap}">`; $('p', z).textContent = s.dataset.cap; z.showModal(); }
  if (e.target === z || q('#zoom > button')) z.close();
  if (k) { kind = k.dataset.kind; $('.wall').dataset.k = kind; $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b === k)); $$('.wall section').forEach(x => { x.hidden = kind && !$(`[data-tag="${kind}"]`, x); }); fit(); }
  if (t) { const w = q('.ply'), n = +t.dataset.pt; $$('[data-pt]', w).forEach((b, i) => b.setAttribute('aria-pressed', i === n)); $('.phw', w).innerHTML = playHead(w.dataset.id, n); tell({ play: 'open', key: PLAY[w.dataset.id][n].key }); }
  if (g) { const f = frame(); f.scrollIntoView({ block: 'center' }); if (f.clientWidth > 620) tell({ play: 'guide', i: +g.dataset.g }); }
  if (q('.og')) { const p = ALLP[at(location.hash.slice(1))]; z.className = 'orig'; $('div', z).innerHTML = p.src.map(n => `<i role="img" aria-label="원본 ${n}쪽" style="background-image:url(orig/${Math.ceil(n / 15)}.webp);background-position:0 ${(n - 1) % 15 / (n > 60 ? 14 : 14) * 100}%"></i>`).join(''); $('p', z).textContent = `원본 ${p.src.join(', ')}쪽`; z.showModal(); }
  if (q('.pcb')) { pc = !pc; size(); const i = at(location.hash.slice(1)); top_(i); fit(); }
  if (!q('.mn') || q('.mn a')) $$('.mn[open]').forEach(d => { d.open = false; });
  const a = q('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); show(); }
});
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || $('#zoom').open || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.body.dataset.at !== 'page') return;
  const go = { ArrowRight: '[rel=next]', ArrowLeft: '[rel=prev]' }[e.key], a = go && $(go);
  if (a) { e.preventDefault(); location.hash = a.hash; }
  if (e.key === 'Escape') location.hash = 'wall';
});

/* 휴대폰에서 PC 화면 보기. html의 data-review를 지우면 단추와 원본 쪽 보기가 사라진다 */
const size = () => { const w = document.documentElement.clientWidth; document.body.classList.toggle('narrow', w < 1000); const on = pc && w < 1000; $('#view').classList.toggle('pc', on); $('#site').style.zoom = on ? w / 1440 : ''; };
let lastW = 0;
addEventListener('resize', () => { const w = document.documentElement.clientWidth; if (w !== lastW) { lastW = w; size(); fit(); } });
size(); show(true);
