// 사례마다 하나씩: 데이터 → 고른 부분 → 화면. 고른 값이 바뀌면 세 칸이 함께 바뀐다.
// 여기 나오는 이름과 숫자는 모두 예시.
const STAGES = {};

const opts = (name, list, cur) => `<div class="opts">${list.map(([v, t]) =>
  `<button type="button" data-k="${name}" data-v="${v}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
const col = (title, note, body) => `<div class="col"><header><b>${title}</b><span>${note}</span></header>${body}</div>`;

/* 인시던트: 기한을 어느 시각부터 세는지에 따라 순서가 달라진다 */
{
  const NOW = 9 * 60, FROM = 2 * 60, SPAN = 12 * 60;
  const rows = [
    { id: 'INC-1304', t: 'API 응답 지연', lv: 'Critical', lim: 120, occ: 120, reg: 540 },
    { id: 'INC-1302', t: '커넥션 풀 포화', lv: 'Major', lim: 240, occ: 370, reg: 380 },
    { id: 'INC-1313', t: '로그 수집 누락', lv: 'Major', lim: 240, occ: 210, reg: 490 },
    { id: 'INC-1309', t: '결제 배치 실패', lv: 'Critical', lim: 120, occ: 445, reg: 450 },
    { id: 'INC-1306', t: '인증 응답 지연', lv: 'Minor', lim: 480, occ: 300, reg: 305 }
  ];
  const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const len = m => { m = Math.abs(m); const h = Math.floor(m / 60), r = m % 60; return [h && h + '시간', r && r + '분'].filter(Boolean).join(' '); };
  const left = (r, k) => r[k] + r.lim - NOW;
  const pct = m => (m - FROM) / SPAN * 100;
  STAGES.incident = {
    init: { base: 'occ', row: 'INC-1304' },
    view(s) {
      const sorted = [...rows].sort((a, b) => left(a, s.base) - left(b, s.base));
      const me = rows.find(r => r.id === s.row), l = left(me, s.base), at = sorted.indexOf(me) + 1;
      const word = s.base === 'occ' ? '실제 발생 시각' : '등록 시각';
      return {
        html: col('데이터', '장애 기록', `<table><thead><tr><th>번호</th><th>심각도</th><th>실제 발생</th><th>등록</th></tr></thead><tbody>${rows.map(r =>
          `<tr class="pick ${r.id === s.row ? 'sel' : ''}" data-k="row" data-v="${r.id}"><td><button type="button">${r.id}</button></td><td>${r.lv}</td><td class="${s.base === 'occ' ? 'on' : ''}">${hm(r.occ)}</td><td class="${s.base === 'reg' ? 'on' : ''}">${hm(r.reg)}</td></tr>`).join('')}</tbody></table>`)
        + col('고른 부분', '기한을 세는 기준', `<fieldset class="ask"><legend>처리 기한을 언제부터 셀까요?</legend>${opts('base', [['occ', '실제 발생 시각'], ['reg', '등록 시각']], s.base)}</fieldset><p class="rule">이 예시의 기한은 Critical 2시간, Major 4시간, Minor 8시간입니다. 알람으로 발생 시각을 알 수 있어 <b>실제 발생 시각</b>으로 정했습니다.</p>`)
        + col('화면', '기한이 급한 순서', `<div class="scr"><div class="bar">처리 현황 <span>지금 ${hm(NOW)}</span></div>${sorted.map(r => {
          const d = left(r, s.base), a = pct(r[s.base]);
          return `<div class="inc ${d < 0 ? 'over' : ''} ${r.id === s.row ? 'sel' : ''}"><div>${r.t}<small>${r.id} · ${r.lv}</small></div><div class="trk"><i style="left:${a}%;width:${Math.max(.8, pct(NOW) - a)}%"></i><u style="left:${pct(r[s.base] + r.lim)}%"></u><s style="left:${pct(NOW)}%"></s></div><strong>${len(d)} ${d < 0 ? '초과' : '남음'}</strong></div>`;
        }).join('')}<p class="key">막대는 지난 시간, 검은 선은 처리 기한, 점선은 지금입니다.</p></div>`),
        say: `${me.id}: ${word}부터 세면 ${len(l)} ${l < 0 ? '초과' : '남음'}, ${at === 1 ? '목록 맨 위입니다.' : `목록 ${at}번째입니다.`}${me.id === 'INC-1304' && s.base === 'reg' ? ' 이미 늦은 장애가 아래로 밀립니다.' : ''}`
      };
    }
  };
}

