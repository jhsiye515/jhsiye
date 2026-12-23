// 가. 전시: 실제 화면을 크게 놓고, 글은 제목과 결정만 남긴다
const card = (id, cls, img) => { const c = byId(id); return `<a class="card ${cls}" href="#${id}"><span class="pn ${cls === 'one' ? 'b1' : ''}"><img src="img/${img}.webp" alt=""></span><div class="cap"><div><h2>${c.title}</h2><p>${c.sub}</p></div><span>${c.year}</span></div></a>`; };
const career = () => `<section class="car" id="career"><div class="w split"><h2 class="t2">경력</h2><ul>${CAREER.map(x => `<li><span>${x[0]}</span><span>${x[1]}</span><span>${x[2]}</span></li>`).join('')}</ul></div></section>`;
start({
  home: () => `
  <section class="w hero"><h1>복잡한 운영 화면에서<br>지금 할 일이 먼저 보이게</h1><p>B2B 서비스 기획자 송지혜입니다. 모니터링 신제품을 출시까지 맡았고, 클라우드 관리 플랫폼을 기획하고 있습니다. 경력은 약 8년입니다.</p></section>
  <section class="w" id="works">${card('dashboard', 'one', 'dash_live')}
  <div class="gr">${card('incident', 'g1', 'inc_after')}${card('assistant', 'g2', 'ai_plan')}${card('multicloud', 'g3', 'mc_vs')}${card('ax', 'g4', 'ax_spec')}</div></section>
  <section class="w split sec"><h2 class="t2">다른 작업</h2><div class="rowl">${MORE.slice(1).map(c => `<a href="#${c.id}"><b>${c.name}</b><span>${c.one}</span><span>${c.year}</span></a>`).join('')}</div></section>
  <section class="w split sec" id="about"><h2 class="t2">일하는 방식</h2><div class="ways">${WAYS.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>${career()}`,
  work: c => {
    const n = nextOf(c), f = c.shots[0], main = !!c.decs;
    return `
    <section class="w wh"><p>${c.name}, ${c.sub}, ${c.year}</p><h1>${main ? c.h1 : c.title}</h1></section>
    <section class="big">${main ? shot(c.hero, c.title) : shot(...f.slice(0, 2)).replace('class="shot"', `class="shot ${f[2] ? 'tallh' : ''}"`)}</section>
    <dl class="w meta">${['어떤 데이터', '어느 부분', '어떻게 보여 줬나'].map((t, i) => `<div><dt>${t}</dt><dd>${c.how[i]}</dd></div>`).join('')}</dl>
    <section class="w split sec"><h2 class="t2">${main ? '문제와 판단' : '문제와 결정'}</h2><div class="lead">${main ? c.trio.map(([k, h, t]) => `<div><span>${k}</span><div style="display:block;border:0;padding:0"><h3>${h}</h3><p>${t}</p></div></div>`).join('') + `<div><span>맡은 일</span><p style="margin:0;color:var(--ink)">${c.facts['맡은 일']}</p></div>` : [['문제', c.q], ['결정', c.d], ['결과', c.r]].map(([k, t]) => `<div><span>${k}</span><h3>${t}</h3></div>`).join('')}</div></section>
    ${main ? `<section class="w scw">${sceneHTML(c.id)}</section>
    <section class="w">${c.decs.map(d => `<article class="ex"><div class="stg">${visual(d)}</div><div class="tx"><h3>${d.h}</h3>${[['문제', d.q], ['결정', d.d], ['근거', d.w]].map(([k, t]) => `<dl><dt>${k}</dt><dd>${t}</dd></dl>`).join('')}</div></article>`).join('')}</section>
    <section class="w split sec"><h2 class="t2">결과</h2><div class="num">${c.nums.map(([b, t]) => `<div><b>${b}</b><p>${t}</p></div>`).join('')}</div></section>` : ''}
    <section class="w gal">${c.shots.slice(main ? 0 : 1).map(s => `<figure>${shot(s[0], s[1])}<figcaption>${s[1]}</figcaption></figure>`).join('')}</section>
    <a class="nx" href="#${n.id}"><div class="w"><span>다음 작업</span><b>${n.title}</b></div></a>`;
  }
});
