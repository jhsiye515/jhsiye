// 나. 장면: 사례마다 단계를 눌러 화면이 바뀌는 것을 본다
const crumb = c => `<p class="crumb">${c.name}, ${c.sub}, ${c.year}</p>`;
const flow = c => `<dl class="w flow">${['어떤 데이터', '어느 부분', '어떻게 보여 줬나'].map((t, i) => `<div><dt>${t}</dt><dd>${c.how[i]}</dd></div>`).join('')}</dl>`;
const decsOf = c => c.decs || D(c.id).decs;
const picks = (c, at) => decsOf(c).map((d, i) => `<div><button type="button" role="tab" aria-selected="${i === at}" data-d="${i}" data-c="${c.id}">${d.h}</button>${i === at ? `<dl>${[['문제', d.q], ['결정', d.d], ['근거', d.w]].map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl>` : ''}</div>`).join('');
const pickHTML = (c, at) => `<div role="tablist" aria-label="직접 정한 것" aria-orientation="vertical">${picks(c, at)}</div><div class="vis" role="tabpanel" aria-label="${decsOf(c)[at].h}">${visual(decsOf(c)[at])}</div>`;
start({
  home: () => `
  <section class="dark sn"><div class="w">${sceneHTML('incident', 1, 'h1')}</div></section>
  <section class="w what" id="about"><h2>화면을 그리기 전에<br>세는 기준부터 정합니다</h2><p>B2B 서비스 기획자 송지혜입니다. 기한을 언제부터 세는지, 어떤 값을 먼저 보여 줄지 정하면 화면의 순서가 따라옵니다. 모니터링 신제품을 출시까지 맡았고, 클라우드 관리 플랫폼을 기획하고 있습니다. 경력은 약 8년입니다.</p></section>
  <div id="works"><section class="soft sn"><div class="w">${sceneHTML('dashboard', 1)}</div></section>
  <section class="sn"><div class="w">${sceneHTML('assistant', 1)}</div></section>
  <section class="dark sn"><div class="w">${sceneHTML('ax', 1)}</div></section></div>
  <section class="w lst"><h2 class="t2">다른 작업</h2>${MORE.map(c => `<a href="#${c.id}"><b>${c.name}</b>${['데이터', '고른 부분', '화면'].map((t, i) => `<span><small>${t}</small>${c.how[i]}</span>`).join('')}</a>`).join('')}</section>
  <section class="way"><div class="w split"><h2 class="t2">일하는 방식</h2><ol>${WAYS.map(x => `<li><h3>${x[0]}</h3><div><p>${x[1]}</p>${wayLinks(x)}</div></li>`).join('')}</ol></div></section>
  <section class="w split car" id="career"><h2 class="t2">경력</h2><ul>${CAREER.map(x => `<li><span>${x[0]}</span><span>${x[1]}</span><span>${x[2]}</span></li>`).join('')}</ul></section>`,
  work: c => {
    const n = nextOf(c), f = c.shots[0], nx = `<a class="nx" href="#${n.id}"><div class="w"><span>다음 작업</span><b>${n.title}</b></div></a>`;
    const tri = l => `<ol class="w tri">${l.map(([k, h, t]) => `<li><span>${k}</span><h3>${h}</h3>${t ? `<p>${t}</p>` : ''}</li>`).join('')}</ol>`;
    const gal = s => s.length ? `<section class="w gal"><h2 class="t2">실제 화면과 기획서</h2><div>${s.map(x => `<figure>${shot(x[0], x[1], 0, x[2])}<figcaption>${x[1]}</figcaption></figure>`).join('')}</div></section>` : '';
    const top = c.decs ? sceneHTML(c.id, 0, 'h1') + jump(c) : `<h1>${c.title}</h1>${jump(c)}${shot(f[0], f[1]).replace('class="shot"', `class="shot ${f[2] ? 'tallh' : ''}"`)}`;
    return `<section class="top dark"><div class="w">${crumb(c)}${top}</div></section>${flow(c)}
    <div id="s-why">${c.decs ? tri([...trioOf(c), ['맡은 일', c.facts['맡은 일']]]) : tri(trioOf(c)).replace('tri"', 'tri one"')}</div>
    <section class="soft pick" id="s-dec"><div class="w"><h2 class="t2">직접 정한 것</h2><div class="pk" id="pk">${pickHTML(c, 0)}</div></div></section>
    ${play(c)}
    ${numsOf(c).length ? `<section class="soft res" id="s-res"><div class="w"><h2 class="t2">결과</h2><ul>${numsOf(c).map(([b, t]) => `<li><b>${b}</b><p>${t}</p></li>`).join('')}</ul></div></section>` : ''}
    <section class="w more7" id="s-more"><div class="split"><h2 class="t2">기획 범위</h2>${scope(c)}</div>${made(c)}</section>${gal(restShots(c))}
    <section class="w xw">${extra(c)}</section>${nx}`;
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const i = +b.dataset.d, y = b.getBoundingClientRect().top; $('#pk').innerHTML = pickHTML(byId(b.dataset.c), i);
  const now = $(`[data-d="${i}"]`); scrollBy(0, now.getBoundingClientRect().top - y); now.focus({ preventScroll: true });
});