/* 대시보드: 어떤 값, 어떤 대상, 어떤 모양 */
{
  const T = ['14:00', '14:10', '14:20', '14:30', '14:40', '14:50'];
  const D = {
    'web-01': { cpu: [38, 41, 78, 64, 47, 42], mem: [61, 62, 66, 67, 65, 64], ses: [18, 21, 38, 33, 24, 20] },
    'web-02': { cpu: [29, 31, 34, 33, 30, 28], mem: [54, 54, 55, 56, 55, 55], ses: [12, 14, 15, 16, 13, 12] }
  };
  const N = { cpu: ['CPU 사용률', '%', 100], mem: ['메모리 사용률', '%', 100], ses: ['동시 작업 수', '개', 40] };
  const S = { line: '선', bar: '막대', num: '최댓값' };
  const chart = (v, max, unit, shape, color) => {
    if (shape === 'num') { const m = Math.max(...v); return `<div class="big">${m}${unit}<small>${T[v.indexOf(m)]}에 가장 높음</small></div>`; }
    const W = 440, H = 170, L = 40, B = 24, x = i => L + 24 + i * (W - L - 48) / 5, y = n => 14 + (H - B - 14) * (1 - n / max);
    const grid = [0, max / 2, max].map(n => `<path d="M${L} ${y(n)}H${W}" stroke="#d5dade"/><text x="${L - 6}" y="${y(n) + 4}" text-anchor="end">${n}${n === max ? unit : ''}</text>`).join('');
    const p = Math.max(...v), pi = v.indexOf(p);
    const body = shape === 'bar'
      ? v.map((n, i) => `<rect x="${x(i) - 17}" y="${y(n)}" width="34" height="${y(0) - y(n)}" fill="${color}"/>`).join('')
      : `<polyline points="${v.map((n, i) => x(i) + ',' + y(n)).join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>${v.map((n, i) => `<circle cx="${x(i)}" cy="${y(n)}" r="4.5" fill="${color}"/>`).join('')}`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${v.map((n, i) => T[i] + ' ' + n + unit).join(', ')}">${grid}${body}<text x="${x(pi)}" y="${y(p) - 9}" text-anchor="middle" style="font-weight:700;fill:#15181c">${p}${unit}</text>${T.map((t, i) => `<text x="${x(i)}" y="${H - 3}" text-anchor="middle">${t}</text>`).join('')}</svg>`;
  };
  STAGES.dashboard = {
    init: { val: 'cpu', who: 'web-01', shape: 'line' },
    view(s) {
      const [nm, u, max] = N[s.val], v = D[s.who][s.val];
      return {
        html: col('데이터', '서버가 10분마다 보낸 기록', `<table><thead><tr><th>시각</th><th>서버</th><th>CPU</th><th>메모리</th><th>작업</th></tr></thead><tbody>${['web-01', 'web-02'].map(w => T.map((t, i) =>
          `<tr class="${w !== s.who && i > 1 ? 'rest' : ''}"><td>${t}</td><td class="${w === s.who ? 'on' : ''}">${w}</td>${['cpu', 'mem', 'ses'].map(k => `<td class="${w === s.who && k === s.val ? 'on' : ''}">${D[w][k][i]}${N[k][1]}</td>`).join('')}</tr>`).join('')).join('')}</tbody></table>`)
        + col('고른 부분', '위젯마다 정하는 세 가지', `<fieldset class="ask"><legend>어떤 값을 볼까요?</legend>${opts('val', [['cpu', 'CPU'], ['mem', '메모리'], ['ses', '동시 작업']], s.val)}</fieldset><fieldset class="ask"><legend>어느 서버를 볼까요?</legend>${opts('who', [['web-01', 'web-01'], ['web-02', 'web-02']], s.who)}</fieldset><fieldset class="ask"><legend>어떤 모양으로 볼까요?</legend>${opts('shape', Object.entries(S), s.shape)}</fieldset><p class="rule">고른 값에 연결한 위젯만 다시 계산합니다. 비교하려고 고정해 둔 위젯은 바뀌지 않습니다.</p>`)
        + col('화면', '운영자가 꾸린 대시보드', `<div class="scr"><div class="bar">내 대시보드 <span>14:00 – 14:50</span></div><div class="wg"><h4>${nm} · ${s.who}<span>고른 값에 연결함</span></h4>${chart(v, max, u, s.shape, '#e8482c')}</div><div class="wg"><h4>동시 작업 수 · web-02<span>비교용으로 고정함</span></h4>${chart(D['web-02'].ses, 40, '개', 'line', '#6f7b87')}</div></div>`),
        say: `표에서 고른 ${s.who}의 ${nm} 여섯 칸이 ${s.shape === 'num' ? '숫자 하나로' : s.shape === 'bar' ? '막대 여섯 개로' : '선 하나로'} 보입니다.`
      };
    }
  };
}

