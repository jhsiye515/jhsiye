// 두 버전이 함께 쓰는 동작: 보는 크기, 주소 이동, 캡처 크게 보기, 눌러 보는 장면
const $ = (q, r = document) => r.querySelector(q);
const ALL = [...CASES.map(c => ({ ...c, ...LINE[c.id] })), ...MORE];
const byId = id => ALL.find(c => c.id === id);

/* 캡처. mark는 [왼쪽, 위, 너비, 높이] 퍼센트, tall이면 세로로 긴 캡처 */
const shot = (img, cap, mark, tall) => `<button type="button" class="shot" data-img="${img}" data-cap="${cap}" aria-label="${cap} 크게 보기"${tall ? ' style="max-width:560px"' : ''}><img src="img/${img}.webp" alt="${cap}"${SIZE[img] ? ` width="${SIZE[img][0]}" height="${SIZE[img][1]}"` : ''}>${mark ? `<i style="left:${mark[0]}%;top:${mark[1]}%;width:${mark[2]}%;height:${mark[3]}%"></i>` : ''}</button>`;
const visual = d => `<figure>${d.img ? shot(d.img, d.cap, d.m, d.tall) + `<figcaption>${d.cap}</figcaption>` : d.html}</figure>`;

/* 눌러 보는 장면 네 개. 이름과 숫자는 모두 예시 */
const SCENES = {};
{
  const D = [['me', 'API 응답 지연', 'Critical', 120, 120, 540], ['b', '로그 수집 누락', 'Major', 240, 210, 490], ['c', '결제 배치 실패', 'Critical', 120, 445, 450], ['d', '커넥션 풀 포화', 'Major', 240, 370, 380], ['e', '인증 응답 지연', 'Minor', 480, 300, 305]];
  const len = m => { m = Math.abs(m); const h = Math.floor(m / 60), r = m % 60; return [h && h + '시간', r && r + '분'].filter(Boolean).join(' '); };
  SCENES.incident = {
    h: '같은 장애인데<br>왜 순서가 달라질까요', app: '처리 현황',
    steps: [['02:00', 'API 장애가 났습니다', '처리 기한은 두 시간입니다', '지금 02:00', '아직 아무도 등록하지 않아 목록이 비어 있습니다.'],
      ['09:00', '운영자가 장애를 등록합니다', '등록한 시각부터 셀 때', '지금 09:00', '이미 늦은 장애가 세 번째로 밀렸습니다.'],
      ['09:00', '기준을 바꿨습니다', '실제로 난 시각부터 셀 때', '지금 09:00', '다섯 시간 늦은 장애가 맨 위로 올라왔습니다.']],
    draw(el, i) {
      if (!el.firstElementChild) el.innerHTML = D.map(d => `<div class="rw ${d[0] === 'me' ? 'me' : ''}" data-r="${d[0]}"><div>${d[1]}<small>${d[2]}</small></div><div class="ln"><i></i></div><strong></strong></div>`).join('');
      const k = [0, 5, 4][i], o = k ? [...D].sort((p, q) => p[k] + p[3] - q[k] - q[3]) : D, h = $('.rw', el).offsetHeight;
      D.forEach(d => {
        const e = $(`[data-r=${d[0]}]`, el), l = k ? d[k] + d[3] - 540 : 0;
        e.style.top = o.indexOf(d) * h + 'px'; e.style.opacity = k ? 1 : 0; e.setAttribute('aria-hidden', !k);
        e.classList.toggle('over', l < 0);
        if (k) { $('strong', e).textContent = len(l) + (l < 0 ? ' 초과' : ' 남음'); const a = (d[k] - 120) / 420 * 100; $('i', e).style.cssText = `left:${Math.min(a, 98)}%;width:${Math.max(2, 100 - a)}%`; }
      });
    }
  };
}
{
  const T = ['14:00', '14:10', '14:20', '14:30', '14:40'], cpu = [38, 41, 78, 64, 47], mem = [61, 62, 66, 67, 65], ses = [18, 21, 38, 33, 24];
  const x = i => 70 + i * 135, y = n => 170 - n * 1.5;
  const svg = `<svg viewBox="0 0 660 200" role="img" aria-label="web-01 CPU 사용률. 14:20에 78%로 가장 높음">${[0, 50, 100].map(n => `<path d="M46 ${y(n)}H650" stroke="#dde1e5"/><text x="38" y="${y(n) + 5}" text-anchor="end">${n}${n === 100 ? '%' : ''}</text>`).join('')}<polyline points="${cpu.map((n, i) => x(i) + ',' + y(n)).join(' ')}" fill="none" stroke="#ee4b26" stroke-width="3"/>${cpu.map((n, i) => `<circle cx="${x(i)}" cy="${y(n)}" r="5" fill="#ee4b26"/><text x="${x(i)}" y="195" text-anchor="middle">${T[i]}</text>`).join('')}<text x="${x(2)}" y="${y(78) - 13}" text-anchor="middle" style="fill:#d23c18;font-weight:600;font-size:18px">78%</text></svg>`;
  SCENES.dashboard = {
    h: '쌓이는 기록에서<br>필요한 칸만 화면으로', app: '내 대시보드',
    steps: [['데이터', '서버가 기록을 보냅니다', '10분마다 한 줄씩 쌓입니다', '서버 web-01', '이 표만 보고는 언제 문제가 있었는지 찾기 어렵습니다.'],
      ['고르기', '볼 값을 고릅니다', '운영자가 CPU를 골랐습니다', 'CPU 사용률', '고른 값만 남고 나머지는 물러납니다.'],
      ['화면', '모양을 정하면 위젯이 됩니다', '개발 요청 없이 바로 바뀝니다', 'CPU 사용률', '14시 20분에 CPU가 78%까지 올랐습니다.']],
    draw(el, i) {
      const tb = r => `<table class="dt ${i ? 'dim' : ''}"><thead><tr><th>시각</th><th>CPU</th><th>메모리</th><th>동시 작업</th></tr></thead><tbody>${T.slice(0, r).map((t, n) => `<tr><td class="${i ? 'on' : ''}">${t}</td><td class="${i ? 'on' : ''}">${cpu[n]}%</td><td>${mem[n]}%</td><td>${ses[n]}개</td></tr>`).join('')}</tbody></table>`;
      el.innerHTML = i === 2 ? `<div class="half">${tb(3)}<div>${svg}</div></div>` : tb(5);
    }
  };
}
{
  const rows = (k) => `<table class="dt"><thead><tr><th>이름</th><th>만든 지</th><th>CPU 최대</th><th>네트워크</th></tr></thead><tbody><tr><td>vm-app-01</td><td>240일</td><td class="${k > 0 ? 'on' : ''}">3%</td><td class="${k > 1 ? 'on' : ''}">하루 210MB</td></tr></tbody></table>`;
  SCENES.assistant = {
    h: 'CPU가 3%인 서버,<br>지워도 될까요', app: 'AI 어시스턴트',
    steps: [['질문', '운영자가 AI에게 묻습니다', '쓰지 않는 서버를 찾는 중입니다', 'CMP', 'AI가 답하려면 판정 기준이 있어야 합니다.'],
      ['CPU만', 'CPU 하나로 판단하면', '최대 사용률이 5%보다 낮습니다', 'CMP', '일하고 있는 서버를 지울 뻔했습니다.'],
      ['함께', '네트워크까지 보기로 했습니다', '캐시 서버처럼 CPU가 낮아도 일합니다', 'CMP', '확정하지 않고 근거를 붙여 사람에게 넘깁니다. 삭제는 원래 화면에서 사람이 합니다.']],
    draw(el, i) {
      el.innerHTML = `<div class="talk"><p class="q">vm-app-01 지워도 돼?</p>${rows(i)}${[`<p class="r">판정 기준을 정하는 중입니다.</p>`, `<p class="r bad"><b>지워도 됩니다</b>CPU를 거의 쓰지 않습니다.</p>`, `<p class="r"><b>확인이 필요합니다</b>CPU는 낮지만 네트워크를 하루 210MB 씁니다. 담당자에게 먼저 확인해 주세요.</p>`][i]}</div>`;
    }
  };
}
{
  const V = [['적혀 있지 않음', '적혀 있지 않음', '적혀 있지 않음'], ['60일', '누구나 누를 수 있음', '「데이터를 불러오세요!」'], ['미확정', '조회자는 누를 수 없음', '「아직 받은 알림이 없습니다」']];
  const N = ['', '', ''], C = ['원문에 없어 사람이 정합니다', '권한 규칙 PERM-03', '공통 문구 EMPTY-01'];
  SCENES.ax = {
    h: '기획서의 빈칸을<br>AI는 어떻게 채울까요', app: '알림 관리',
    steps: [['빈칸', '정하지 않은 것이 있습니다', '기획자도 모르고 지나갑니다', '기획서', '보관 기간, 삭제 권한, 안내 문구가 비어 있습니다.'],
      ['지어냄', 'AI가 그럴듯하게 채웁니다', '「알아서 정리해 줘」라고 맡겼을 때', 'AI가 그린 화면', '60일도, 삭제 권한도 원문에는 없는 내용입니다.'],
      ['규격', '작성 규격을 만들었습니다', '규칙은 번호로, 모르는 값은 미확정으로', 'AI가 그린 화면', '누가 AI에게 맡겨도 같은 결과가 나옵니다.']],
    draw(el, i) {
      el.innerHTML = `<dl class="fm">${['보관 기간', '삭제 버튼', '빈 화면 문구'].map((t, n) => `<div><dt>${t}</dt><dd class="${['none', 'bad', ''][i]}">${V[i][n]}<small>${i === 2 ? C[n] : N[n]}</small></dd></div>`).join('')}</dl>`;
    }
  };
}
const sceneHTML = (id, link, tag = 'h2') => { const s = SCENES[id]; return `<div class="scene" data-scene="${id}"><div><${tag} class="sh">${s.h}</${tag}><ol class="steps">${s.steps.map((x, i) => `<li><button type="button" data-i="${i}"><b>${x[0]}</b><span>${x[1]}<small>${x[2]}</small></span></button></li>`).join('')}</ol>${link ? `<a class="more" href="#${id}">${byId(id).name} 자세히 보기</a>` : ''}</div><div class="app"><header><b>${s.app}</b><span></span></header><div class="bd"></div><footer></footer></div></div>`; };
const playScene = (el, i) => {
  const s = SCENES[el.dataset.scene]; el.dataset.at = i;
  el.querySelectorAll('.steps button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('.app header span', el).textContent = s.steps[i][3]; $('.app footer', el).textContent = s.steps[i][4]; s.draw($('.bd', el), i);
};
/* 화면에 들어오면 한 번 저절로 넘어가고, 누르면 멈춘다 */
let timers = [], seen;
const startScenes = () => {
  timers.forEach(clearTimeout); timers = []; if (seen) seen.disconnect();
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  seen = new IntersectionObserver(l => l.forEach(x => {
    if (!x.isIntersecting) return; seen.unobserve(x.target);
    [0, 1, 2].forEach(i => timers.push(setTimeout(() => { if (!x.target.dataset.held) playScene(x.target, i); }, i * 2200)));
  }), { threshold: .45 });
  document.querySelectorAll('.scene').forEach(e => { playScene(e, 2); if (!still) seen.observe(e); });
};
const redraw = () => document.querySelectorAll('.scene').forEach(e => playScene(e, +e.dataset.at || 0));

/* 주소의 #이름이 화면을 정한다 */
function start({ home, work }) {
  const go = first => {
    const id = location.hash.slice(1), c = byId(id), main = $('#main');
    main.innerHTML = c ? work(c) : home();
    document.body.dataset.page = c ? 'work' : 'home';
    startScenes();
    const spot = !c && id && id !== 'home' && document.getElementById(id);
    if (spot) spot.scrollIntoView(); else if (first !== true) scrollTo(0, 0);
    $('#view').scrollLeft = 0;
    if (first !== true) main.focus({ preventScroll: true });
  };
  addEventListener('hashchange', go); go(true);
}
/* 사례 안쪽: 바로 가기, 범위, 더 정한 것, 직접 써 보기 */
const D = id => DETAIL[id];
const jump = c => `<nav class="jump" aria-label="이 사례에서">${[['s-why', '문제와 판단'], ['s-dec', '정한 것'], PLAY[c.id] && ['play', '직접 써 보기'], c.nums || D(c.id).nums ? ['s-res', '결과'] : 0, ['s-more', '더 자세히']].filter(Boolean).map(x => `<button type="button" data-go="${x[0]}">${x[1]}</button>`).join('')}</nav>`;
const wayLinks = w => `<p class="wl">${w[2].map(id => `<a href="#${id}">${byId(id).name}</a>`).join('')}</p>`;
const numsOf = c => c.nums || D(c.id).nums || [];
/* 결정에서 이미 보여 준 캡처는 아래에서 되풀이하지 않는다 */
const restShots = c => { const used = (c.decs || D(c.id).decs).map(d => d.img); return c.shots.slice(c.decs ? 0 : 1).filter(s => !used.includes(s[0])); };
const trioOf = c => c.trio ? [...c.trio.slice(0, 2), ...(D(c.id).turn ? [['전환점', ...D(c.id).turn]] : []), ...c.trio.slice(2)] : [['문제', c.q], ['결정', c.d], ['결과', c.r]];
const scope = c => { const d = D(c.id); return `<div class="scope"><div class="ab"><p><span>전</span>${d.from}</p><p><span>후</span>${d.to}</p></div><dl>${[['기간', d.when], ...d.scope, ['배운 것', d.learn]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`; };
const made = c => D(c.id).made ? `<div class="made"><h3 class="t2">직접 만든 에이전트와 양식</h3><ul>${D(c.id).made.map(m => `<li><b>${m[0]}</b><p>${m[1]}</p><p class="hu">사람은 ${m[2]}</p></li>`).join('')}</ul></div>` : '';
const extra = c => { const d = D(c.id); return `${d.extra ? `<div class="xt"><h3 class="t2">더 정한 것</h3>${d.extra.map(e => `<details><summary>${e[0]}</summary><div><p>${e[1]}</p>${e[2] ? shot(e[2], e[0]) : ''}</div></details>`).join('')}</div>` : ''}${d.docs ? `<details class="docs"><summary>기획서와 캡처 ${d.docs.length}장 더 보기</summary><div>${d.docs.map(s => `<figure>${shot(s[0], s[1])}<figcaption>${s[1]}</figcaption></figure>`).join('')}</div></details>` : ''}`; };
const playHead = (id, n) => { const p = PLAY[id][n]; return `<div class="ph"><div><h3>${p.now}</h3><p>${p.who}${(p.who.charCodeAt(p.who.length - 1) - 44032) % 28 ? '이' : '가'} ${p.goal}</p><button type="button" class="go" data-g="-1">사용법 따라 하기</button></div><ol>${p.does.map((x, i) => `<li><button type="button" data-g="${i}"><b>${x[0]}</b><span>${x[1]}</span></button></li>`).join('')}</ol></div>`; };
const play = c => PLAY[c.id] ? `<section class="play" id="play" data-id="${c.id}" data-n="0"><div class="w"><h2 class="t2">직접 써 보기</h2>${PLAY[c.id].length > 1 ? `<div class="pt">${PLAY[c.id].map((p, i) => `<button type="button" aria-pressed="${!i}" data-pt="${i}">${p.name}</button>`).join('')}</div>` : ''}<div class="phw">${playHead(c.id, 0)}</div><iframe title="${byId(c.id).name} 프로토타입" src="play/index.html#${PLAY[c.id][0].key}" loading="lazy"></iframe><p class="pn2">실제 화면을 바탕으로 다시 만든 화면입니다. 이름과 숫자는 예시입니다.</p></div></section>` : '';
const toPlay = msg => { const f = $('#play iframe'); if (f) f.contentWindow.postMessage(msg, '*'); };
addEventListener('message', e => { const f = $('#play iframe'); if (f && e.source === f.contentWindow && e.data && e.data.play === 'height') f.style.height = Math.min(3000, Math.max(200, +e.data.h || 0)) + 'px'; });

const nextOf = c => ALL[(ALL.indexOf(c) + 1) % ALL.length];

document.addEventListener('click', e => {
  const step = e.target.closest('.steps button'), s = e.target.closest('.shot'), z = $('#zoom');
  if (step) { const el = step.closest('.scene'); el.dataset.held = 1; $('.app footer', el).setAttribute('aria-live', 'polite'); playScene(el, +step.dataset.i); }
  if (s) { $('img', z).src = `img/${s.dataset.img}.webp`; $('img', z).alt = s.dataset.cap; $('p', z).textContent = s.dataset.cap; z.showModal(); }
  if (e.target === z || e.target.closest('#zoom button')) z.close();
  const go = e.target.closest('[data-go]'), pt = e.target.closest('[data-pt]'), g = e.target.closest('[data-g]');
  if (go) document.getElementById(go.dataset.go).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  if (pt) {
    const p = $('#play'), n = +pt.dataset.pt; p.dataset.n = n;
    p.querySelectorAll('[data-pt]').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    $('.phw', p).innerHTML = playHead(p.dataset.id, n); toPlay({ play: 'open', key: PLAY[p.dataset.id][n].key });
  }
  if (g) { const f = $('#play iframe'); f.scrollIntoView({ block: 'center' }); if (f.clientWidth > 620) toPlay({ play: 'guide', i: +g.dataset.g }); }
  const a = e.target.closest('a[href^="#"]');
  if (a && a.hash === location.hash) { e.preventDefault(); dispatchEvent(new Event('hashchange')); }
});

/* 휴대폰에서도 PC 화면을 볼 수 있게. html의 data-review를 지우면 이 단추가 사라지고 휴대폰 화면만 나온다 */
{
  const bar = $('#bar'), site = $('#site'), view = $('#view');
  let mode = 'fit';
  const size = () => {
    const w = document.documentElement.clientWidth, on = 'review' in document.documentElement.dataset && w < 1000, pc = on && mode !== 'phone';
    bar.hidden = !on; view.classList.toggle('pc', pc);
    site.style.zoom = !pc ? '' : mode === 'big' ? .72 : w / 1440;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
    redraw();
  };
  bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; const at = scrollY / document.documentElement.scrollHeight; mode = b.dataset.m; size(); scrollTo(0, at * document.documentElement.scrollHeight); view.scrollLeft = 0; };
  let last = 0; addEventListener('resize', () => { const w = document.documentElement.clientWidth; if (w !== last) { last = w; size(); } });
  size();
}