/* AI 어시스턴트: 유휴 자원 판정 세 단계 */
{
  const vms = [
    { id: 'vm-batch-03', age: 180, off: 0, cpu: 2, net: 0, spec: 'vCPU 4 · 메모리 16GB' },
    { id: 'vm-app-01', age: 240, off: 0, cpu: 3, net: 210 },
    { id: 'vm-old-02', age: 400, off: 32, cpu: null, net: null, spec: '스토리지 200GB' },
    { id: 'vm-new-05', age: 6, off: 0, cpu: 1, net: 0 },
    { id: 'vm-web-04', age: 300, off: 0, cpu: 71, net: 5400 }
  ];
  const judge = v => v.age < 14 ? { at: 0, w: '보류', why: `만든 지 ${v.age}일이라 아직 판단하지 않습니다.`, k: ['age'], next: '14일이 지난 뒤 다시 봅니다' }
    : v.off > 14 ? { at: 1, w: '장기 미사용', why: `${v.off}일째 꺼져 있지만 스토리지 비용은 나갑니다.`, k: ['off'], next: v.spec + ' 회수 가능' }
    : v.cpu < 5 && !v.net ? { at: 2, w: '유휴', why: `CPU 최대 ${v.cpu}%, 네트워크 사용이 없습니다.`, k: ['cpu', 'net'], next: v.spec + ' 회수 가능' }
    : v.cpu < 5 ? { at: 2, w: '의심', why: `CPU는 최대 ${v.cpu}%로 낮지만 네트워크를 하루 ${v.net}MB 씁니다.`, k: ['cpu', 'net'], next: '담당자 확인이 필요합니다' }
    : { at: 2, w: '사용 중', why: `CPU 최대 ${v.cpu}%로 쓰고 있습니다.`, k: ['cpu'], next: '그대로 둡니다' };
  const ST = [['만든 지 14일이 안 됐나요?', '맞으면 보류'], ['14일 넘게 꺼져 있나요?', '맞으면 장기 미사용'], ['CPU와 네트워크를 함께 보면?', 'CPU 최대 5% 미만일 때 네트워크로 유휴와 의심을 나눔']];
  STAGES.assistant = {
    init: { vm: 'vm-app-01' },
    view(s) {
      const v = vms.find(x => x.id === s.vm), j = judge(v);
      const c = (x, k, t) => `<td class="${x === v && j.k.includes(k) ? 'on' : ''}">${t}</td>`;
      return {
        html: col('데이터', '가상 머신(VM) 14일 기록', `<table><thead><tr><th>이름</th><th>만든 지</th><th>전원</th><th>CPU 최대</th><th>네트워크</th></tr></thead><tbody>${vms.map(x =>
          `<tr class="pick ${x === v ? 'sel' : ''}" data-k="vm" data-v="${x.id}"><td><button type="button">${x.id}</button></td>${c(x, 'age', x.age + '일')}${c(x, 'off', x.off ? `꺼짐 ${x.off}일` : '켜짐')}${c(x, 'cpu', x.cpu == null ? '–' : x.cpu + '%')}${c(x, 'net', x.net == null ? '–' : x.net ? x.net.toLocaleString() + 'MB' : '없음')}</tr>`).join('')}</tbody></table><p class="rule" style="margin-top:12px">VM 이름을 눌러 바꿔 보세요.</p>`)
        + col('고른 부분', '판정하는 순서', `<ol class="steps">${ST.map(([q, a], i) => `<li class="${i === j.at ? 'stop' : i > j.at ? 'skip2' : ''}"><b>${q}</b>${i === j.at ? `<em>${j.w}</em>` : i < j.at ? '아니요, 다음 단계로' : '앞에서 정해져 보지 않음'}</li>`).join('')}</ol><p class="rule">CPU 하나로 정하지 않습니다. 캐시 서버처럼 CPU가 낮아도 네트워크로 일하는 서버가 있습니다.</p>`)
        + col('화면', '근거와 함께 답하는 AI', `<div class="scr"><div class="bar">AI 어시스턴트 <span>CMP</span></div><div class="chat"><div class="q">${v.id} 지워도 돼?</div><div class="a"><h4>${j.w}</h4><mark>${j.why}</mark><dl><dt>다음</dt><dd>${j.next}</dd><dt>기준</dt><dd>최근 14일</dd></dl><span class="fake">가상 머신 목록에서 보기</span></div><p class="sub" style="margin:0;font-size:14px">AI는 직접 지우지 않습니다. 삭제는 원래 화면에서 사람이 합니다.</p></div></div>`),
        say: `${v.id}: 판정은 「${j.w}」, ${j.at + 1}단계에서 정해졌습니다.`
      };
    }
  };
}

/* 기획팀 AX: 기획서의 빈칸을 AI가 어떻게 채우는가 */
{
  const it = {
    keep: { n: '보관 기간', a: '미확정', b: '60일', off: 0, r: '보관은 사람이 정하는 항목입니다. AI는 값을 넣지 않고 미확정으로 남깁니다.', bad: '원문에 없는 60일을 AI가 지어 넣었습니다.', good: '원문에 없어 미확정으로 남았습니다.' },
    del: { n: '삭제 권한', a: 'PERM-03', b: '', r: '공통 정책의 권한 규칙 번호만 적습니다. 정책이 바뀌면 정책 문서 한 곳만 고칩니다.', bad: '권한이 적혀 있지 않아 조회자에게도 삭제 버튼을 켰습니다.', good: '권한 규칙을 따라 조회자에게는 삭제 버튼이 꺼졌습니다.' },
    empty: { n: '빈 화면 문구', a: 'EMPTY-01', b: '', r: '같은 상황의 문구는 공통 문구 번호로 가리킵니다.', bad: '문구가 없어 AI가 임의로 지었습니다.', good: '공통 문구를 그대로 썼습니다.' }
  };
  STAGES.ax = {
    init: { spec: 'yes', item: 'del' },
    view(s) {
      const y = s.spec === 'yes', cur = it[s.item], hit = k => k === s.item ? 'hit' : '';
      return {
        html: col('데이터', '기획자가 쓴 기획서', `<table><thead><tr><th>항목</th><th>적힌 내용</th></tr></thead><tbody><tr><td>화면</td><td>알림 관리</td></tr><tr><td>보는 사람</td><td>조회자</td></tr>${Object.entries(it).map(([k, x]) =>
          `<tr class="pick ${k === s.item ? 'sel' : ''}" data-k="item" data-v="${k}"><td><button type="button">${x.n}</button></td><td class="${k === s.item ? 'on' : ''}">${y ? x.a : '적혀 있지 않음'}</td></tr>`).join('')}</tbody></table><p class="rule" style="margin-top:12px">항목을 눌러 바꿔 보세요.</p>`)
        + col('고른 부분', '빈칸을 다루는 규칙', `<fieldset class="ask"><legend>작성 규격을 쓸까요?</legend>${opts('spec', [['yes', '규격대로 쓰기'], ['no', '규격 없이 쓰기']], s.spec)}</fieldset><p class="rule">${y ? cur.r : '규격이 없으면 빈칸이 있는지도 모른 채 AI에 넘어갑니다. AI는 빈칸을 그럴듯한 값으로 채웁니다.'}</p>`)
        + col('화면', 'AI가 그린 화면', `<div class="scr"><div class="bar">알림 관리 <span>조회자로 보는 중</span></div><div class="frm"><div><label>보관 기간</label><p><span class="v ${hit('keep')}">${y ? '미확정' : '60일'}</span></p></div><div><label>알림 삭제</label><p><span class="v ${y ? 'off' : ''} ${hit('del')}">삭제</span>${y ? '<small>삭제 권한이 없습니다</small>' : ''}</p></div><div><label>알림이 없을 때</label><p><span class="v ${hit('empty')}">${y ? '아직 받은 알림이 없습니다' : '데이터를 불러오세요!'}</span></p></div></div></div>`),
        say: y ? cur.good : cur.bad
      };
    }
  };
}

function mountStage(root, id, link) {
  const st = STAGES[id], s = { ...st.init };
  root.innerHTML = `<div class="stage"><div class="cols"></div><div class="say"><p aria-live="polite"></p>${link ? `<a class="go" href="#${id}">이 사례 자세히 보기</a>` : ''}</div></div>`;
  const cols = root.querySelector('.cols'), say = root.querySelector('.say p');
  const draw = () => { const v = st.view(s); cols.innerHTML = v.html; say.textContent = v.say; };
  cols.addEventListener('click', e => {
    const t = e.target.closest('[data-k]'); if (!t) return;
    const { k, v } = t.dataset; s[k] = v; draw();
    const again = cols.querySelector(`[data-k="${k}"][data-v="${v}"]`);
    (again.matches('button') ? again : again.querySelector('button')).focus({ preventScroll: true });
  });
  draw();
}
