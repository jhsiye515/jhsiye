/* 송지혜 포트폴리오 — 사이트 스크립트
   기존 index.html 안에 흩어져 있던 <script> 블록을 원래 순서대로 모은 파일입니다.
   각 블록은 같은 전역 범위에서 실행되며, 사이의 세미콜론은 자동 세미콜론 삽입으로
   두 블록이 이어 붙는 것을 막습니다. */

/* ===== [3] block-3 ===== */
;
(function(){var r=document.getElementById('bm');if(!r)return;
var C={ok:'#3a9a62',warn:'#e0a12e',crit:'#d24b4b'},L={ok:'정상',warn:'주의',crit:'위험'};
var G=[{n:'주문 업무',x:175,y:22,w:450,h:130},{n:'결제 업무',x:175,y:184,w:330,h:130}];
var N=[{id:'web-gw',t:'APP',x:78,y:168,st:'ok',al:[0,0],tg:4,act:42},{id:'order-was',t:'APP',x:255,y:92,st:'warn',al:[0,3],tg:6,act:128},{id:'pay-was',t:'APP',x:255,y:252,st:'ok',al:[0,1],tg:4,act:57},{id:'order-db',t:'DB',x:420,y:92,st:'crit',al:[2,1],tg:2,act:31},{id:'pay-db',t:'DB',x:420,y:252,st:'ok',al:[0,0],tg:2,act:9},{id:'batch',t:'APP',x:565,y:92,st:'ok',al:[0,0],tg:1,act:3}];
var E=[{a:'web-gw',b:'order-was',cps:256,ms:180},{a:'web-gw',b:'pay-was',cps:130,ms:95},{a:'order-was',b:'pay-was',cps:36,ms:60},{a:'order-was',b:'order-db',cps:355,ms:42,sql:1240},{a:'pay-was',b:'pay-db',cps:120,ms:18,sql:410},{a:'batch',b:'order-db',cps:8,ms:310,sql:96}];
var S={mk:'sym',em:'cps',q:'',perm:true,sel:null,blk:{}};
var svg=r.querySelector('svg'),tip=r.querySelector('.bm-tip'),toast=r.querySelector('.bm-toast'),det=r.querySelector('.bm-det'),body=r.querySelector('.bm-body'),tb=r.querySelector('.bm-list tbody'),msg=r.querySelector('.bm-msg');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function n(id){return N.filter(function(x){return x.id===id})[0]}
function hit(o){return !S.q||o.id.indexOf(S.q)>=0}
function eOff(e){return S.blk[e.a]||S.blk[e.b]}
function eHit(e){return !S.q||hit(n(e.a))||hit(n(e.b))}
function eVal(e){if(S.em==='sql')return e.sql!=null?e.sql.toLocaleString()+' /min':null;if(S.em==='ms')return e.ms+' ms';return e.cps+' calls/s'}
function ns(t){return document.createElementNS('http://www.w3.org/2000/svg',t)}
function el(t,a,p){var x=ns(t);for(var k in a)x.setAttribute(k,a[k]);if(p)p.appendChild(x);return x}
var flows=[];
function draw(){svg.innerHTML='';flows=[];
 var df=el('defs',{},svg);df.innerHTML='<pattern id="bmdot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e3e7ee"/></pattern><filter id="bmsh" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#1d2533" flood-opacity=".12"/></filter><marker id="bmar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,1L9,5L0,9z" fill="#7d96cf"/></marker>';
 var gG=el('g',{},svg);G.forEach(function(g){el('rect',{x:g.x,y:g.y,width:g.w,height:g.h,rx:14,fill:'#f5f8ff',stroke:'#d9e3f7','stroke-dasharray':'0'},gG);var t=el('text',{x:g.x+14,y:g.y+20,'font-size':11.5,'font-weight':700,fill:'#5b6f99'},gG);t.textContent=g.n});
 var gE=el('g',{},svg),gF=el('g',{},svg),gL=el('g',{},svg),gN=el('g',{},svg);
 E.forEach(function(e){var A=n(e.a),B=n(e.b),dx=B.x-A.x,dy=B.y-A.y,d=Math.sqrt(dx*dx+dy*dy),ux=dx/d,uy=dy/d,R=30;
  var x1=A.x+ux*R,y1=A.y+uy*R,x2=B.x-ux*(R+3),y2=B.y-uy*(R+3),cx=(x1+x2)/2-uy*18,cy=(y1+y2)/2+ux*18,off=eOff(e),dim=!eHit(e);
  var w=off?1.5:Math.max(1.6,Math.min(6,e.cps/60));var pd='M'+x1+','+y1+' Q'+cx+','+cy+' '+x2+','+y2;
  var path=el('path',{d:pd,class:'ed'+(off?' off':'')+(dim?' dim':''),'stroke-width':w,'marker-end':off?'':'url(#bmar)'},gE);
  if(!off){var L=path.getTotalLength(),k=Math.max(1,Math.min(4,Math.round(e.cps/90)));for(var i=0;i<k;i++)flows.push({c:el('circle',{r:2.8,class:'fl'+(dim?' dim':'')},gF),path:path,L:L,sp:0.12+Math.min(e.cps,360)/1400,p:i/k})}
  var mx=.25*x1+.5*cx+.25*x2,my=.25*y1+.5*cy+.25*y2,v=off?'blocked':eVal(e),g=el('g',{class:'el'+(v===null?' na':'')+(dim?' dim':'')},gL),lab=v===null?'해당 없음':v,tw=lab.length*6.2+16;
  el('rect',{x:mx-tw/2,y:my-10,width:tw,height:20,rx:10},g);var tx=el('text',{x:mx,y:my+4},g);tx.textContent=lab});
 N.forEach(function(o){var b=!!S.blk[o.id],g=el('g',{class:'nd'+(b?' blk':'')+(hit(o)?'':' dim')+(S.sel===o.id?' sel':''),transform:'translate('+o.x+','+o.y+')',tabindex:0,'data-id':o.id},gN);
  if(S.sel===o.id)el('circle',{r:36,class:'halo'},g);
  el('circle',{r:27,class:'ring',stroke:b?'#aab1bc':C[o.st],filter:'url(#bmsh)'},g);
  el('circle',{r:19,fill:b?'#eef0f3':(o.t==='DB'?'#eaf0ff':'#eef7f1')},g);
  var m=el('text',{y:4.5,class:'mk'},g);m.textContent=S.mk==='cnt'?(b?'-':o.act):o.t==='DB'?'DB':'APP';
  var nm=el('text',{y:44,class:'nm'},g);nm.textContent=o.id;
  if(b){var bl=el('text',{y:58,class:'nm',fill:'#8b94a1','font-size':10.5},g);bl.textContent='blocked'}
  var al=o.al[0]+o.al[1];if(al&&!b){var bd=el('g',{class:'bd',transform:'translate(16,-28)'},g);el('rect',{x:0,y:-9,width:32,height:17,rx:8.5,fill:o.al[0]?'#d24b4b':'#e0a12e'},bd);var bt=el('text',{x:16,y:3},bd);bt.textContent=al+'/'+o.tg}
  g.addEventListener('mouseenter',function(ev){show(o,ev)});g.addEventListener('mousemove',function(ev){show(o,ev)});g.addEventListener('mouseleave',function(){tip.hidden=true});
  g.addEventListener('click',function(){click(o)});g.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();click(o)}})});
 list();}
function sum(o,dir){return E.filter(function(e){return dir?e.a===o.id:e.b===o.id}).filter(function(e){return !eOff(e)}).reduce(function(s,e){return s+e.cps},0)}
function show(o,ev){var b=r.querySelector('.bm-stage').getBoundingClientRect();tip.innerHTML='<b>'+o.id+'</b><span>유형</span> '+(o.t==='DB'?'DB':'애플리케이션')+' · 대상 '+o.tg+'개<br><span>알람</span> 위험 '+o.al[0]+' · 주의 '+o.al[1]+'<br><span>송신</span> '+sum(o,1)+' calls/s · <span>수신</span> '+sum(o,0)+' calls/s'+(S.blk[o.id]?'<br><span>상태</span> blocked':'');tip.hidden=false;var x=ev.clientX-b.left+14,y=ev.clientY-b.top+14;if(x>b.width-190)x-=200;tip.style.left=x+'px';tip.style.top=y+'px'}
var tt;function click(o){tip.hidden=true;if(!S.perm){toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},1600);return}S.sel=o.id;detail();draw()}
function detail(){var o=n(S.sel);if(!o){det.hidden=true;body.classList.remove('bm-open');return}var b=!!S.blk[o.id];body.classList.add('bm-open');det.hidden=false;
 det.innerHTML='<button class="x" data-x="1" aria-label="닫기">×</button><h6>'+o.id+'</h6><p class="t">비즈니스 상세 · '+(o.t==='DB'?'DB':'애플리케이션')+'</p><dl><dt>상태</dt><dd>'+(b?'<span class="bm-st blk">blocked</span>':'<span class="bm-st '+o.st+'">'+L[o.st]+'</span>')+'</dd><dt>대상</dt><dd>'+o.tg+'개</dd><dt>알람</dt><dd>위험 '+o.al[0]+' · 주의 '+o.al[1]+'</dd><dt>'+(o.t==='DB'?'Active Sessions':'Active Tx')+'</dt><dd>'+(b?'-':o.act)+'</dd><dt>송신 · 수신</dt><dd>'+sum(o,1)+' · '+sum(o,0)+' calls/s</dd></dl><button data-b="1">'+(b?'다시 연결':'연결 끊기')+'</button>';
 det.querySelector('[data-x]').onclick=function(){S.sel=null;detail();draw()};
 det.querySelector('[data-b]').onclick=function(){if(S.blk[o.id])delete S.blk[o.id];else S.blk[o.id]=1;msg.textContent=S.blk[o.id]?o.id+' 연결을 끊었습니다. 맵, 목록, 상세에 blocked로 함께 표시하고 이어진 선의 흐름도 멈춥니다.':o.id+'를 다시 연결했습니다.';detail();draw()}}
function list(){tb.innerHTML=N.map(function(o){var b=!!S.blk[o.id];return '<tr class="'+(hit(o)?'':'dim')+(S.sel===o.id?' sel':'')+'"><td>'+o.id+'</td><td>'+(o.t==='DB'?'DB':'애플리케이션')+'</td><td>'+(b?'<span class="bm-st blk">blocked</span>':'<span class="bm-st '+o.st+'">'+L[o.st]+'</span>')+'</td><td>'+(o.al[0]+o.al[1])+'</td><td>'+(b?'-':o.act)+'</td></tr>'}).join('')}
function tick(){flows.forEach(function(f){if(!rm)f.p=(f.p+f.sp/60)%1;var pt=f.path.getPointAtLength((rm?0.5:f.p)*f.L);f.c.setAttribute('cx',pt.x);f.c.setAttribute('cy',pt.y)});requestAnimationFrame(tick)}
r.querySelector('[data-bm=mk]').onchange=function(){S.mk=this.value;msg.textContent=S.mk==='cnt'?'노드 가운데에 애플리케이션은 Active Transaction, DB는 Active Sessions 수를 보여 줍니다.':'노드 가운데에 대상 유형 심볼을 보여 줍니다.';draw()};
r.querySelector('[data-bm=em]').onchange=function(){S.em=this.value;msg.textContent=S.em==='sql'?'SQL 수행 수는 DB로 가는 선에만 있는 지표라, 다른 선은 ‘해당 없음’으로 비활성 처리합니다.':S.em==='ms'?'선마다 평균 응답 시간을 보여 줍니다.':'선마다 초당 호출 수를 보여 줍니다. 점의 개수와 속도도 호출량을 따릅니다.';draw()};
r.querySelector('[data-bm=q]').oninput=function(){S.q=this.value.trim().toLowerCase();msg.textContent=S.q?'‘'+S.q+'’에 해당하는 대상과 그 선만 강조하고 나머지는 흐리게 합니다.':'노드에 마우스를 올리거나 눌러 보세요.';draw()};
r.querySelector('[data-bm=perm]').onchange=function(){S.perm=this.checked;if(!S.perm){S.sel=null;detail()}msg.textContent=S.perm?'노드를 누르면 비즈니스 상세가 열립니다.':'상세 권한이 없으면 노드를 눌러도 ‘권한이 없습니다’만 뜹니다.';draw()};
draw();requestAnimationFrame(tick)})();

/* ===== [4] block-4 ===== */
;
(function(){var r=document.getElementById('e2');if(!r)return;
var S={env:'web',view:'path',cur:'a1',tab:0};
function N(){return [
 S.env==='web'?{id:'u',lane:0,kind:'브라우저 · RUM',src:'own',title:'/order/checkout',rows:[['Page Loading','1.49 s'],['Browser','Chrome'],['Device · OS','Desktop · Windows']],el:1.49,
   tabs:[['정보','<dl><dt>Page URL</dt><dd>/order/checkout</dd><dt>접속 시간</dt><dd>13:00:00</dd><dt>로딩 시간</dt><dd>1.49 s</dd><dt>브라우저 · 기기 · OS</dt><dd>Chrome · Desktop · Windows</dd></dl>']]}
 :{id:'u',lane:0,kind:'모바일 앱',src:'other',prod:'모바일 APM',title:'결제 요청',rows:[['Elapse','2.31 s'],['Start','13:00:00.120'],['OS','Android']],el:2.31,
   tabs:[['정보','<dl><dt>화면</dt><dd>결제 요청</dd><dt>시작 · 종료</dt><dd>13:00:00.120 · 13:00:02.430</dd><dt>Elapse</dt><dd>2.31 s</dd></dl><p class="e2-why">모바일 구간은 다른 제품이 수집합니다. 같은 거래 ID로 경로를 잇고, 상세는 그 제품 화면에서 봅니다.</p><button class="e2-link" data-p="모바일 APM">모바일 APM에서 보기 →</button>']]},
 {id:'w',lane:1,kind:'웹서버 · nginx',src:'own',title:'nginx-gw-01',rows:[['Elapse','0.04 s'],['Status','200']],el:.04,
   tabs:[['정보','<dl><dt>Base Target</dt><dd>/api/order</dd><dt>Status</dt><dd>200</dd></dl><p class="e2-why">웹서버 구간은 요청 헤더의 trace id로 앞뒤 구간을 잇습니다.</p>']]},
 {id:'a1',lane:2,kind:'WAS',src:'own',title:'/api/order',rows:[['Elapse','0.84 s'],['SQL','12회'],['Remote','2회']],el:.84,
   tabs:[['성능 정보','<dl><dt>Elapsed Time</dt><dd>0.842 s</dd><dt>SQL 수행</dt><dd>12회 · 0.041 s</dd><dt>Remote 호출</dt><dd>2회 · 0.77 s</dd></dl><p class="e2-why">Remote 시간이 대부분이라 다음 WAS 구간을 봐야 한다는 게 바로 보입니다.</p>'],['SQL 통계','<dl><dt>개별 SQL</dt><dd>SELECT … FROM orders · 8회</dd><dt>SQL 텍스트</dt><dd>누르면 전체 문장</dd></dl>']]},
 {id:'a2',lane:2,kind:'WAS',src:'other',prod:'APM',title:'/api/payment',rows:[['Elapse','0.71 s'],['SQL','3회']],el:.71,
   tabs:[['정보','<dl><dt>Elapsed Time</dt><dd>0.708 s</dd><dt>SQL 수행</dt><dd>3회</dd></dl><p class="e2-why">다른 제품이 수집한 WAS입니다. 카드에 제품 표시를 붙이고, 하위 항목은 우리 제품 기준으로 맞췄습니다.</p><button class="e2-link" data-p="APM">APM에서 보기 →</button>']]},
 {id:'d1',lane:3,kind:'DB · 연계됨',src:'own',title:'order-db',rows:[['Execute','8회'],['Elapse','0.035 s']],el:.035,
   tabs:[['성능 정보','<dl><dt>호출한 트랜잭션</dt><dd>/api/order 외 2</dd><dt>DB 수행</dt><dd>8회 · 0.035 s</dd></dl><p class="e2-why">여러 WAS가 같은 DB를 불러도 이 DB가 직접 수행한 SQL만 셉니다.</p>'],['SQL 통계','<dl><dt>SQL 서머리</dt><dd>이 DB에서 수행한 SQL만</dd></dl>'],['세션 수행 내역','<dl><dt>세션</dt><dd>Logon Time, Schema, Program</dd><dt>과거 이력</dt><dd>시간순 SQL 이력</dd></dl>']]},
 {id:'d2',lane:3,kind:'DB',src:'other',prod:'DB 모니터링',title:'pay-db',rows:[['Execute','3회'],['Elapse','0.62 s']],el:.62,
   tabs:[['정보','<dl><dt>DB Name</dt><dd>pay-db</dd><dt>DB 수행</dt><dd>3회 · 0.62 s</dd></dl><p class="e2-why">세션 정보는 수집한 제품에 있어, 정보 탭 안의 버튼으로 그 제품 상세로 넘어갑니다.</p><button class="e2-link" data-p="DB 모니터링">DB 모니터링에서 보기 →</button>']]}]}
var EDGE=[['u','w'],['w','a1'],['a1','a2'],['a1','d1'],['a2','d2']];
function draw(){var ns=N(),c=r.querySelector('.e2-cards');
 c.innerHTML=ns.map(function(n){var slow=n.el>=1?' slow':'';return '<button class="e2-c'+(n.src==='other'?' oth':'')+(S.cur===n.id?' on':'')+slow+(['u','w','a1'].indexOf(n.id)>-1?' ar':'')+'" data-id="'+n.id+'" style="grid-column:'+(n.lane+1)+';grid-row:'+({u:2,w:2,a1:2,a2:3,d1:2,d2:3}[n.id])+'"><span class="k">'+n.kind+(n.src==='other'?'<em>'+n.prod+'</em>':'<em class="own">exemONE</em>')+'</span><b>'+n.title+'</b>'+n.rows.map(function(x){return '<span class="r"><i>'+x[0]+'</i>'+x[1]+'</span>'}).join('')+'</button>'}).join('');
 var tb=r.querySelector('.e2-list tbody');tb.innerHTML=ns.map(function(n){return '<tr data-id="'+n.id+'" class="'+(S.cur===n.id?'on':'')+'"><td>'+n.kind+'</td><td>'+n.title+'</td><td>'+(n.src==='other'?n.prod:'exemONE')+'</td><td>'+n.el+' s</td></tr>'}).join('');
 r.querySelector('.e2-path').hidden=S.view!=='path';r.querySelector('.e2-list').hidden=S.view!=='list';
 body()}
function body(){var n=N().filter(function(x){return x.id===S.cur})[0],t=r.querySelector('.e2-tabs'),b=r.querySelector('.e2-body');
 r.querySelector('.e2-sel b').textContent=n?n.kind+' : '+n.title:'-';
 if(!n){t.innerHTML='';b.innerHTML='<p class="e2-hint">경로에서 카드를 눌러 보세요. 위쪽 경로는 그대로 두고 아래 정보만 바뀝니다.</p>';return}
 if(S.tab>=n.tabs.length)S.tab=0;
 t.innerHTML=n.tabs.map(function(x,i){return '<button class="'+(i===S.tab?'on':'')+'" data-t="'+i+'">'+x[0]+'</button>'}).join('');
 b.innerHTML=n.tabs[S.tab][1];b.classList.remove('ld');void b.offsetWidth;b.classList.add('ld')}
r.addEventListener('click',function(e){var c=e.target.closest('[data-id]'),sg=e.target.closest('.e2-seg button'),tt=e.target.closest('.e2-tabs button'),lk=e.target.closest('.e2-link');
 if(sg){var g=sg.parentNode.dataset.g;S[g]=sg.dataset.v;[].forEach.call(sg.parentNode.querySelectorAll('button'),function(x){x.classList.toggle('on',x===sg)});if(g==='env'&&S.cur==='u')S.tab=0;draw();return}
 if(c){S.cur=c.dataset.id;S.tab=0;draw();return}
 if(tt){S.tab=+tt.dataset.t;body();return}
 if(lk){var to=r.querySelector('.e2-toast');to.textContent=lk.dataset.p+' 화면으로 이동합니다. 같은 거래 ID로 바로 열립니다.';to.hidden=false;clearTimeout(r.__t);r.__t=setTimeout(function(){to.hidden=true},2200)}});
draw()})();

/* ===== [5] block-5 ===== */
;
(function(){var r=document.getElementById('rm');if(!r)return;
var A=[['shop-web','c',[140,12,30,2650,320,2050]],['admin-portal','w',[90,6,22,1900,210,2080]],['order-web','c',[60,4,18,1320,180,1530]],['cs-center','w',[40,3,12,980,140,1230]],['mobile-web','c',[35,2,10,690,110,950]],['docs-site','w',[20,1,6,420,60,690]]];
var S=[['캐싱 시간','캐시에서 리소스를 읽는 데 걸린 시간','#5bb5b0'],['DNS 탐색','도메인 이름을 IP 주소로 바꾸는 데 걸린 시간','#d59bd0'],['연결 시간','서버와 TCP 연결을 맺는 데 걸린 시간','#9a83d6'],['요청 대기 시간','요청을 보내고 첫 응답을 받기까지 기다린 시간','#6f93d8'],['다운로드 시간','서버에서 응답을 내려받는 데 걸린 시간','#7cc391'],['렌더링 시간','HTML, CSS, 스크립트를 해석해 화면에 그리는 시간','#e8bb5a']];
var EV=[['TTFB','서버로부터 첫 번째 바이트를 받은 시점. 서버 응답 속도와 네트워크 지연을 봅니다.'],['DOM Interactive','HTML을 해석해 DOM 트리를 만들고 스크립트가 실행될 준비가 된 시점'],['DOM Content Loaded','DOM 트리와 동기식 스크립트, CSS가 모두 로드된 시점'],['DOM Complete','이미지, CSS, 스크립트 등 모든 리소스가 로드된 시점'],['OnLoad Event','후속 스크립트까지 실행돼 페이지 로드가 끝난 시점']];
var cur=null,tip=r.querySelector('.rm-tip');
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function fmt(ms){return ms>=1000?(ms/1000).toFixed(2)+' s':ms+' ms'}
function on(){return [].map.call(r.querySelectorAll('.rm-grp input:checked'),function(i){return i.value})}
function list(){var g=on(),L=A.filter(function(a){return g.indexOf(a[1])>-1}).sort(function(a,b){return sum(b[2])-sum(a[2])});
 var o=r.querySelector('.rm-list');o.innerHTML=L.length?'':'<li class="rm-empty">선택한 그룹이 없습니다. 위에서 그룹을 골라 주세요.</li>';
 L.forEach(function(a,i){var t=sum(a[2]),li=document.createElement('li');li.className='rm-it'+(t>=4000?' slow':'')+(cur&&cur[0]===a[0]?' on':'');
  li.innerHTML='<button><em>'+(i+1)+'</em><span>'+a[0]+'</span><b>'+(t/1000).toFixed(1)+' s</b><i style="width:'+Math.round(t/60)+'%"></i></button>';
  li.onclick=function(){cur=a;list();det()};o.appendChild(li)});
 if(cur&&!L.some(function(a){return a===cur})){cur=null;det()}}
function det(){var c=r.querySelector('.rm-cards'),b=r.querySelector('.rm-bar'),w=r.querySelector('.rm-rows'),e=r.querySelector('.rm-ev');
 if(!cur){r.querySelector('.rm-app').textContent='-';c.innerHTML='';b.innerHTML='';e.innerHTML='';w.innerHTML='<p class="rm-hint">왼쪽 순위에서 애플리케이션을 누르면 페이지 로드를 구간별로 나눠 보여 줍니다.</p>';r.classList.remove('has');return}
 r.classList.add('has');var s=cur[2],t=sum(s);r.querySelector('.rm-app').textContent=cur[0];
 c.innerHTML=[['경과 시간',t],['백엔드 시간',s[3]],['프론트엔드 시간',s[5]]].map(function(k){return '<div><span>'+k[0]+'</span><b>'+fmt(k[1])+'</b></div>'}).join('');
 var x=0,bar='',rows='';s.forEach(function(v,i){var l=x/t*100,wd=Math.max(v/t*100,.6);bar+='<i data-k="'+i+'" style="left:'+l+'%;width:'+wd+'%;background:'+S[i][2]+'"></i>';
  rows+='<div class="rm-row" data-k="'+i+'"><span><i style="background:'+S[i][2]+'"></i>'+S[i][0]+'</span><div class="rm-tr"><i style="left:'+l+'%;width:'+wd+'%;background:'+S[i][2]+'"></i></div><b>'+fmt(v)+'</b></div>';x+=v});
 b.innerHTML=bar;var p=[s[0]+s[1]+s[2]+s[3],0,0,0,t];p[1]=p[0]+s[4]+Math.round(s[5]*.35);p[2]=p[0]+s[4]+Math.round(s[5]*.5);p[3]=p[0]+s[4]+Math.round(s[5]*.9);
 w.innerHTML=rows+'<div class="rm-lines">'+p.map(function(v,i){return '<u data-e="'+i+'" style="left:'+(v/t*100)+'%"></u>'}).join('')+'</div>';
 e.innerHTML=EV.map(function(v,i){return '<span data-e="'+i+'">'+v[0]+' <b>'+fmt(p[i])+'</b></span>'}).join('');
 w.classList.remove('ld');void w.offsetWidth;w.classList.add('ld')}
function show(ev,h){tip.innerHTML=h;tip.hidden=false;var R=r.getBoundingClientRect();var X=ev.clientX-R.left+12,Y=ev.clientY-R.top+14;if(X+230>R.width)X=R.width-236;tip.style.left=X+'px';tip.style.top=Y+'px'}
r.addEventListener('mousemove',function(ev){var k=ev.target.closest('[data-k]'),q=ev.target.closest('[data-e]');
 [].forEach.call(r.querySelectorAll('.rm-on'),function(n){n.classList.remove('rm-on')});
 if(q&&cur){var i=+q.dataset.e;[].forEach.call(r.querySelectorAll('[data-e="'+i+'"]'),function(n){n.classList.add('rm-on')});show(ev,'<b>'+EV[i][0]+'</b>'+EV[i][1]);return}
 if(k&&cur){var j=+k.dataset.k;[].forEach.call(r.querySelectorAll('[data-k="'+j+'"]'),function(n){n.classList.add('rm-on')});show(ev,'<b><i style="background:'+S[j][2]+'"></i>'+S[j][0]+' · '+fmt(cur[2][j])+'</b>'+S[j][1]);return}
 tip.hidden=true});
r.addEventListener('mouseleave',function(){tip.hidden=true});
[].forEach.call(r.querySelectorAll('.rm-grp input'),function(i){i.onchange=list});
cur=A[0];list();det()})();

/* ===== [6] block-6 ===== */
;
(function(){var r=document.getElementById('rs');if(!r)return;
var C={p:'성능 이벤트',u:'사용자 이벤트',e:'브라우저 오류'};
var E=[['13:00:00','p','페이지 로드','/main',1840,'페이지 로드 시간 1.84 s · TTFB 0.42 s'],['13:00:06','u','클릭','상품 검색 버튼','','클릭한 대상: button#search'],['13:00:07','p','AJAX 로드','/api/search',620,'GET /api/search · 200'],['13:00:15','u','연속 클릭','장바구니 담기','','1초 안에 4번 클릭한 이벤트'],['13:00:16','e','console error','/cart','','TypeError: Cannot read properties of undefined'],['13:00:21','p','라우터 변경','/cart','','SPA 화면 전환'],['13:00:24','p','AJAX 로드','/api/cart',3420,'GET /api/cart · 200 · 평소보다 느림'],['13:00:31','u','클릭','결제하기','','클릭한 대상: a.pay']];
var cat={p:1,u:1,e:1},view='t',sel=null;
function L(){return E.filter(function(e){return cat[e[1]]})}
function draw(){var o=r.querySelector('.rs-out'),l=L();
 if(!l.length){o.innerHTML='<p class="rm-hint">선택한 이벤트 종류가 없습니다.</p>';more();return}
 if(view==='t'){o.innerHTML='<table><thead><tr><th>발생 시간</th><th>분류</th><th>이벤트</th><th>페이지 · 대상</th><th>경과</th></tr></thead><tbody>'+l.map(function(e){var i=E.indexOf(e);return '<tr data-i="'+i+'" class="'+(sel===i?'on':'')+'"><td>'+e[0]+'</td><td><span class="rs-c '+e[1]+'">'+C[e[1]]+'</span></td><td>'+e[2]+'</td><td>'+e[3]+'</td><td>'+(e[4]?(e[4]/1000).toFixed(2)+' s':'-')+'</td></tr>'}).join('')+'</tbody></table>'}
 else{o.innerHTML='<ol class="rs-fl">'+l.map(function(e){var i=E.indexOf(e);return '<li data-i="'+i+'" class="'+e[1]+(sel===i?' on':'')+'"><time>'+e[0]+'</time><b>'+e[2]+'</b><span>'+e[3]+'</span></li>'}).join('')+'</ol>'}
 [].forEach.call(o.querySelectorAll('[data-i]'),function(n){n.onclick=function(){sel=+n.dataset.i;draw()}});more()}
function more(){var m=r.querySelector('.rs-more');if(sel===null||!cat[E[sel][1]]){m.innerHTML='<p class="rm-hint">이벤트를 누르면 상세가 나옵니다. 먼저 발생한 이벤트가 위에 옵니다.</p>';return}
 var e=E[sel];m.innerHTML='<p><span class="rs-c '+e[1]+'">'+C[e[1]]+'</span> <b>'+e[2]+'</b> · '+e[0]+'</p><p>'+e[5]+'</p>'}
[].forEach.call(r.querySelectorAll('.rs-cat button'),function(b){b.onclick=function(){cat[b.dataset.c]=!cat[b.dataset.c];b.classList.toggle('on',!!cat[b.dataset.c]);draw()}});
[].forEach.call(r.querySelectorAll('.rs-view button'),function(b){b.onclick=function(){view=b.dataset.v;[].forEach.call(r.querySelectorAll('.rs-view button'),function(x){x.classList.toggle('on',x===b)});draw()}});
draw()})();

/* ===== [7] block-7 ===== */
;
(function(){
  var bar=document.getElementById('bar'),links=document.getElementById('links'),menu=document.getElementById('menu');
  var navA=[].slice.call(document.querySelectorAll('#links a')),cs=[].slice.call(document.querySelectorAll('.case'));
  window.addEventListener('scroll',function(){bar.classList.toggle('scrolled',window.scrollY>8);},{passive:true});
  menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o?'true':'false');});
  navA.forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')})});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)navA.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});cs.forEach(function(c){io.observe(c)})}
  var lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg'),last=null;
  var LB0=lbimg.getAttribute('src');   /* 닫힌 상태에서는 투명 이미지라 깨진 이미지가 생기지 않습니다 */
  function close(){lb.hidden=true;lb.classList.remove('full');lbimg.setAttribute('src',LB0);document.body.style.overflow='';if(last)last.focus();}
  document.addEventListener('click',function(ev){var b=ev.target.closest('[data-zoom]');if(!b)return;last=b;lbimg.src=b.dataset.zoom;lbimg.alt=b.getAttribute('aria-label')||'';lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbx').focus();});
  lbimg.addEventListener('click',function(ev){ev.stopPropagation();lb.classList.toggle('full');});
  lb.addEventListener('click',function(ev){if(ev.target===lb)close();});
  document.getElementById('lbx').addEventListener('click',close);
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!lb.hidden)close();});
})();

/* ===== [8] block-8 ===== */
;
/* CMP 멀티클라우드 재현 · PDF 캡처와 정책서 기준, 값은 예시 */
(function(){
var MENU=['Inventory','Monitoring','Cloud Log','Alert','Incident','Cost Explorer','Integration','Cloud Platform','Governance','System Activity'];
function shell(on,crumb,inner){return '<div class="cs"><aside class="cs-side"><div class="cs-brand"><span>CMP</span>Cloud Console</div>'+
  MENU.map(function(m){return '<a class="'+(m===on?'on':'')+'">'+m+'</a>'}).join('')+'</aside><main class="cs-main"><div class="cs-crumb">Admin Console / '+crumb+'</div>'+inner+'</main></div>'}
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 1 클라우드 플랫폼 개요 ---------- */
var PF={
 vsphere:{n:'vSphere',p:'vCenter vc-prod-01',region:null,sum:'데이터센터 2 · 클러스터 3 · 자원 250개',
  st:{위험:6,'확인 필요':32,정상:196,'측정 불가':16},
  groups:[['컴퓨트',[['가상 머신',[4,22,146,8]]]],['네트워크',[['분산 포트 그룹',[0,3,29,6]],['분산 스위치',[0,1,2,0]]]],['스토리지',[['데이터스토어',[1,2,7,1]],['데이터스토어 클러스터',[0,1,1,1]]]],['관리',[['ESXi 호스트',[1,2,9,0]],['클러스터',[0,1,2,0]]]]],
  top:[['esx-prod-04','CPU',91.0],['dsc-prod','사용률',91.0],['cl-prod','CPU',61.2]],note:'리전이 없어 공급자에서 바로 개요로 들어갑니다. 상태는 vCenter 헬스 상태(빨강, 노랑, 초록, 회색)를 옮겼습니다.'},
 aws:{n:'AWS',p:'계정 prod-account',region:['ap-northeast-2','us-east-1'],sum:'EC2 64 · EBS 128 · ELB 9',
  st:{위험:3,'확인 필요':11,정상:181,'측정 불가':6},
  groups:[['컴퓨트',[['EC2 인스턴스',[2,6,54,2]]]],['스토리지',[['EBS 볼륨',[1,4,120,3]]]],['네트워크',[['로드밸런서',[0,1,7,1]]]]],
  top:[['api-prod-02','CPU',88.4],['vol-data-01','IOPS',81.5],['batch-07','CPU',73.0]],note:'계정 다음에 리전을 고르고 개요로 들어갑니다. 개요에는 위험한 자원, 알람, 비용이 함께 보입니다.'},
 k8s:{n:'Kubernetes',p:'클러스터 k8s-prod',region:null,sum:'노드 12 · 네임스페이스 18 · 파드 342',
  st:{위험:2,'확인 필요':7,정상:330,'측정 불가':3},
  groups:[['노드',[['노드',[1,1,10,0]]]],['워크로드',[['파드',[1,5,318,3]],['Deployment',[0,1,11,0]]]]],
  top:[['node-pool-b-03','메모리',92.3],['node-pool-a-01','CPU',76.8],['ingress-nginx','재시작',12]],note:'리전이 없어 클러스터에서 바로 개요로 들어갑니다. 개요에는 노드와 파드 상태가 보입니다.'}};
var STC={위험:'#d24b4b','확인 필요':'#e0a23b',정상:'#3f9d63','측정 불가':'#a9adb5'};
function Overview(root,S){
  if(!S.pf)S.pf='vsphere';var d=PF[S.pf];if(d.region&&!S.rg)S.rg=null;
  var steps=['<b>'+d.n+'</b> 공급자 · '+d.p,d.region?(S.rg?'리전 · '+S.rg:'<em class="cm-need">리전을 고르세요</em>'):'<s>리전 없음</s>','개요'];
  var head='<div class="cm-pfs">'+Object.keys(PF).map(function(k){return '<button data-pf="'+k+'" class="'+(k===S.pf?'on':'')+'">'+PF[k].n+'</button>'}).join('')+'</div>'+
    '<div class="cm-path">'+steps.map(function(s,i){return '<span>'+(i+1)+' '+s+'</span>'}).join('<i>›</i>')+'</div>';
  if(d.region&&!S.rg){return shell('Cloud Platform','Cloud Platform / '+d.n,head+'<div class="cs-card cm-rg"><h5>리전 선택</h5>'+d.region.map(function(r){return '<button class="cs-btn" data-rg="'+r+'">'+r+'</button>'}).join(' ')+'<p class="cm-hint">'+d.note+'</p></div>')}
  var tot=0;for(var k in d.st)tot+=d.st[k];
  var flt=S.flt||null;
  var cards='<div class="cm-stats"><button class="cm-st'+(!flt?' on':'')+'" data-f=""><span>전체</span><b>'+tot+'</b></button>'+Object.keys(d.st).map(function(k){return '<button class="cm-st'+(flt===k?' on':'')+'" data-f="'+k+'" style="--sc:'+STC[k]+'"><span>'+k+'</span><b>'+d.st[k]+'</b><small>전체의 '+(d.st[k]/tot*100).toFixed(1)+'%</small></button>'}).join('')+'</div>';
  var keys=['위험','확인 필요','정상','측정 불가'];
  var grp='<div class="cm-groups">'+d.groups.map(function(g){var sum=g[1].reduce(function(a,t){return a+t[1].reduce(function(x,y){return x+y},0)},0);
    return '<div class="cs-card"><h5>'+g[0]+' <small>'+sum+'</small></h5>'+g[1].map(function(t){var arr=t[1];return '<div class="cm-row"><span>'+t[0]+'</span><span class="cm-dots">'+arr.map(function(v,i){var dim=flt&&keys[i]!==flt;return v?'<i style="background:'+STC[keys[i]]+(dim?';opacity:.15':'')+'"></i>'+(dim?'':'<em>'+v+'</em>'):''}).join('')+'</span></div>'}).join('')+'</div>'}).join('')+'</div>';
  var top='<div class="cs-card"><h5>주요 사용률 <small>위험한 자원부터</small></h5>'+d.top.map(function(t){var pct=Math.min(100,t[2]);return '<div class="cm-top"><span>'+t[0]+'</span><span>'+t[1]+'</span><span class="cm-bar"><i style="width:'+pct+'%;background:'+(pct>=85?'#d24b4b':pct>=70?'#e0a23b':'#3f9d63')+'"></i></span><b>'+t[2]+(t[1]==='재시작'?'회':'%')+'</b></div>'}).join('')+'</div>';
  return shell('Cloud Platform','Cloud Platform / '+d.n+' / 개요',head+'<div class="cs-card cm-ovh"><b>개요</b><span>'+d.p+(S.rg?' · '+S.rg:'')+' · '+d.sum+'</span></div>'+cards+grp+top+'<p class="cm-hint">'+d.note+'</p>')}
function bindOverview(root,S,re){
  root.querySelectorAll('[data-pf]').forEach(function(b){b.onclick=function(){S.pf=b.dataset.pf;S.rg=null;S.flt=null;re()}});
  root.querySelectorAll('[data-rg]').forEach(function(b){b.onclick=function(){S.rg=b.dataset.rg;re()}});
  root.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){S.flt=b.dataset.f||null;re()}})}

/* ---------- 2 쿠버네티스 자원 인벤토리 ---------- */
var LB={'workspace=billing':{cl:[['클러스터 A','Kubernetes',['billing-api','billing-batch']],['클러스터 B','OpenShift',['billing-api']]]},
        'workspace=order':{cl:[['클러스터 A','Kubernetes',['order-api','order-worker']]]},
        '미분류':{cl:[['클러스터 B','OpenShift',['default','tmp-test']]]}};
var NSR={'billing-api':[['워크로드','Deployment','billing-api','정상'],['워크로드','ReplicaSet','billing-api-7f9c','정상'],['워크로드','Pod','billing-api-7f9c × 3','정상'],['서비스 · 네트워크','Service','billing-api-svc','정상'],['스토리지','PVC','billing-data','정상'],['보안 · 권한','ConfigMap','billing-config','정상']],
 'billing-batch':[['워크로드','CronJob','billing-settle','정상'],['워크로드','Pod','billing-settle-2911','확인 필요'],['스토리지','PVC','batch-tmp','정상'],['보안 · 권한','ConfigMap','batch-env','정상']],
 'order-api':[['워크로드','Deployment','order-api','정상'],['워크로드','Pod','order-api-5d2a × 4','정상'],['서비스 · 네트워크','Service','order-api','정상']],
 'order-worker':[['워크로드','StatefulSet','order-worker','위험'],['워크로드','Pod','order-worker-0','위험'],['스토리지','PVC','order-queue','정상']],
 'default':[['워크로드','Pod','debug-shell','측정 불가']],'tmp-test':[['워크로드','Deployment','tmp-nginx','정상']]};
function stDot(s){return '<i class="sd" style="background:'+(STC[s]||'#aaa')+'"></i>'+s}
function Inventory(root,S){
  if(!S.lb)S.lb='workspace=billing';var L=LB[S.lb];if(S.ns===undefined)S.ns='0:'+L.cl[0][2][0];
  var lbs='<div class="cm-lbs">'+Object.keys(LB).map(function(k){return '<button data-lb="'+k+'" class="'+(k===S.lb?'on':'')+'">'+(k==='미분류'?'미분류 <small>라벨 없음</small>':k)+'</button>'}).join('')+'</div>';
  var map='<div class="cm-map"><div class="cm-node lbl">업무 라벨 <b>'+S.lb+'</b></div><div class="cm-cls">'+L.cl.map(function(c,ci){return '<div class="cm-cl"><p>'+c[0]+' <span>'+c[1]+'</span></p>'+c[2].map(function(n){var key=ci+':'+n;return '<button class="cm-ns'+(S.ns===key?' on':'')+'" data-ns="'+key+'">'+n+'<small>'+(NSR[n]||[]).length+'</small></button>'}).join('')+'</div>'}).join('')+'</div>'+
    (L.cl.length>1&&L.cl[0][2].some(function(n){return L.cl[1][2].indexOf(n)>=0})?'<p class="cm-dup">같은 이름이 두 클러스터에 있어도 합치지 않고 따로 그립니다</p>':'')+'</div>';
  var panel='<aside class="cm-pn">';
  if(S.ns){var nm=S.ns.split(':')[1],cl=L.cl[+S.ns.split(':')[0]],rows=NSR[nm]||[],tab=S.tab||'rel';
    panel+='<div class="cm-pnh"><b>'+nm+'</b><span>'+cl[0]+' · '+cl[1]+'</span><button data-close="1">×</button></div><div class="cm-pnt">'+[['info','기본 정보'],['detail','상세'],['rel','연결 자원']].map(function(t){return '<a data-tab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</a>'}).join('')+'</div><div class="cm-pnb">';
    if(tab==='rel'){var g=null;rows.forEach(function(r,i){if(r[0]!==g){g=r[0];panel+='<p class="cm-g">'+g+'</p>'}panel+='<div class="cm-ri'+(S.hl===i?' on':'')+'" data-ri="'+i+'"><b>'+r[1]+'</b><span>'+r[2]+'</span><em>'+stDot(r[3])+'</em></div>'})}
    else if(tab==='info')panel+='<dl class="cs-dl"><dt>네임스페이스</dt><dd>'+nm+'</dd><dt>클러스터</dt><dd>'+cl[0]+'</dd><dt>플랫폼</dt><dd>'+cl[1]+'</dd><dt>업무 라벨</dt><dd>'+S.lb+'</dd></dl>';
    else panel+='<p class="cm-hint">라벨, 어노테이션, 리소스 쿼터</p>';
    panel+='</div>'}else panel+='<p class="cm-empty">네임스페이스를 누르면<br>관계도는 그대로 두고<br>연결 자원이 여기 열립니다</p>';
  panel+='</aside>';
  var all=[];L.cl.forEach(function(c){c[2].forEach(function(n){(NSR[n]||[]).forEach(function(r,i){all.push([c[0],n,r,i])})})});
  var list='<div class="cs-card"><h5>자원 목록 <small>'+all.length+'개 · 관계도에서 자원을 누르면 같은 행에 초점</small></h5><table class="cs-tbl cm-t"><thead><tr><th>자원 유형</th><th>자원명</th><th>네임스페이스</th><th>클러스터</th><th>상태</th></tr></thead><tbody>'+
    all.map(function(a){var on=S.ns===(L.cl.map(function(c){return c[0]}).indexOf(a[0])+':'+a[1])&&S.hl===a[3];return '<tr class="'+(on?'cm-on':'')+'"><td>'+a[2][1]+'</td><td>'+a[2][2]+'</td><td>'+a[1]+'</td><td>'+a[0]+'</td><td>'+stDot(a[2][3])+'</td></tr>'}).join('')+'</tbody></table></div>';
  return shell('Inventory','Inventory / 쿠버네티스',lbs+'<div class="cm-inv">'+map+panel+'</div>'+list)}
function bindInventory(root,S,re){
  root.querySelectorAll('[data-lb]').forEach(function(b){b.onclick=function(){S.lb=b.dataset.lb;S.ns='0:'+LB[S.lb].cl[0][2][0];S.tab='rel';S.hl=null;re()}});
  root.querySelectorAll('[data-ns]').forEach(function(b){b.onclick=function(){S.ns=b.dataset.ns;S.tab='rel';S.hl=null;re()}});
  root.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){S.tab=b.dataset.tab;re()}});
  root.querySelectorAll('[data-ri]').forEach(function(b){b.onclick=function(){S.hl=+b.dataset.ri;re();var t=root.querySelector('tr.cm-on');if(t)t.scrollIntoView({block:'nearest',behavior:'smooth'})}});
  var c=root.querySelector('[data-close]');if(c)c.onclick=function(){S.ns=null;re()}}

/* ---------- 3 쿠버네티스 과금 ---------- */
function Billing(root,S){
  if(!S.bp)S.bp={cpu:25,mem:4};if(!S.cls)S.cls=[{n:'k8s-prod',cpu:30,mem:5,st:'적용 중'},{n:'k8s-dev',cpu:null,mem:null,st:'기본 단가'},{n:'ocp-batch',cpu:22,mem:4,st:'적용 중'}];
  if(!S.hist)S.hist=[{at:'2026-09-01 10:12',who:'송지혜',w:'k8s-prod CPU 단가',from:'28원',to:'30원',st:'적용됨'}];if(!S.bt)S.bt='policy';
  var tabs='<div class="cs-subtabs"><button data-bt="policy" class="'+(S.bt==='policy'?'on':'')+'">과금 정책 · Kubernetes</button><button data-bt="usage" class="'+(S.bt==='usage'?'on':'')+'">클러스터 과금 현황</button></div>';
  var warn='<div class="cm-warn">이 비용은 참고용이며 VM 청구와 별개입니다. 두 금액을 더하지 마세요.</div>';
  if(S.bt==='policy'){
    var ref=S.ref||{cost:900000,share:60,core:16,mem:64},h=730,rc=ref.cost*ref.share/100/(ref.core*h),rm=ref.cost*(100-ref.share)/100/(ref.mem*h);
    var html=warn+'<div class="cs-card"><h5>기본 단가 <small>단가를 정하지 않은 클러스터에 씁니다 · 비울 수 없음</small></h5><div class="cm-bp"><label>CPU 1코어 · 1시간<span><input data-bp="cpu" value="'+S.bp.cpu+'">원</span></label><label>메모리 1GiB · 1시간<span><input data-bp="mem" value="'+S.bp.mem+'">원</span></label><button class="cs-pri" data-savebp="1">저장</button></div>'+(S.bperr?'<p class="cm-err">'+S.bperr+'</p>':'')+'</div>'+
      '<div class="cs-card"><h5>클러스터별 단가 <small>바꾼 단가는 다음 달 1일 0시부터 적용</small></h5><table class="cs-tbl cm-t"><thead><tr><th>클러스터</th><th>CPU 코어 · 시간</th><th>메모리 GiB · 시간</th><th>적용 상태</th><th></th></tr></thead><tbody>'+
      S.cls.map(function(c,i){var ed=S.ed===i;return '<tr><td>'+c.n+'</td><td>'+(ed?'<input class="cm-in" data-ec="cpu" value="'+(c.cpu==null?'':c.cpu)+'">':(c.cpu==null?'<span class="cm-mute">기본 '+S.bp.cpu+'원</span>':c.cpu+'원'))+'</td><td>'+(ed?'<input class="cm-in" data-ec="mem" value="'+(c.mem==null?'':c.mem)+'">':(c.mem==null?'<span class="cm-mute">기본 '+S.bp.mem+'원</span>':c.mem+'원'))+'</td><td><span class="cm-badge '+(c.st==='대기중'?'cwt':c.st==='기본 단가'?'cgy':'cok')+'">'+c.st+(c.st==='대기중'?' · 12월 1일 0시':'')+'</span></td><td>'+(ed?'<button class="cs-pri" data-sv="'+i+'">저장</button>':'<button class="cs-btn" data-ed="'+i+'">수정</button>')+'</td></tr>'}).join('')+'</tbody></table></div>'+
      '<div class="cs-card"><h5>참고단가 계산 <small>보여 주기만 하고 과금에는 쓰지 않습니다</small></h5><div class="cm-bp"><label>노드 1대 월 원가<span><input data-rf="cost" value="'+ref.cost+'">원</span></label><label>CPU 몫<span><input data-rf="share" value="'+ref.share+'">%</span></label><label>코어<span><input data-rf="core" value="'+ref.core+'"></span></label><label>메모리<span><input data-rf="mem" value="'+ref.mem+'">GiB</span></label></div><p class="cm-calc">CPU 1코어 · 1시간 <b>'+rc.toFixed(1)+'원</b> · 메모리 1GiB · 1시간 <b>'+rm.toFixed(1)+'원</b> <small>월 730시간 기준</small></p></div>'+
      '<div class="cs-card"><h5>변경 이력</h5><table class="cs-tbl cm-t"><thead><tr><th>언제</th><th>누가</th><th>무엇을</th><th>이전 → 이후</th><th>적용 상태</th></tr></thead><tbody>'+S.hist.slice().reverse().map(function(x){return '<tr><td>'+x.at+'</td><td>'+x.who+'</td><td>'+x.w+'</td><td>'+x.from+' → '+x.to+'</td><td>'+x.st+'</td></tr>'}).join('')+'</tbody></table></div>';
    return shell('Cost Explorer','Cost Explorer / 과금 정책',tabs+html)}
  var rows=[['11-01',96.4,380.2,24],['11-02',101.8,392.6,24],['11-03',58.3,214.9,14],['11-04',99.1,388.0,24]],c=S.cls[0],cu=c.st==='대기중'?S.prev||30:c.cpu||S.bp.cpu,mu=c.mem||S.bp.mem,tot=0;
  var body=rows.map(function(x,i){var raw=x[1]*cu+x[2]*mu,fl=Math.floor(raw/10)*10;tot+=fl;var op=S.op===i;
    return '<tr><td>'+x[0]+(x[3]<24?' <span class="cm-badge cwt">부분 관측 '+x[3]+'시간</span>':'')+(i>=1?' <span class="cm-badge cgy">재계산 대상</span>':'')+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td><td class="r">'+won(fl)+'</td><td><button class="cs-btn" data-op="'+i+'">'+(op?'접기':'계산 보기')+'</button></td></tr>'+
      (op?'<tr><td colspan="5"><div class="cm-cx"><span>CPU '+x[1]+'코어 · 시간 × '+cu+'원 = '+won(x[1]*cu)+'</span><span>메모리 '+x[2]+'GiB · 시간 × '+mu+'원 = '+won(x[2]*mu)+'</span><span>합계 '+raw.toFixed(1)+'원 → 10원 미만 버림 <b>'+won(fl)+'</b></span>'+(x[3]<24?'<span class="cm-pw">수집이 누락돼 관측된 '+x[3]+'시간만 계산했습니다.</span>':'')+'</div></td></tr>':'')}).join('');
  return shell('Cost Explorer','Cost Explorer / Kubernetes 과금',tabs+warn+'<div class="cs-card cm-ovh"><b>'+c.n+'</b><span>측정 기준 · 파드가 5분마다 실제로 쓴 CPU와 메모리(request 아님) · 최근 3일은 늦게 들어온 데이터로 다시 계산</span></div>'+
    '<div class="cs-card"><h5>일별 비용 <small>합계는 파드별 하루 기록 하나에서 집계</small></h5><table class="cs-tbl cm-t"><thead><tr><th>날짜</th><th>CPU 코어 · 시간</th><th>메모리 GiB · 시간</th><th class="r">금액</th><th></th></tr></thead><tbody>'+body+'</tbody><tfoot><tr><td colspan="3"><b>합계</b></td><td class="r"><b>'+won(tot)+'</b></td><td></td></tr></tfoot></table></div>')}
function bindBilling(root,S,re){
  root.querySelectorAll('[data-bt]').forEach(function(b){b.onclick=function(){S.bt=b.dataset.bt;re()}});
  var sb=root.querySelector('[data-savebp]');if(sb)sb.onclick=function(){var c=root.querySelector('[data-bp=cpu]').value.trim(),m=root.querySelector('[data-bp=mem]').value.trim();
    if(!c||!m||isNaN(+c)||isNaN(+m)){S.bperr='기본 단가는 비울 수 없습니다. 비우면 단가가 없는 클러스터가 0원으로 청구됩니다.';re();return}
    S.bperr=null;if(+c!==S.bp.cpu)S.hist.push({at:'2026-11-24 10:20',who:'송지혜',w:'기본 CPU 단가',from:S.bp.cpu+'원',to:c+'원',st:'대기중'});S.bp={cpu:+c,mem:+m};re()};
  root.querySelectorAll('[data-ed]').forEach(function(b){b.onclick=function(){S.ed=+b.dataset.ed;re()}});
  root.querySelectorAll('[data-sv]').forEach(function(b){b.onclick=function(){var i=+b.dataset.sv,c=S.cls[i],nc=root.querySelector('[data-ec=cpu]').value.trim(),nm=root.querySelector('[data-ec=mem]').value.trim();
    var oc=c.cpu==null?'기본':c.cpu+'원';if(i===0)S.prev=c.cpu;c.cpu=nc===''?null:+nc;c.mem=nm===''?null:+nm;c.st=c.cpu==null?'기본 단가':'대기중';
    S.hist.push({at:'2026-11-24 10:21',who:'송지혜',w:c.n+' CPU 단가',from:oc,to:c.cpu==null?'기본':c.cpu+'원',st:c.st==='대기중'?'대기중 · 12월 1일 0시':'즉시'});S.ed=null;re()}});
  root.querySelectorAll('[data-rf]').forEach(function(inp){inp.onchange=function(){S.ref=S.ref||{cost:900000,share:60,core:16,mem:64};S.ref[inp.dataset.rf]=+inp.value||0;re()}});
  root.querySelectorAll('[data-op]').forEach(function(b){b.onclick=function(){var i=+b.dataset.op;S.op=S.op===i?null:i;re()}})}

/* ---------- 4 자사 제품 계정 연동 ---------- */
var FLOW={
 linked:{t:'이미 연결됨',d:'두 제품 계정이 연결된 사용자',s:[['어느 제품 계정으로든 로그인','login'],['추가 절차 없이 이용','done']]},
 both:{t:'두 제품에 계정, 연결 전',d:'CMP와 자사 다른 제품에 따로 가입한 사용자',s:[['상대 제품 계정으로 로그인','login'],['이 제품 계정을 이메일로 찾음','find'],['계정 주인 이메일로 본인 인증','mail'],['연결 뒤 이용','done']]},
 one:{t:'한 제품에만 계정',d:'회사의 다른 제품에만 가입한 사용자가 CMP에 가입 시도',s:[['다른 제품에서 가입 시도','signup'],['ID 중복 확인에서 걸림','dup'],['기존 계정으로 로그인 안내','login'],['이메일 본인 인증 뒤 이용','mail']]},
 none:{t:'두 제품 모두 계정 없음',d:'처음 오는 사용자',s:[['한 제품에서 가입','signup'],['상대 제품 계정도 만든다고 안내','notice'],['가입 완료','done'],['접근 신청과 조직 할당 신청','req']]}};
function screen(k,f){var m={login:'<div class="cm-lg"><p class="cm-lt">로그인</p><input value="ok.user" readonly><input type="password" value="password" readonly><button class="cs-pri">로그인</button><small>CMP 또는 회사 다른 제품 계정</small></div>',
  find:'<div class="cm-lg"><p class="cm-lt">계정 연결</p><p>입력한 이메일 <b>user@example.com</b>로 CMP 계정을 찾았습니다.</p><button class="cs-pri">이 계정과 연결</button></div>',
  mail:'<div class="cm-lg"><p class="cm-lt">본인 인증</p><p>계정 주인 이메일로 인증 번호를 보냈습니다.</p><input value="482 913" readonly><button class="cs-pri">확인</button></div>',
  signup:'<div class="cm-lg"><p class="cm-lt">회원가입</p><input value="ok.user" readonly><button class="cs-btn">ID 중복 확인</button></div>',
  dup:'<div class="cm-lg"><p class="cm-lt">회원가입</p><input class="bad" value="ok.user" readonly><p class="cm-err">이미 회사 다른 제품에 있는 ID입니다. 기존 계정으로 로그인해 주세요.</p></div>',
  notice:'<div class="cm-lg"><p class="cm-lt">회원가입</p><p>가입하면 회사 다른 제품 계정도 함께 만들어집니다. ID, 비밀번호, 이메일, 이름만 같이 씁니다.</p><button class="cs-pri">동의하고 가입</button></div>',
  req:'<div class="cm-lg"><p class="cm-lt">시작하기</p><p>쓸 조직이 아직 없습니다.</p><button class="cs-btn">접근 신청</button> <button class="cs-btn">조직 할당 신청</button></div>',
  done:'<div class="cm-lg"><p class="cm-lt">✓ 로그인됨</p><p>두 제품을 오갈 때 다시 로그인하지 않습니다. 10분 동안 아무것도 안 하면 둘 다 로그아웃됩니다.</p></div>'};return m[k]}
function Link(root,S){
  if(!S.fk)S.fk='linked';if(S.st==null)S.st=0;var f=FLOW[S.fk],s=f.s[S.st];
  return '<div class="cm-link"><aside class="cm-lsel"><p class="cm-g">어떤 사용자인가요</p>'+Object.keys(FLOW).map(function(k){return '<button data-fk="'+k+'" class="'+(k===S.fk?'on':'')+'"><b>'+FLOW[k].t+'</b><span>'+FLOW[k].d+'</span></button>'}).join('')+
    '<p class="cm-g">공통 규칙</p><ul class="cm-rules"><li><b>연결</b>처음 한 번만 본인 확인</li><li><b>동기화</b>ID, 비밀번호, 이메일, 이름만 · 조직, 상태, 권한은 제품마다</li><li><b>세션</b>한쪽에서 인증하면 다른 쪽도 유지 · 10분 무활동이면 둘 다 로그아웃</li><li><b>수정과 삭제</b>계정을 만든 제품에서만 · CMP는 조직 정보만</li></ul></aside>'+
    '<div class="cm-lflow"><ol class="cm-steps">'+f.s.map(function(x,i){return '<li class="'+(i<S.st?'pass':i===S.st?'cur':'')+'" data-go="'+i+'"><i>'+(i<S.st?'✓':i+1)+'</i>'+x[0]+'</li>'}).join('')+'</ol>'+
    '<div class="cm-screen">'+screen(s[1],S.fk)+'</div><div class="cm-nav"><button class="cs-btn" data-pv="1"'+(S.st?'':' disabled')+'>이전</button><span>'+(S.st+1)+' / '+f.s.length+'</span><button class="cs-pri" data-nx="1"'+(S.st<f.s.length-1?'':' disabled')+'>다음</button></div></div></div>'}
function bindLink(root,S,re){
  root.querySelectorAll('[data-fk]').forEach(function(b){b.onclick=function(){S.fk=b.dataset.fk;S.st=0;re()}});
  root.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){S.st=+b.dataset.go;re()}});
  var p=root.querySelector('[data-pv]');if(p)p.onclick=function(){S.st=Math.max(0,S.st-1);re()};
  var n=root.querySelector('[data-nx]');if(n)n.onclick=function(){S.st=Math.min(FLOW[S.fk].s.length-1,S.st+1);re()}}

function Cmp(root,view){var S={v:view||'overview',overview:{},inv:{},bill:{},link:{}};
  function re(){var v=S.v,st=S[v];root.innerHTML=v==='overview'?Overview(root,st):v==='inv'?Inventory(root,st):v==='bill'?Billing(root,st):Link(root,st);
    if(v==='overview')bindOverview(root,st,re);else if(v==='inv')bindInventory(root,st,re);else if(v==='bill')bindBilling(root,st,re);else bindLink(root,st,re)}
  re();return {go:function(v){S.v=v;re()}}}
window.CmpApp=Cmp;
})();

/* ===== [9] block-9 ===== */
;
/* AI 테스트 자동화 재현 · 문서 기준, 문구는 예시 */
(function(){
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* 자동 점검: 문서의 R · W 규칙 일부 */
var RULES=[
 {id:'R01',t:'용어: 담당자 → 서비스 담당자',f:function(s){return /담당자/.test(s.replace(/(서비스|기본|워크스페이스) 담당자/g,''))}},
 {id:'R06',t:'용어: 게시 → 접수 시작',f:function(s){return /게시/.test(s)}},
 {id:'R13',t:'용어: 취소됨 → 취소',f:function(s){return /취소됨/.test(s)}},
 {id:'W1',t:'표기: ‘해주세요’ 붙여 씀',f:function(s){return /해주세요/.test(s)}},
 {id:'W2',t:'표기: ‘하였습니다 · 되었습니다’ 혼용',f:function(s){return /(하였|되었)습니다/.test(s)}},
 {id:'W7',t:'표기: 마침표 없음',f:function(s,ty){return /(안내|토스트|빈 상태|확인 창|오류)/.test(ty)&&!/[.?]$/.test(s)},pol:'정책 없음 · 결정 필요'}];
function check(s,ty){return RULES.filter(function(r){return r.f(s,ty)})}
var ROWS=[
 ['한 메뉴','업무 서비스','목록','버튼','담당자 지정'],
 ['한 메뉴','업무 서비스','생성','입력 안내','서비스명을 입력해주세요'],
 ['한 메뉴','업무 서비스','상세','완료 토스트','담당자를 배정하였습니다.'],
 ['Governance','승인 정책','상세','확인 창','승인 정책 연결을 해제하시겠습니까?'],
 ['한 메뉴','업무 서비스','상세','빈 상태','지정된 담당자가 없습니다.'],
 ['Service Desk','내 신청','목록','상태 값','취소됨'],
 ['한 메뉴','자원 서비스','상세','안내 문구','게시하면 선택한 콘솔에만 노출됩니다.'],
 ['My Task','할 일','목록','오류 · 막힘 안내','목록을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.']];
var CLS=['용어','문장','표기','표현 통일','오류','기타'];
function Sheet(root,S){
  if(!S.j)S.j={};if(S.sel==null)S.sel=1;
  var done=Object.keys(S.j).length,pct=Math.round(done/ROWS.length*100);
  var body=ROWS.map(function(r,i){var c=check(r[4],r[3]),j=S.j[i]||{};
    return '<tr class="'+(S.sel===i?'qa-on ':'')+(c.length?'qa-hit':'')+'" data-qr="'+i+'"><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td class="qa-tx">'+esc(r[4])+'</td><td class="qa-ck">'+(c.length?c.map(function(x){return '<i>'+x.t+'</i>'}).join(''):'<span>—</span>')+'</td><td>'+(j.v?'<b class="qa-v '+({정상:'ok',수정:'fx',보류:'hd'})[j.v]+'">'+j.v+'</b>':'<span class="qa-mute">미검토</span>')+'</td></tr>'}).join('');
  var r=ROWS[S.sel],c=check(r[4],r[3]),j=S.j[S.sel]||{};
  var pane='<div class="qa-pane"><p class="qa-g">선택한 줄 · U'+String(S.sel+1).padStart(4,'0')+'</p><p class="qa-big">'+esc(r[4])+'</p><p class="qa-where">'+r[0]+' › '+r[1]+' › '+r[2]+' · '+r[3]+'</p>'+
    '<p class="qa-g">자동 점검</p>'+(c.length?c.map(function(x){return '<div class="qa-rule"><b>'+x.id+'</b>'+x.t+(x.pol?'<em>'+x.pol+'</em>':'')+'</div>'}).join(''):'<p class="qa-mute">걸린 점검 없음. 그래도 읽어 보고 판단합니다.</p>')+
    '<p class="qa-g">판단</p><div class="qa-seg">'+['정상','수정','보류'].map(function(v){return '<button data-qv="'+v+'" class="'+(j.v===v?'on':'')+'">'+v+'</button>'}).join('')+'</div>';
  if(j.v==='수정'){var sc=check(j.p||'',r[3]);
    pane+='<p class="qa-g">분류</p><div class="qa-seg sm">'+CLS.map(function(x){return '<button data-qc="'+x+'" class="'+(j.c===x?'on':'')+'">'+x+'</button>'}).join('')+'</div>'+
      '<p class="qa-g">제안 문구</p><input class="qa-in" data-qp="1" value="'+esc(j.p==null?r[4]:j.p)+'">'+
      '<p class="qa-chk '+(j.p&&!sc.length?'ok':'')+'">제안 점검 · '+(j.p==null?'문구를 고쳐 보세요':sc.length?'남음: '+sc.map(function(x){return x.t.split(': ')[1]}).join(' · '):'통과')+'</p>'}
  if(j.v==='보류')pane+='<p class="qa-hold">기준이 없거나 정책이 미확정이라 정할 수 없는 줄입니다. 결정표로 넘깁니다.</p>';
  if(j.v==='정상'&&c.length)pane+='<p class="qa-hold">점검에 걸렸어도 예외에 해당하면 정상입니다.</p>';
  pane+='</div>';
  var hold=Object.keys(S.j).filter(function(k){return S.j[k].v==='보류'}).length,fix=Object.keys(S.j).filter(function(k){return S.j[k].v==='수정'}).length;
  return '<div class="qa-x"><div class="qa-bar"><span class="qa-file">yymmdd 화면문구.xlsx</span><span class="qa-sheet on">화면별 전체</span><span class="qa-sheet">비슷한 문구</span><span class="qa-sheet">표현 유형</span><span class="qa-prog"><i style="width:'+pct+'%"></i></span><b>진행률 '+pct+'%</b><span class="qa-mute">수정 '+fix+' · 보류 '+hold+'</span></div>'+
    '<div class="qa-grid"><div class="qa-tw"><table class="qa-t"><thead><tr><th>1뎁스</th><th>3뎁스</th><th>화면</th><th>유형</th><th>문구</th><th>점검</th><th>판단</th></tr></thead><tbody>'+body+'</tbody></table><p class="qa-note">분홍 줄은 자동 점검에 걸린 후보입니다. 걸린 줄이 모두 틀린 것은 아니고, 걸리지 않은 줄에도 고칠 문구가 있습니다.</p></div>'+pane+'</div></div>'}
function bindSheet(root,S,re){
  root.querySelectorAll('[data-qr]').forEach(function(tr){tr.onclick=function(){S.sel=+tr.dataset.qr;re()}});
  root.querySelectorAll('[data-qv]').forEach(function(b){b.onclick=function(){var j=S.j[S.sel]||{};j.v=b.dataset.qv;if(j.v!=='수정'){delete j.p;delete j.c}S.j[S.sel]=j;re()}});
  root.querySelectorAll('[data-qc]').forEach(function(b){b.onclick=function(){S.j[S.sel].c=b.dataset.qc;re()}});
  var inp=root.querySelector('[data-qp]');if(inp)inp.oninput=function(){S.j[S.sel].p=inp.value;var pos=inp.selectionStart;re();var n=root.querySelector('[data-qp]');n.focus();n.setSelectionRange(pos,pos)}}

/* 정비 흐름 */
var STEPS=[
 ['0','대상 지정','메뉴 트리로 화면 목록을 만들고 메뉴마다 기획서 유무와 기준 일자 · 빌드를 적습니다.','담당자','화면 목록','뎁스 · 화면 · 탭 · 코드 파일 · 기획서 유무가 모두 적혀 있다'],
 ['1','수집 · 검사','제품 전체 화면 문구를 모아 판단합니다. 기획서가 있는 메뉴는 품질 검사 0 · 1차를 합니다.','품질 에이전트','문구 기준본, 테스트결과 엑셀 · 보고서 · 결정표','기준본의 모든 줄에 판단이 있고, 검사한 메뉴의 누수 검사가 0건이다'],
 ['2','기획서 작성','지금 화면을 화면 설계서로 옮겨 기획서를 만들고 반영합니다. 반영한 뒤 1단계 검사로 갑니다.','담당자 · CMP 화면 설계서','기능 정의서 · 정책 정의서 · 화면 설계서','기획서가 main에 반영됐다'],
 ['3','결과 정리','결함 · 개선 제안 · 결정 필요와 문구 판단을 확인하고, ‘수정’ 문구로 변경 요청을 만듭니다.','품질 에이전트 1차 → 담당자','테스트결과 엑셀, 화면문구 변경요청','모든 항목에 판단과 근거가 있다'],
 ['4','결정','결정 필요 항목을 결정표로 정합니다. 다른 팀 영역은 공통 정책 확인 요청으로 보냅니다.','담당자 · 담당팀','결정표 · 결정 결과','결정표의 모든 줄에 결정이 있다'],
 ['5','기준 반영','결정을 기획서 · 공통 정책 · 용어집에 반영합니다.','담당자','기획서 · 정책 수정','결정마다 반영 위치가 있다'],
 ['6','개발 요청','결함은 결함 추적 도구로, 문구 변경은 변경 요청 목록으로 넘깁니다.','담당자 → 개발','결함 목록, 문구 변경 요청','고칠 결함과 ‘수정’ 문구가 모두 넘어갔다'],
 ['7','검증','고친 결함만 다시 돌리고 2 · 3차 회귀를 돌립니다. 문구는 다시 모아 직전 기준본과 비교합니다.','품질 에이전트 → QA','수정확인 · 테스트결과 N차 · 직전과 비교','차수 종료 기준을 채웠다'],
 ['8','유지','배포나 주기마다 문구를 다시 모으고 자동 회귀를 돌립니다.','품질 에이전트','직전과 비교 · 자동 회귀 결과','주기마다 실행했다']];
var GATE=[['중요도 ‘상’ 실행률','100%'],['중요도 ‘상’ 판정','모두 통과'],['심각 결함','남은 것 0건'],['차단','전체 케이스의 10% 이하']];
function QN(i){return String(i)} function Flow(root,S){
  if(S.has==null)S.has=true;if(S.st==null)S.st=0;
  var path=S.has?[0,1,3,4,5,6,7,8]:[0,1,2,3,4,5,6,7,8];
  var seq=path.map(function(i,n){var s=STEPS[i];return '<button class="qa-st'+(S.st===i?' on':'')+(i===2&&!S.has?' new':'')+'" data-qs="'+i+'"><span>'+QN(i)+'</span>'+s[1]+'</button>'+(n<path.length-1?'<i class="qa-ar">›</i>':'')}).join('');
  var s=STEPS[S.st];
  var gate=S.st===7?'<div class="qa-gate"><p class="qa-g">차수 종료 기준 · 모두 채우면 다음 차수로</p>'+GATE.map(function(g,i){var on=(S.g||{})[i];return '<label class="'+(on?'on':'')+'"><input type="checkbox" data-qg="'+i+'"'+(on?' checked':'')+'>'+g[0]+' <b>'+g[1]+'</b></label>'}).join('')+'<p class="qa-res '+(Object.keys(S.g||{}).filter(function(k){return S.g[k]}).length===4?'ok':'')+'">'+(Object.keys(S.g||{}).filter(function(k){return S.g[k]}).length===4?'충족 · 다음 차수나 출시를 판단합니다':'못 채움 · 같은 차수를 다시 돌립니다')+'</p></div>':'';
  var ix=path.indexOf(S.st),pv=S.st===1&&S.made&&!S.has?2:S.st===3&&!S.has?1:path[ix-1],nx=S.st===2?1:S.st===1&&!S.has?(S.made?3:2):path[ix+1],full=Object.keys(S.g||{}).filter(function(k){return S.g[k]}).length===4,lock=S.st===7&&!full;
  var nav='<div class="qa-ctl qa-nav"><button class="cs-btn"'+(pv==null?' disabled':' data-qn="'+pv+'"')+'>이전 단계</button><button class="cs-pri"'+(nx==null||lock?' disabled':' data-qn="'+nx+'"')+'>다음 단계</button><span class="qa-mute">'+(lock?'종료 기준 네 가지를 채워야 다음으로 갑니다':nx==null?'마지막 단계입니다':'다음 · '+STEPS[nx][1])+'</span></div>';
  return '<div class="qa-flow"><div class="qa-q"><span>이 메뉴에 기획서가 있나요</span><div class="qa-seg">'+[['1','있음'],['0','없음 (선개발)']].map(function(x){return '<button data-qh="'+x[0]+'" class="'+((S.has?'1':'0')===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div><em>'+(S.has?'기획서를 기준으로 바로 품질 검사를 합니다.':'동작은 검사하지 않고, 지금 화면을 화면 설계서로 옮겨 기획서부터 만듭니다.')+'</em></div>'+
    '<div class="qa-steps">'+seq+'</div><div class="qa-card"><p class="qa-cn">'+(QN(S.st)+'. '+s[1]+(S.st===2?' (선개발 메뉴만)':''))+'</p><p>'+s[2]+'</p><dl><dt>누가</dt><dd>'+s[3]+'</dd><dt>산출물</dt><dd>'+s[4]+'</dd><dt>끝나는 조건</dt><dd>'+s[5]+'</dd></dl>'+gate+'</div>'+nav+'</div>'}
function bindFlow(root,S,re){
  root.querySelectorAll('[data-qn]').forEach(function(b){b.onclick=function(){if(S.st===2)S.made=true;S.st=+b.dataset.qn;re()}});
  root.querySelectorAll('[data-qh]').forEach(function(b){b.onclick=function(){S.has=b.dataset.qh==='1';S.made=false;S.st=S.has?1:2;re()}});
  root.querySelectorAll('[data-qs]').forEach(function(b){b.onclick=function(){S.st=+b.dataset.qs;re()}});
  root.querySelectorAll('[data-qg]').forEach(function(b){b.onchange=function(){S.g=S.g||{};S.g[b.dataset.qg]=b.checked;re()}})}
window.QaApp=function(root,view){var S={};function re(){if(view==='flow'){root.innerHTML=Flow(root,S);bindFlow(root,S,re)}else{root.innerHTML=Sheet(root,S);bindSheet(root,S,re)}}re()};
})();
/* 품질 검사 ①~⑦ · 결과 처리 */
(function(){
var ST=[
 ['①','케이스 만들기','qa-case-writer','화면 · 부품마다 기본 점검 110개로 케이스 범위표를 먼저 만들고, 기획서 · 공통 정책으로 권한 표 · 상태 전이표 · E2E 흐름을 만들어 빈칸 없이 채웁니다. 케이스를 쓸 수 없는 항목은 기획 누락으로 남기고, 빈칸이 남으면 멈춥니다.','케이스범위 · 테스트케이스 · 기획누락'],
 ['②','클릭 검사','qa-click-runner','버튼 · 탭 · 링크를 한 번씩 눌러 오류, 실패한 요청, 반응 없음을 찾습니다. 역할 · 이름이 없는 요소는 접근성 결함 후보로 남깁니다.','클릭검사'],
 ['③','시나리오 · E2E','qa-scenario-runner','케이스를 순서대로 실행하고, 여러 화면 · 알림 · 감사 로그를 거치는 흐름을 끝까지 실행합니다. 요소를 역할 · 이름으로 찾아 2 · 3차 재실행이 깨지지 않게 합니다.','케이스별 판정 · 증거 화면'],
 ['④','API · 데이터','qa-api-runner','API를 직접 불러 권한 거부 · 입력 검증 · 응답 값을 확인하고 화면 값과 대조합니다.','API결과'],
 ['⑤','디자인 대조','qa-design-checker','Figma, 화면 설계서, 디자인 양식, 공통 정책 순서로 비교합니다. 기본 점검 110개의 화면 · 부품 칸을 함께 봅니다.','디자인대조'],
 ['⑥','재검증 · 정리','qa-verifier','결함 후보를 처음부터 다시 실행해 오탐을 빼고 범주 · 심각도를 답니다. 통과 표본도 다시 봐서 통과 정밀도를 셉니다.','테스트결과 엑셀 · 보고서'],
 ['⑦','사용성 검토','qa-usability-reviewer','업무 순서대로 사용하며 불편한 점과 미결정 항목의 추천안을 냅니다.','개선제안']];
var GR=[[0,1,4],[2,3,6],[5]];
var AREA=[['보안',[3]],['화면 간 정합',[3]],['권한',[1,3]],['UX · UI',[4]],['데이터',[3]],['기능',[2]],['문구',[]]];
function Run(S){
  var hl=S.area!=null?AREA[S.area][1]:[];
  var grp=GR.map(function(g,gi){return '<div class="qa-grp'+(S.ph>gi?' done':S.ph===gi&&S.running?' go':'')+'"><p>'+['먼저 함께','①이 끝나면 함께','모두 끝나면'][gi]+'</p>'+g.map(function(i){var s=ST[i];return '<button class="qa-sx'+(S.sel===i?' on':'')+(hl.indexOf(i)>=0?' qa-hlt':'')+'" data-qx="'+i+'"><b>'+s[0]+'</b>'+s[1]+'</button>'}).join('')+'</div>'}).join('<i class="qa-ar">›</i>');
  var s=ST[S.sel==null?0:S.sel];
  var res=S.ph>=3?'<div class="qa-out"><p class="qa-g">결과 · 접속 로그 메뉴 한 화면 실제 숫자</p><div class="qa-num sm"><div><b>195</b><span>테스트 케이스 · 보류 106</span></div><div><b>18</b><span>개선 제안 · 효과 높음 7</span></div></div><p class="qa-rec"><b>미결정 추천 예</b>계정 공유 의심 기준을 지금 기준과 바꾼 기준으로 나눠, 의심으로 잡히는 운영자 수를 비교해 추천</p></div>':'';
  return '<div class="qa-run"><div class="qa-areas"><span>점검 범위</span>'+AREA.map(function(a,i){return '<button data-qa="'+i+'" class="'+(S.area===i?'on':'')+'">'+a[0]+'</button>'}).join('')+(S.area===6?'<em>문구는 검사 단계가 아니라 화면 문구 엑셀에서 봅니다</em>':'')+'</div>'+
   '<div class="qa-grps">'+grp+'</div><div class="qa-ctl"><button class="cs-pri" data-qgo="1"'+(S.running?' disabled':'')+'>'+(S.ph>=3?'다시 실행':'검사 실행')+'</button><span class="qa-mute">'+(S.running?['①②⑤ 실행 중','③④⑦ 실행 중','⑥ 재검증 중'][S.ph]:S.ph>=3?'끝 · 테스트결과 엑셀과 보고서가 나왔습니다':'단계를 눌러 하는 일을 보세요')+'</span></div>'+
   '<div class="qa-card"><p class="qa-cn">'+s[0]+' '+s[1]+' <code>'+s[2]+'</code></p><p>'+s[3]+'</p><dl><dt>나오는 것</dt><dd>'+s[4]+'</dd></dl></div>'+res+'</div>'}
function bindRun(root,S,re){
  root.querySelectorAll('[data-qx]').forEach(function(b){b.onclick=function(){S.sel=+b.dataset.qx;re()}});
  root.querySelectorAll('[data-qa]').forEach(function(b){b.onclick=function(){var i=+b.dataset.qa;S.area=S.area===i?null:i;var h=AREA[i][1];if(h.length)S.sel=h[0];re()}});
  var g=root.querySelector('[data-qgo]');if(g)g.onclick=function(){S.ph=0;S.running=true;S.sel=0;re();var t=setInterval(function(){S.ph++;if(S.ph<3)S.sel=GR[S.ph][0];if(S.ph>=3){S.running=false;clearInterval(t)}re()},900)}}
var KIND=[
 ['결함','결함 시트','기획서 · 공통 정책대로 동작하지 않음','처리 완료가 저장되지 않음','개발 · 디자인 불일치는 디자인과 개발','결함 추적 도구로 보냅니다. 긴급, 높음부터. 고쳤다고 알리면 그 결함만 다시 돌립니다.'],
 ['기획 차이','결함 시트 · 결정 필요 시트','기획서에 정의가 없어 판정할 수 없음','종료 상태의 수정 가능 여부가 기획서에 없음','기획','문서만 고치면 되면 문서 불일치 결함으로, 어느 쪽이 맞는지 정해야 하면 결정표로 갑니다. 기획서를 바꾸면 ‘기획 변경’으로 닫힙니다.'],
 ['결정 필요','결정 필요 시트 · 결정표','기획 누락 · 정책 충돌 · 미결정','지금 동작 유지 또는 공통 정책대로 수정','담당자 · 담당팀','결정표에서 추천대로, 다른 선택지, 보류를 고르고 공통 정책 · 기획서에 반영한 뒤 개발 요청합니다.'],
 ['개선 제안','개선 제안 시트','기획서대로 동작해도 사용이 불편한 점','계정 공유 의심 기준 추천','기획','반영 · 보류 · 안 함을 정합니다. 개발 화면이 공통 정책을 어기면 개선 제안이 아니라 결함입니다. 진척에 넣지 않습니다.'],
 ['화면 문구','화면 문구 엑셀','AI 말투 · 화면마다 다른 용어','‘담당자’와 ‘서비스 담당자’ 혼용','담당자 · 개발','CMP 라이팅으로 일괄 수정하고 변경 요청 목록으로 넘깁니다.']];
var FLOW={'신규':[['개발이 고치기 시작','수정 중']],'수정 중':[['개발이 수정 완료','수정 완료']],'수정 완료':[['수정 확인에서 통과','확인 완료'],['수정 확인에서 실패','재발'],['기획서가 바뀌어 근거 규칙이 없어짐','기획 변경']],'재발':[['다시 수정','수정 중']]};
var ROUTE=[null,
 {h:'기획 차이가 가는 곳',s:'판정할 수 없음',a:{'판정할 수 없음':[['문서만 고치면 됨','문서 불일치 결함'],['어느 쪽이 맞는지 정해야 함','결정표'],['기획서를 바꿈','기획 변경으로 닫힘']]}},
 {h:'결정 필요 항목이 가는 곳',s:'결정표',a:{'결정표':[['추천대로','기준 반영'],['다른 선택지로','기준 반영'],['보류','보류']],'기준 반영':[['공통 정책과 기획서에 반영함','개발 요청']]}},
 {h:'개선 제안이 가는 곳',s:'제안',a:{'제안':[['반영','반영'],['보류','보류'],['안 함','안 함'],['개발 화면이 공통 정책을 어김','결함으로 옮김']]}},
 {h:'화면 문구가 가는 곳',s:'용어가 섞임',a:{'용어가 섞임':[['CMP 라이팅으로 고침','문구 수정']],'문구 수정':[['개발에 넘김','변경 요청 목록']]}}];
function Route(S){var R=ROUTE[S.k],t=S.rt||[R.s],c=t[t.length-1],a=R.a[c]||[];
  return '<p class="qa-g" style="margin-top:16px">'+R.h+'</p><div class="qa-ds">'+t.map(function(x,i){return '<span class="'+(i===t.length-1?'on':'')+'">'+x+'</span>'}).join('<i>›</i>')+'</div><div class="qa-ctl">'+(a.length?a.map(function(x,i){return '<button class="cs-btn" data-qr2="'+i+'">'+x[0]+'</button>'}).join(' '):'<span class="qa-mute">여기서 끝납니다. </span><button class="cs-btn" data-qreset="1">처음부터</button>')+'</div></div>'}
function Res(S){
  if(S.k==null)S.k=0;if(!S.ds)S.ds='신규';var k=KIND[S.k];
  var states=['신규','수정 중','수정 완료','확인 완료'];
  return '<div class="qa-resv"><div class="qa-kinds">'+KIND.map(function(x,i){return '<button data-qk="'+i+'" class="'+(S.k===i?'on':'')+'">'+x[0]+'</button>'}).join('')+'</div>'+
   '<div class="qa-card"><dl><dt>나오는 곳</dt><dd>'+k[1]+'</dd><dt>무엇</dt><dd>'+k[2]+'</dd><dt>예</dt><dd>'+k[3]+'</dd><dt>담당</dt><dd>'+k[4]+'</dd><dt>처리</dt><dd>'+k[5]+'</dd></dl></div>'+(S.k?Route(S):
   '<p class="qa-g" style="margin-top:16px">결함 상태 · 한 결함을 따라가 보세요</p><div class="qa-ds">'+states.map(function(s){return '<span class="'+(S.ds===s?'on':'')+'">'+s+'</span>'}).join('<i>›</i>')+(['재발','기획 변경'].indexOf(S.ds)>=0?'<span class="on alt">'+S.ds+'</span>':'')+'</div>'+
   '<div class="qa-ctl">'+((FLOW[S.ds]||[]).map(function(a,i){return '<button class="cs-btn" data-qd="'+i+'">'+a[0]+'</button>'}).join(' ')||'<span class="qa-mute">닫혔습니다. </span><button class="cs-btn" data-qreset="1">처음부터</button>')+'</div>'+
   '<p class="qa-note">한 번 실패, 한 번 통과로 갈린 케이스와 도구가 쓰기를 막은 케이스는 통과로 세지 않고 차단으로 남깁니다.</p></div>')}
function bindRes(root,S,re){
  root.querySelectorAll('[data-qk]').forEach(function(b){b.onclick=function(){S.k=+b.dataset.qk;S.rt=null;re()}});
  root.querySelectorAll('[data-qr2]').forEach(function(b){b.onclick=function(){var R=ROUTE[S.k],t=S.rt||[R.s];S.rt=t.concat(R.a[t[t.length-1]][+b.dataset.qr2][1]);re()}});
  root.querySelectorAll('[data-qd]').forEach(function(b){b.onclick=function(){S.ds=FLOW[S.ds][+b.dataset.qd][1];re()}});
  var r=root.querySelector('[data-qreset]');if(r)r.onclick=function(){S.ds='신규';S.rt=null;re()}}
var base=window.QaApp;
window.QaApp=function(root,view){if(view==='run'){var S={ph:-1};(function re(){root.innerHTML=Run(S);bindRun(root,S,re)})()}else if(view==='result'){var S2={};(function re(){root.innerHTML=Res(S2);bindRes(root,S2,re)})()}else base(root,view)};
})();

/* ===== [10] block-10 ===== */
;
(function(){
function $(r,s){return r.querySelector(s)}
function $$(r,s){return [].slice.call(r.querySelectorAll(s))}
function seg(root,k,fn){var s=$(root,'.seg[data-k="'+k+'"]');$$(s,'button').forEach(function(b){b.addEventListener('click',function(){$$(s,'button').forEach(function(x){x.classList.toggle('on',x===b)});fn(b.dataset.v)})});return function(){return $(s,'button.on').dataset.v}}
function flash(el){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
function fmt(m){var h=Math.floor(m/60),mm=m%60;return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm}
function dur(m){m=Math.abs(m);var h=Math.floor(m/60),mm=m%60;return (h?h+'시간':'')+(h&&mm?' ':'')+(mm?mm+'분':'')||'0분'}
var won=function(n){return n.toLocaleString('ko-KR')+'원'};

var init={
hand:function(r){
  var C=['원문 어디에도 없는 사실이 필요','보안 · 개인정보 · 보관 · 과금에 걸림','모든 선택지가 확정 규칙과 충돌','확정된 결정을 뒤집어야 함'];
  var I=[{t:'알림 보관과 알림 내역 조회 기간이 다름',d:'알림은 30일만 보관하는데 알림 내역은 90일을 조회합니다.',c:[0,1,0,0],op:'조회를 30일로 줄이는 안'},
    {t:'목록 기본 정렬이 문서마다 다름',d:'한 문서는 최신순, 다른 문서는 이름순으로 적혀 있습니다. 확정 규칙에는 최신순이 있습니다.',c:[0,0,0,0],pick:0},
    {t:'빈 상태 문구가 원문 두 버전에서 다름',d:'이전 버전과 최신 버전의 문구가 다르고, 확정 규칙에는 없습니다.',c:[0,0,0,0],pick:1},
    {t:'일괄 삭제 확인 방식이 정해지지 않음',d:'확정 규칙에도 원문에도 확인 방식이 없습니다. 모달과 인라인 확인 둘 다 가능합니다.',c:[0,0,0,0],pick:2},
    {t:'지난 회의에서 정한 권한을 바꿔야 맞음',d:'최신 원문대로 쓰려면 지난 회의에서 확정한 권한 규칙을 뒤집어야 합니다.',c:[0,0,0,1]}];
  var P=['확정 규칙과 맞는 안','최신 원문을 따른 안','되돌리기 쉬운 안'],cur=0,OP=[['조회를 30일로 줄임','보관을 90일로 늘림'],null,null,null,['지난 결정을 바꿈','지난 결정을 유지']];
  function human(x){return x.c.some(function(v){return v})}
  function badge(x){return human(x)?(x.dec==null?['hb-w','사람 결정 필요']:x.dec==='보류'?['hb-w','보류']:['hb-k','확정']):['hb-a','AI 판단안']}
  function draw(){var it=I[cur],any=it.c.some(function(x){return x});
    r.querySelector('.hitems').innerHTML=I.map(function(x,i){return '<button class="hit'+(i===cur?' on':'')+'" data-i="'+i+'"><em class="hbd '+badge(x)[0]+'">'+badge(x)[1]+'</em><b>'+x.t+'</b><span>'+x.d+'</span></button>'}).join('');
    r.querySelector('.hconds').innerHTML=C.map(function(c,i){return '<label class="hc'+(it.c[i]?' on':'')+'"><input type="checkbox" data-c="'+i+'"'+(it.c[i]?' checked':'')+'> '+c+'</label>'}).join('');
    r.querySelector('.hout').innerHTML=any?'<div class="ho human"><b>사람이 결정</b><p>걸린 조건 · '+C.filter(function(c,i){return it.c[i]}).join(', ')+'</p>'+(it.op?'<p>AI는 ‘'+it.op+'’에 의견을 붙이고, 먼저 정할 것부터 순서를 매겨 전달합니다.</p>':'<p>AI는 안을 고르지 않고 선택지와 근거만 정리해 넘깁니다.</p>')+
      '<div class="hdec">'+(it.dec==null?(OP[cur]||['첫 번째 안으로 정함','두 번째 안으로 정함']).concat('보류').map(function(o){return '<button class="m-btn ghost" data-dec="'+o+'">'+o+'</button>'}).join(''):
        '<p class="hres">'+(it.dec==='보류'?'<b>보류</b> 정하기 전까지 기획서에는 (미확정)으로 둡니다.':'<b>'+it.dec+'</b> 확정 규칙에 더하고 관련 기획서에 반영합니다.')+'</p><button class="m-btn ghost" data-undo="1">다시 정하기</button>')+'</div></div>':
      '<div class="ho ai"><b>AI가 고름 · 이 순서로</b><ol>'+P.map(function(p,i){var k=it.pick==null?0:it.pick;return '<li class="'+(i===k?'on':i<k?'skip':'')+'">'+p+(i===k?' · 이 항목은 여기서 정해짐':i<k?' · 해당 없음':'')+'</li>'}).join('')+'</ol><p>정한 안은 팀이 확인하기 전까지 ‘AI 판단안’으로 표시합니다.</p></div>';
    r.querySelectorAll('.hit').forEach(function(b){b.onclick=function(){cur=+b.dataset.i;draw()}});
    r.querySelectorAll('[data-c]').forEach(function(c){c.onchange=function(){it.c[+c.dataset.c]=c.checked?1:0;delete it.dec;draw()}});
    r.querySelectorAll('[data-dec]').forEach(function(b){b.onclick=function(){it.dec=b.dataset.dec;draw()}});
    var ud=r.querySelector('[data-undo]');if(ud)ud.onclick=function(){delete it.dec;draw()}}
  draw();
},
form:function(r){
  var N=[['goal','화면 목적',1,'워크스페이스마다 쿼터를 정하고 바꾼다'],['perm','역할별 권한',1,'운영자는 설정, 나머지는 조회만'],['empty','예외와 빈 상태',1,'쿼터가 없으면 ‘쿼터 미할당’으로 표시'],['copy','안내 문구',1,'저장 끝 ‘쿼터를 저장했습니다.’']];
  var Q=[['what','정할 것','두 사람이 같은 쿼터를 동시에 바꿀 때 무엇을 남길지'],['who','누가','기획 담당자'],['when','언제까지','다음 리뷰 전']];
  var V,L=$(r,'.fm-l'),O=$(r,'.fm-r');
  function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function f(k,n,req,ph){return '<div class="fm-f" data-f="'+k+'"><label><span>'+n+(req?' <i>필수</i>':'')+'</span><input type="text" data-k="'+k+'" value="'+esc(V[k])+'" placeholder="'+(req?'':'모르면 비워 두세요')+'"></label><button type="button" data-ex="'+k+'"></button></div>'}
  function form(){L.innerHTML='<p class="ph">쿼터 설정 화면</p>'+N.map(function(x){return f(x[0],x[1],1)}).join('')+'<div class="fm-q"><p class="ph">확인 필요</p>'+Q.map(function(x){return f(x[0],x[1],0)}).join('')+'</div>';btn()}
  function btn(){N.concat(Q).forEach(function(x){var b=$(L,'[data-ex="'+x[0]+'"]');b.textContent=V[x[0]].trim()?'비우기':'예시 넣기';b.setAttribute('aria-label',x[1]+' '+b.textContent)});
    N.forEach(function(x){$(L,'[data-f="'+x[0]+'"]').classList.toggle('miss',!V[x[0]].trim())})}
  function val(k){var t=V[k].trim();return t?esc(t):'<mark>(미확정)</mark>'}
  function out(){var m=N.filter(function(x){return !V[x[0]].trim()}),u=Q.filter(function(x){return !V[x[0]].trim()}).length;
    O.innerHTML=(m.length?'<div class="fm-miss"><b>빠진 칸 '+m.length+'</b><p>'+m.map(function(x){return x[1]}).join(', ')+'</p><p>채우기 전에는 시킬 수 없습니다.</p></div>':'<div class="fm-ok"><b>빠진 칸 없음</b><p>'+(u?'모르는 값 '+u+'개는 (미확정)으로 적습니다.':'모든 칸을 채웠습니다.')+'</p></div>')
     +'<div class="fm-s'+(m.length?' off':'')+'"><p class="ph">AI에 시킬 말</p><div class="fm-say"><p>쿼터 설정 화면 설계서를 만들어 주세요.</p>'+N.map(function(x){return '<p>'+x[1]+': '+(V[x[0]].trim()?esc(V[x[0]].trim()):'<mark>빈칸</mark>')+'</p>'}).join('')+'<p>정할 것: '+val('what')+'</p><p>누가: '+val('who')+' · 언제까지: '+val('when')+'</p><p>(미확정)은 값을 채우지 말고 그대로 남겨 주세요.</p></div><button type="button" class="m-btn" data-send'+(m.length?' disabled':'')+'>AI에 시키기</button><div class="fm-res"></div></div>'}
  function start(){V={};N.concat(Q).forEach(function(x){V[x[0]]=x[3]||x[2]});V.goal='';V.who='';form();out()}
  L.addEventListener('input',function(e){var k=e.target.dataset.k;if(!k)return;V[k]=e.target.value;btn();out()});
  L.addEventListener('click',function(e){var b=e.target.closest('[data-ex]');if(!b)return;var k=b.dataset.ex,x=N.concat(Q).filter(function(y){return y[0]===k})[0];V[k]=V[k].trim()?'':(x[3]||x[2]);$(L,'[data-k="'+k+'"]').value=V[k];btn();out()});
  O.addEventListener('click',function(e){if(e.target.closest('[data-rst]')){start();return}
    if(!e.target.closest('[data-send]'))return;var u=Q.filter(function(x){return !V[x[0]].trim()});
    $(O,'.fm-res').innerHTML='<p class="ok">화면 설계서 초안을 받았습니다.</p><p>'+(u.length?'‘'+u.map(function(x){return x[1]}).join('’, ‘')+'’는 (미확정)으로 남아 미결 모아보기에 올라갑니다.':'(미확정)으로 남은 값이 없습니다.')+'</p><button type="button" class="m-btn ghost" data-rst="1">처음 상태로</button>'});
  start();
},
pass:function(r){
  var S={guide:true,reason:true,name:true},done={},merged=false;
  var T=[['guide','바뀐 기능을 사용 안내에서 찾아 끝까지 따라 함','사용 안내에 ‘처리 현황’이 있음','사용 안내에 없음'],
    ['reason','비활성 버튼에 마우스를 올림','비활성 사유가 적혀 있음','비활성 사유가 없음'],
    ['name','화면의 이름을 기능 정의서에서 찾음','정의서에 ‘처리 현황’이 있음','정의서에 없는 이름']];
  function draw(){
    r.querySelector('.pdraft').innerHTML='<span class="clb2">기획서 상태</span>'+T.map(function(t){return '<label class="hc'+(S[t[0]]?' on':'')+'"><input type="checkbox" data-s="'+t[0]+'"'+(S[t[0]]?' checked':'')+'> '+t[2]+'</label>'}).join('');
    r.querySelector('.ptests').innerHTML=T.map(function(t,i){var d=done[t[0]],res=d==null?'':d?'<em class="ok">통과</em>':'<em class="no">실패 · '+t[3]+'</em><button class="m-btn ghost" data-fx="'+t[0]+'">기획서 고치기</button>',act;
      if(t[0]==='guide')act='<button class="m-btn ghost" data-do="guide">사용 안내에서 찾기</button>';
      else if(t[0]==='reason')act='<span class="dis" data-do="reason" tabindex="0">승인<i>'+(S.reason?'승인 권한이 필요합니다':'')+'</i></span>';
      else act='<button class="m-btn ghost" data-do="name">‘처리 현황’을 정의서에서 찾기</button>';
      return '<div class="pt"><span class="pn2">'+(i+1)+'</span><div><b>'+t[1]+'</b><div class="pa">'+act+res+'</div></div></div>'}).join('');
    var all=T.every(function(t){return done[t[0]]===true}),tried=T.every(function(t){return done[t[0]]!=null});
    r.querySelector('.pmerge').innerHTML='<button class="m-btn"'+(all&&!merged?'':' disabled')+' data-mg="1">'+(merged?'반영됨':'반영')+'</button><span>'+(merged?'반영했습니다. 기획서 상태를 바꾸면 세 가지를 처음부터 다시 봅니다.':all?'셋 모두 통과 · 반영할 수 있습니다':tried?'하나라도 실패하면 반영하지 않습니다':'셋 모두 해 봐야 반영할 수 있습니다')+'</span>';
    r.querySelectorAll('[data-s]').forEach(function(c){c.onchange=function(){S[c.dataset.s]=c.checked;if(merged){merged=false;done={}}delete done[c.dataset.s];draw()}});
    r.querySelectorAll('[data-fx]').forEach(function(b){b.onclick=function(){S[b.dataset.fx]=true;delete done[b.dataset.fx];draw()}});
    r.querySelector('[data-mg]').onclick=function(){merged=true;draw()};
    r.querySelectorAll('[data-do]').forEach(function(b){var k=b.dataset.do,f=function(){if(done[k]===S[k])return;done[k]=S[k];draw()};
      if(k==='reason'){b.addEventListener('mouseenter',f);b.addEventListener('focus',f);b.addEventListener('click',f)}else b.onclick=f})}
  draw();
},

dash:function(r){
  var D={A:{cpu:[22,25,31,28,35,41,38,44,40,46,43,48],ses:[['app-01','active','132'],['batch-02','idle','41'],['api-03','active','88']],mem:62},
         B:{cpu:[61,58,66,72,69,75,81,78,84,80,86,83],ses:[['erp-01','active','204'],['erp-02','active','176'],['rpt-01','lock wait','9']],mem:87}};
  var ws=$$(r,'.w');
  function draw(v,first){var d=D[v];
    var p=d.cpu.map(function(y,i){return (i*240/11).toFixed(1)+','+(68-y*0.7).toFixed(1)}).join(' ');
    $(ws[0],'polyline').setAttribute('points',p);$(ws[0],'.wv').textContent='서버 '+v+' · 최근 값 '+d.cpu[11]+'%';
    $(ws[1],'tbody').innerHTML=d.ses.map(function(s){return '<tr><td>'+s[0]+'</td><td>'+s[1]+'</td><td class="r">'+s[2]+'</td></tr>'}).join('');
    $(ws[3],'.gp').style.left=d.mem+'%';$(ws[3],'.wv').textContent='서버 '+v+' · '+d.mem+'% · '+(d.mem>=85?'위험':d.mem>=70?'주의':'정상');
    if(!first){ws.forEach(function(w){if(w.dataset.ref==='1')flash(w)});
      $(r,'.m-log').textContent='변수를 서버 '+v+'(으)로 바꾸자 ‘변수 참조’ 위젯 3개만 바뀌었습니다. 직접 지정한 ‘전체 알람 수’는 그대로입니다.'}}
  seg(r,'srv',function(v){draw(v)});draw('A',true);
},
board:function(r){
  var D=30,days=[],i,h;function rnd(n){var x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)}
  for(i=0;i<D;i++){var dw=(i+5)%7,base=dw>4?28:44;days.push({h1:[],h2:[]});for(h=0;h<24;h++){var b=h>8&&h<19?base+18:base-14;days[i].h1.push(Math.max(4,Math.min(96,b+rnd(i*31+h)*16+(i===13&&h>13&&h<17?34:0))));days[i].h2.push(Math.max(4,Math.min(96,b-8+rnd(i*57+h+3)*14)))}}
  function avg(a){return a.reduce(function(x,y){return x+y},0)/a.length}
  var W=600,svg=$(r,'.ab-month'),sel=$(r,'.ab-sel'),brush=$(r,'.ab-brush'),A=[0,D-1];
  var mp=days.map(function(d){return avg(d.h1)});
  svg.innerHTML='<polygon fill="#3d6a4e" opacity=".12" points="0,110 '+mp.map(function(v,i){return (i*(W/(D-1))).toFixed(1)+','+(110-v*1.05).toFixed(1)}).join(' ')+' 600,110"/><polyline fill="none" stroke="#3d6a4e" stroke-width="1.6" vector-effect="non-scaling-stroke" points="'+mp.map(function(v,i){return (i*(W/(D-1))).toFixed(1)+','+(110-v*1.05).toFixed(1)}).join(' ')+'"/>';
  $(r,'.ab-axis').innerHTML=[0,7,14,21,29].map(function(d){return '<span style="left:'+(d/(D-1)*100)+'%">11/'+(d+1)+'</span>'}).join('');
  function lab(d){return '11/'+(d+1)}
  function line(el,s1,s2){var n=s1.length,mx=100;function pts(a){return a.map(function(v,i){return (n<2?150:i*300/(n-1)).toFixed(1)+','+(116-v/mx*108).toFixed(1)}).join(' ')}
    el.innerHTML=[25,50,75].map(function(g){return '<line x1="0" x2="300" y1="'+(116-g*1.08)+'" y2="'+(116-g*1.08)+'" stroke="#eee" vector-effect="non-scaling-stroke"/>'}).join('')+'<polyline fill="none" stroke="#3d6a4e" stroke-width="1.6" vector-effect="non-scaling-stroke" points="'+pts(s1)+'"/><polyline fill="none" stroke="#c08a2c" stroke-width="1.6" vector-effect="non-scaling-stroke" points="'+pts(s2)+'"/>'}
  var WAS=['was-order','was-pay','was-search'];
  function render(){
    var a=Math.min(A[0],A[1]),b=Math.max(A[0],A[1]),one=a===b,n=b-a+1;
    sel.style.left=(a/D*100)+'%';sel.style.width=(n/D*100)+'%';
    var unit=one?'시간별':'일별',rng=one?lab(a)+' 하루':lab(a)+' – '+lab(b)+' · '+n+'일';
    $(r,'.ab-range').innerHTML='선택 기간 <b>'+rng+'</b> · 아래 위젯 단위 <b>'+unit+'</b>';
    var s1,s2;if(one){s1=days[a].h1;s2=days[a].h2}else{s1=[];s2=[];for(var d=a;d<=b;d++){s1.push(avg(days[d].h1));s2.push(avg(days[d].h2))}}
    line($(r,'.ab-line'),s1,s2);
    var load=avg(s1),rows=WAS.map(function(w,k){var t=Math.round((load*(3.2-k*.7))*(n>=7?1:1.08)),rt=Math.round(80+load*(1.4+k*.5)+rnd(a*7+b+k)*30),er=Math.round(n*(k+1)*load/40);return [w,t,rt,er]});
    $(r,'.ab-t tbody').innerHTML=rows.map(function(x){return '<tr><td>'+x[0]+'</td><td class="r">'+x[1]+'</td><td class="r">'+x[2]+' ms</td><td class="r">'+x[3]+'</td></tr>'}).join('');
    var mx=Math.max.apply(null,rows.map(function(x){return x[2]}))*1.15;
    $(r,'.ab-bar').innerHTML=rows.map(function(x,k){return '<div><span>'+x[2]+' ms</span><i style="height:'+(x[2]/mx*100)+'%;opacity:'+(1-k*.25)+'"></i><small>'+x[0]+'</small></div>'}).join('');
    ['B','C','D'].forEach(function(k){var w=$(r,'.ab-w[data-w="'+k+'"]');$(w,'.ab-st').textContent='다시 계산 · '+rng+' · '+unit;flash(w)});
  }
  function dayAt(x){var bb=brush.getBoundingClientRect();return Math.max(0,Math.min(D-1,Math.floor((x-bb.left)/bb.width*D)))}
  var drag=false;
  brush.addEventListener('pointerdown',function(e){drag=true;brush.setPointerCapture(e.pointerId);A=[dayAt(e.clientX),dayAt(e.clientX)];render()});
  brush.addEventListener('pointermove',function(e){if(!drag)return;var d=dayAt(e.clientX);if(d!==A[1]){A[1]=d;render()}});
  brush.addEventListener('pointerup',function(){drag=false});
  $$(r,'.ab-q button').forEach(function(b){b.addEventListener('click',function(){A=b.dataset.q==='all'?[0,D-1]:b.dataset.q==='week'?[9,15]:[13,13];render()})});
  render();
},
inv:function(r){
  var NS={'a-api':{c:'클러스터 A · Kubernetes',g:[['워크로드',[['Deployment','billing-api','정상'],['Pod','billing-api-7f9c · 3개','정상']]],['서비스 · 네트워크',[['Service','billing-api-svc','정상']]],['스토리지',[['PVC','billing-data','정상']]],['보안 · 권한',[['ConfigMap','billing-config','정상']]]]},
          'a-batch':{c:'클러스터 A · Kubernetes',g:[['워크로드',[['CronJob','billing-settle','정상'],['Pod','billing-settle-2911','확인 필요']]],['스토리지',[['PVC','batch-tmp','정상']]],['보안 · 권한',[['ConfigMap','batch-env','정상']]]]},
          'b-api':{c:'클러스터 B · OpenShift',g:[['워크로드',[['Deployment','billing-api','위험'],['Pod','billing-api-5d2a · 2개','위험']]],['서비스 · 네트워크',[['Service','billing-api','정상'],['Route','billing-api-route','정상']]],['보안 · 권한',[['ConfigMap','billing-config','정상']]]]}};
  var panel=$(r,'.ipanel'),cur=null,tab='rel';
  function st(s){return '<i class="sd '+(s==='정상'?'n':s==='위험'?'d':'w')+'"></i>'+s}
  function render(){var d=NS[cur],h='<p class="ipt">'+$(r,'.ins[data-ns="'+cur+'"]').textContent+'<span>'+d.c+'</span></p><div class="itabs">'+
    [['info','기본 정보'],['detail','상세'],['rel','연결 자원']].map(function(x){return '<button data-t="'+x[0]+'"'+(tab===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>';
    if(tab==='rel'){h+=d.g.map(function(g){return '<p class="igh">'+g[0]+'</p>'+g[1].map(function(x){return '<div class="iri"><b>'+x[0]+'</b><span>'+x[1]+'</span><em>'+st(x[2])+'</em></div>'}).join('')}).join('')}
    else if(tab==='info'){h+='<div class="iri"><b>네임스페이스</b><span>'+$(r,'.ins[data-ns="'+cur+'"]').textContent+'</span></div><div class="iri"><b>클러스터</b><span>'+d.c+'</span></div><div class="iri"><b>업무 라벨</b><span>workspace=billing</span></div>'}
    else{h+='<p class="iempty s">라벨, 어노테이션, 리소스 쿼터</p>'}
    panel.innerHTML=h;$$(panel,'.itabs button').forEach(function(b){b.addEventListener('click',function(){tab=b.dataset.t;render()})})}
  $$(r,'.ins').forEach(function(b){b.addEventListener('click',function(){$$(r,'.ins').forEach(function(x){x.classList.toggle('on',x===b)});cur=b.dataset.ns;tab='rel';render();flash(panel)})});
},
bill:function(r){
  var rows=[['11-01',96.4,380.2,24],['11-02',101.8,392.6,24],['11-03',58.3,214.9,14],['11-04',99.1,388.0,24]];
  var tb=$(r,'tbody'),tot=0;
  tb.innerHTML=rows.map(function(x,i){var raw=x[1]*25+x[2]*4,fl=Math.floor(raw/10)*10;tot+=fl;
    return '<tr><td>'+x[0]+(x[3]<24?' <em class="part">부분 관측 '+x[3]+'시간</em>':'')+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td><td class="r">'+won(fl)+'</td><td><button class="calc" data-i="'+i+'">계산 보기</button></td></tr>'+
    '<tr class="cx" hidden><td colspan="5"><div class="cxi"><span>CPU '+x[1]+'코어 · 시간 × 25원 = '+won(Math.round(x[1]*25*10)/10)+'</span><span>메모리 '+x[2]+'GiB · 시간 × 4원 = '+won(Math.round(x[2]*4*10)/10)+'</span><span>합계 '+won(Math.round(raw*10)/10)+' → 10원 미만 버림 <b>'+won(fl)+'</b></span>'+(x[3]<24?'<span class="pw">수집이 누락돼 관측된 '+x[3]+'시간만 계산했습니다. 최근 3일은 다시 계산해 늦게 들어온 데이터를 반영합니다.</span>':'')+'</div></td></tr>'}).join('');
  $(r,'.tot').textContent=won(tot);
  $$(r,'.calc').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('tr').nextElementSibling;c.hidden=!c.hidden;b.textContent=c.hidden?'계산 보기':'접기'})});
},
ai:function(r){
  var box=$(r,'.msgs');
  var A={read:'<p>지난주 vm-batch-03의 CPU 사용률은 평균 1%, 최대 2%입니다.</p><p class="tag ok">조회 · 즉시 응답</p>',
    idle:'<div class="rc"><p class="rch"><em>vSphere</em><b>vm-batch-03</b><span class="sd2">켜짐</span></p><p class="rcs">4 vCPU · 16 GiB · 클러스터 cl-prod</p><p class="rcd">최근 14일 CPU 최대 2%, 네트워크 0이라 유휴로 판정했습니다.</p><p class="rca">회수 가능 4 vCPU · 16 GiB · 권고 조치 삭제 검토</p><button class="rcb">자원 상세 보기</button></div><p class="tag ok">삭제 여부는 자원 상세 화면에서 사람이 정합니다</p>',
    del:'<p>여러 VM을 한꺼번에 지우는 일은 채팅에서 실행하지 않습니다. 가상 머신 목록에서 대상을 확인한 뒤 삭제해 주세요.</p><button class="rcb">가상 머신 목록으로 이동</button><p class="tag warn">삭제 · 일괄 변경 · 원래 화면으로 안내</p>',
    rep:'<div class="rc"><p class="rch"><b>리포트 생성</b></p><p class="rcs">대시보드 <u>VIOLA 모니터링</u> · 매주 <u>월요일</u> <u>09:00</u></p><p class="rcs">수신자 <span class="emp">생성 화면에서 선택</span></p><button class="rcb">생성 화면에서 확인하고 저장</button></div><p class="tag ok">원래 생성 화면이 있음 · 값을 채우고 저장은 사용자가</p>',
    other:'<div class="rc"><p class="rch"><b>승인 요청</b></p><p class="rcs">이 변경은 생성 화면이 없어 승인을 거쳐야 합니다.</p></div><p class="tag no">그 밖의 변경 · 승인 카드 · 첫 출시 범위에서 제외</p>'};
  /* 답에 붙은 버튼: 원래 화면으로 이어짐 */
  function tab(k,then){var t=r.closest('.frame').querySelector('.ft[data-t="'+k+'"]');if(!t)return;t.click();if(then)setTimeout(function(){then(r.closest('.frame').querySelector('.panel[data-p="'+k+'"]'))},60)}
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var t=b.textContent;
    if(t.indexOf('자원 상세')===0)return tab('ai-assistant:2');
    if(t.indexOf('생성 화면에서')===0)return tab('ai-assistant:1',function(p){['[data-v=d]','[data-v=r]','[data-x=next]'].forEach(function(q){var x=p.querySelector(q);if(x)x.click()})});
    if(t.indexOf('가상 머신 목록')===0){box.insertAdjacentHTML('beforeend','<div class="msg bot vmc"><p class="rch"><b>가상 머신 목록</b></p>'+['vm-batch-03','vm-test-07','vm-old-12'].map(function(n){return '<label><input type="checkbox"> '+n+'</label>'}).join('')+'<button class="rcb" data-vd="1" disabled>고른 가상 머신 삭제</button><p class="vmr">지울 대상은 여기서 직접 고릅니다.</p></div>');box.scrollTop=box.scrollHeight;return}
    if(b.dataset.vd){var c=b.closest('.vmc'),n=$$(c,'input:checked').length,m=$(c,'.vmr');
      if(b.dataset.vd==='1'){b.dataset.vd='2';b.textContent=n+'대 삭제 확인';m.textContent='되돌릴 수 없어 한 번 더 확인합니다.'}
      else{$$(c,'input:checked').forEach(function(x){x.closest('label').remove()});b.remove();m.textContent=n+'대를 삭제했습니다. AI가 아니라 사용자가 실행했습니다.'}}});
  box.addEventListener('change',function(e){var c=e.target.closest('.vmc');if(!c)return;var b=$(c,'[data-vd]'),n=$$(c,'input:checked').length;if(!b)return;b.disabled=!n;b.dataset.vd='1';b.textContent=n?'고른 '+n+'대 삭제':'고른 가상 머신 삭제'});
  function say(b){box.insertAdjacentHTML('beforeend','<div class="msg me">'+b.textContent+'</div><div class="msg bot">'+A[b.dataset.q]+'</div>');box.scrollTop=box.scrollHeight;
    $$(r,'.ai-r').forEach(function(x){var on=x.dataset.k.split(' ').indexOf(b.dataset.q)>=0;x.classList.toggle('on',on);if(on)flash(x)})}
  $$(r,'.chips button').forEach(function(b){b.addEventListener('click',function(){say(b)})});
  var f=$(r,'.chips button[data-q=read]');if(f)say(f);
  var ch=$(r,'.chips');if(ch&&!$(r,'.ai-in')){ch.insertAdjacentHTML('afterend','<form class="ai-in"><input placeholder="직접 써 보세요. 예) 디스크 많이 쓰는 VM 꺼 줘" maxlength="60"><button>보내기</button></form><p class="ai-inh">쓴 문장에서 어떤 말을 보고 네 갈래 중 어디로 보냈는지 함께 보여 줍니다.</p>');
    var fm=$(r,'.ai-in'),inp=$(fm,'input');
    var K=[['del',['지워','지우','삭제','없애','정리해','일괄','한꺼번에','전부 꺼','모두 꺼','꺼 줘','꺼줘','중지','재시작','재부팅']],['other',['바꿔','변경','수정','권한','규칙','열어','허용','늘려','줄여']],['rep',['리포트','보고서','만들어','생성','예약','보내 줘','보내줘']],['idle',['안 쓰는','안쓰는','유휴','놀고','남는','낭비']]];
    function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    fm.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t){inp.focus();return}var k='read',hit='';
      K.some(function(g){return g[1].some(function(w){if(t.indexOf(w)>=0){k=g[0];hit=w;return true}})});
      var why=hit?'‘'+esc(hit)+'’가 있어 ':'바꾸거나 만드는 말이 없어 ';
      var body=k==='read'?'<p>조회 요청으로 보고 채팅에서 바로 답합니다. 답은 내 역할 권한으로 볼 수 있는 자원 안에서만 찾습니다.</p><p class="tag ok">'+why+'조회 · 즉시 응답</p>':
        k==='idle'?A.idle.replace(/<p class="tag[^]*$/,'')+'<p class="tag ok">'+why+'유휴 자원 찾기로 분류. 삭제 여부는 자원 상세 화면에서 사람이 정합니다</p>':
        k==='del'?'<p>실행하는 요청이라 채팅에서 하지 않습니다. 대상이 있는 원래 화면에서 확인한 뒤 실행해 주세요.</p><p class="tag warn">'+why+'삭제 · 일괄 변경으로 분류</p>':
        k==='rep'?'<p>생성 화면이 있는 저장이라 값은 AI가 채우고, 저장은 생성 화면에서 사용자가 합니다. 누구에게 보낼지 같은 값은 비워 둡니다.</p><p class="tag ok">'+why+'생성 화면이 있는 저장으로 분류</p>':
        '<p>생성 화면이 없는 변경이라 승인을 거쳐야 합니다. 첫 출시에서는 받지 않고, 해당 메뉴로 안내합니다.</p><p class="tag no">'+why+'생성 화면이 없는 변경으로 분류</p>';
      box.insertAdjacentHTML('beforeend','<div class="msg me">'+esc(t)+'</div><div class="msg bot">'+body+'</div>');box.scrollTop=box.scrollHeight;inp.value='';
      $$(r,'.ai-r').forEach(function(x){var on=x.dataset.k.split(' ').indexOf(k)>=0;x.classList.toggle('on',on);if(on)flash(x)})})}
},
inc:function(r){
  var I=[{id:'#12',sev:'Critical',o:120,g:540,lim:120,owner:true,rec:false},{id:'#13',sev:'Major',o:510,g:520,lim:240,owner:false,rec:false},
    {id:'#14',sev:'Critical',o:610,g:615,lim:120,owner:false,rec:false},{id:'#15',sev:'Minor',o:180,g:200,lim:480,owner:false,rec:true},{id:'#16',sev:'Major',o:300,g:330,lim:240,owner:false,rec:false}];
  var B=['책임자 확인 필요','기한 초과','기한 임박','보고서 작성 필요','기한 내 진행 중'];
  var gb=seg(r,'basis',draw),gc=seg(r,'count',draw),rng=$(r,'.now');rng.addEventListener('input',draw);
  function draw(){var basis=gb(),cnt=gc(),now=+rng.value;$(r,'.nowv').textContent=fmt(now);
    var vis=I.filter(function(x){return x.g<=now}),counts=B.map(function(){return 0}),rows='';
    vis.forEach(function(x){var start=basis==='reg'?x.g:x.o,left=start+x.lim-now;
      var m=[x.owner,!x.rec&&left<0,!x.rec&&left>=0&&left<=60,x.rec,!x.rec&&left>60];
      var hit=m.map(function(v,i){return v?i:-1}).filter(function(i){return i>=0});
      if(cnt==='first')counts[hit[0]]++;else hit.forEach(function(i){counts[i]++});
      var dl=x.rec?'복구로 멈춤':left<0?'<b class="over">'+dur(left)+' 초과</b>':'<span>'+dur(left)+' 남음</span>';
      rows+='<tr><td><b>'+x.id+'</b></td><td>'+x.sev+'</td><td>'+fmt(x.o)+'</td><td>'+fmt(x.g)+'</td><td>'+dl+'</td><td>'+(cnt==='first'?B[hit[0]]:hit.map(function(i){return B[i]}).join(', '))+'</td></tr>'});
    $(r,'tbody').innerHTML=rows;
    var sum=counts.reduce(function(a,b){return a+b},0);
    $(r,'.buckets').innerHTML=B.map(function(b,i){return '<div class="bk'+(i<2&&counts[i]?' hot':'')+'"><span>'+b+'</span><b>'+counts[i]+'</b></div>'}).join('')+'<div class="bk sum'+(sum!==vis.length?' bad':'')+'"><span>묶음 합계 / 실제 장애</span><b>'+sum+' / '+vis.length+'</b></div>';
    var t12=I[0],left12=(basis==='reg'?t12.g:t12.o)+t12.lim-now;
    $(r,'.m-log').textContent=(basis==='reg'?'등록 시각부터 세면 #12는 '+(left12>=0?dur(left12)+' 남은 것으로':dur(left12)+' 초과로')+' 보입니다. 실제로는 02:00에 난 장애입니다.':'실제 발생 시각부터 세면 #12는 등록 때 이미 기한을 넘긴 장애로 맨 위에 옵니다.')+(sum!==vis.length?' 맞는 묶음마다 세면 합계가 실제 장애 수보다 많아집니다.':'')}
  draw();
},
pol:function(r){
  var R={'QUERYLIMIT-06':function(){return '최대 '+gl()+' 건 조회'},'QUERYLIMIT-09':function(){return gl()+' 건을 넘으면 조회하지 않음'}};
  var was='',gl=seg(r,'lim',function(){paint(was);was=gl();$$(r,'.pref').forEach(function(a){if(a.dataset.r!=='QUERYLIMIT-12')flash(a)});$(r,'.pres').innerHTML='<p>정책 한 곳만 바꿨는데 번호를 참조한 기획서 세 개가 모두 따라 바뀌었습니다.</p>'});
  function paint(o){$$(r,'.pref').forEach(function(a){var f=R[a.dataset.r];a.innerHTML='<code>'+a.dataset.r+'</code> '+(f?(o&&o!==gl()?'<del>'+o+' 건</del> ':'')+f():'<span class="miss">없는 번호</span>')})}
  paint();was=gl();
  $(r,'[data-act=check]').addEventListener('click',function(){var bad=$$(r,'.pref').filter(function(a){return !R[a.dataset.r]});var o=$(r,'.pres');
    if(bad.length){o.innerHTML='<p class="no">없는 규칙 번호를 가리킨 곳 '+bad.length+'건 · 기획서 3 · '+bad[0].dataset.r+'</p><button class="m-btn ghost fix">QUERYLIMIT-09로 고치기</button>';
      $(o,'.fix').addEventListener('click',function(){bad.forEach(function(a){a.dataset.r='QUERYLIMIT-09';a.parentNode.classList.remove('bad')});paint();sent(o,'다시 검사했습니다 · 없는 규칙 번호 0건')})}
    else sent(o,'없는 규칙 번호 0건')});
  function sent(o,t){o.innerHTML='<p class="ok">'+t+'</p><p>검토 요청을 보냈습니다. 작성자가 아닌 팀원이 통과 기준 세 가지를 해 봅니다.</p><button class="m-btn ghost" data-goto="ax:2">반영 전 리뷰 보기</button> <button class="m-btn ghost" data-rst="1">처음 상태로</button>';
    $(o,'[data-rst]').onclick=function(){var a=$$(r,'.pdx:last-child .pref').pop();a.dataset.r='QUERYLIMIT-12';a.parentNode.classList.add('bad');paint();o.innerHTML=''};
    $(o,'[data-goto]').onclick=function(){var t=r.closest('.frame').querySelector('.ft[data-t="ax:2"]');if(t)t.click()}}
},
ask:function(r){
  var A=[['모니터링 데이터 미수집 같은 원인을 설명','원인 설명',0],['클러스터 유형, 모니터링 도구 등 필요한 정보를 안내','필요한 정보 안내',0],["질문 '왜?'에 대한 정보를 찾을 수 없습니다.",'다시 정보 없음',1]];
  var o=$(r,'.x-ans');
  $$(r,'[data-a]').forEach(function(b){b.addEventListener('click',function(){var a=A[b.dataset.a];
    $$(r,'[data-a]').forEach(function(x){x.style.borderColor=x===b?'var(--c)':''});
    o.innerHTML='<div class="row"><span><b style="color:var(--ink)">AI</b> · '+a[0]+'</span><span class="x-sc'+(a[2]?' bad':'')+'">'+a[1]+'</span></div>'+(a[2]?'<p style="margin:8px 0 0;font-size:12.5px">짧게 되물으면 ‘왜’를 질문으로 읽어 다시 ‘정보 없음’이 나왔습니다.</p>':'');flash(o);
    var tr=$(r,'.x-log tr[data-l="'+b.dataset.a+'"]');if(tr){tr.classList.add('done');var c=$(tr,'.x-lr');c.innerHTML='<span class="x-sc'+(a[2]?' bad':'')+'">'+a[1]+'</span>'}
    if($$(r,'.x-log tr.done').length===3)$(r,'.x-sum').hidden=false})});
},
idle:function(r){
  var P=[{age:60,stv:1,off:0,cpu:2,net:0},{age:5,stv:1,off:0,cpu:1,net:0},{age:60,stv:0,off:0,cpu:1,net:0},{age:90,stv:1,off:30,cpu:0,net:0},{age:60,stv:1,off:0,cpu:3,net:1}];
  var F=$(r,'.x-facts'),S,sg=$(r,'.seg[data-k="vm"]');
  /* 기준선(14일, 5%)을 막대 위에 표시 */
  var K=[['age','만든 지','일',90,14],['off','꺼져 있는 기간','일',30,14],['cpu','CPU 최대','%',20,5]];
  function rng(k){return '<label class="x-rg"><span>'+k[1]+'</span><b></b><i style="--m:'+k[4]/k[3]*100+'%"><input type="range" data-g="'+k[0]+'" min="0" max="'+k[3]+'" value="'+S[k[0]]+'" aria-label="'+k[1]+'"><small>'+k[4]+k[2]+'</small></i></label>'}
  function tgl(k,n){return '<div class="x-rg t"><span>'+n+'</span><button data-tg="'+k+'" aria-pressed="'+!!S[k]+'">'+(S[k]?'있음':'없음')+'</button></div>'}
  function run(i){S=JSON.parse(JSON.stringify(P[i]));F.innerHTML=K.map(rng).join('')+tgl('stv','상태값')+tgl('net','네트워크 사용');judge()}
  function judge(){
    $$(F,'[data-g]').forEach(function(x){var k=x.dataset.g;x.closest('.x-rg').querySelector('b').textContent=k==='off'&&!S.off?'켜져 있음':S[k]+(k==='cpu'?'%':'일')});
    $$(F,'[data-tg]').forEach(function(x){x.textContent=S[x.dataset.tg]?'있음':'없음';x.setAttribute('aria-pressed',!!S[x.dataset.tg])});
    var stage,res,cls='',why;
    if(S.age<14){stage=1;res='보류';why='만든 지 '+S.age+'일이라 아직 판정하지 않습니다. 14일이 되면 다시 봅니다.'}
    else if(!S.stv){stage=1;res='제외';why='켜졌는지 꺼졌는지 알 수 없어 판정에서 뺍니다.'}
    else if(S.off>14){stage=2;res='장기 미사용';cls='y';why='14일 넘게 꺼져 있습니다. CPU와 네트워크는 보지 않습니다.'}
    else if(S.cpu<5){stage=3;res=S.net?'네트워크 있음 · 유휴 의심':'네트워크 없음 · 유휴 확정';cls=S.net?'y':'r';why=S.net?'CPU는 낮지만 네트워크로 일하고 있을 수 있어 사람이 한 번 더 확인합니다.':'CPU도 낮고 네트워크도 쓰지 않아 회수 후보로 알립니다. 삭제는 사람이 합니다.'}
    else{stage=3;res='유휴 아님';why='CPU를 5% 이상 쓴 적이 있어 일하고 있는 VM으로 봅니다.'}
    $$(r,'.x-st').forEach(function(e){var n=+e.dataset.s,x=$(e,'.x-res');e.className='x-st '+(n<stage?'pass':n===stage?'hit':'skip');x.className='x-res';x.textContent=n<stage?'통과':n===stage?res:'가지 않음';if(n===stage&&cls)x.classList.add(cls)});
    $(r,'.x-wy').textContent=why;
  }
  function own(){$$(sg,'button').forEach(function(b){b.classList.remove('on')})}
  F.addEventListener('input',function(e){var k=e.target.dataset.g;if(k){S[k]=+e.target.value;own();judge()}});
  F.addEventListener('click',function(e){var b=e.target.closest('[data-tg]');if(b){S[b.dataset.tg]=S[b.dataset.tg]?0:1;own();judge()}});
  seg(r,'vm',function(v){run(+v)});run(0);
},
gen:function(r){
  var flow=$(r,'.x-flow'),pane=$(r,'.x-pane'),mode='d',st=0,res=null,rcp=[];
  var W=[['CPU 사용률','라인 차트 · %'],['메모리 사용률','라인 차트 · %'],['네트워크 수신 속도','영역 차트 · Bps'],['가동 인스턴스','스코어 · 개']];
  var R=['OpenStack 인스턴스','Kubernetes 파드','Viola Kubernetes 파드','vSphere 가상머신'];
  /* 추천 레이아웃 다섯 가지: 이름, 쓰는 때 */
  var ly=0,LY=[['양식형','처음 만들 때. 요약, 상위, 추이를 한 번에 봅니다.'],['요약형','한눈에 볼 때. 핵심 숫자만 모읍니다.'],['추이형','언제부터 변했는지 볼 때. 그래프를 넓게 폅니다.'],['순위형','많이 쓰는 자원을 찾을 때. 높은 순서로 세웁니다.'],['상태판형','관제실 화면. 게이지와 숫자를 크게 봅니다.']];
  var V=[['62%',62,[40,44,38,47,52,49,58,71,66,62]],['71%',71,[63,64,66,65,68,67,70,69,72,71]],['184Mbps',58,[30,42,36,55,48,70,52,64,49,58]],['12개',0,[11,11,12,12,12,10,11,12,12,12]]],N=['web-01','order-02','batch-03'];
  function tile(i,k){var v=V[i],t=W[i][0],b;
    if(k==='num')b='<strong>'+v[0]+'</strong>';
    if(k==='line'){var p=v[2].map(function(y,j){return j*200/9+','+(52-y*.5)});if(i===3)p=v[2].map(function(y,j){return j*200/9+','+(52-y*3)});b='<svg viewBox="0 0 200 54" preserveAspectRatio="none" aria-hidden="true">'+(i===2?'<polygon points="0,54 '+p.join(' ')+' 200,54" fill="#2b62e3" opacity=".16"/>':'')+'<polyline points="'+p.join(' ')+'" fill="none" stroke="#2b62e3" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><small>지금 '+v[0]+'</small>'}
    if(k==='rank')b=i===3?'<strong>'+v[0]+'</strong>':'<ol>'+N.map(function(n,j){var x=Math.round((v[1]+18)*(1-j*.24));return '<li><span>'+n+'</span><i><u style="width:'+Math.min(100,x)+'%"></u></i></li>'}).join('')+'</ol>';
    if(k==='gauge')b=i>1?'<strong>'+v[0]+'</strong>':'<svg class="g" viewBox="0 0 100 54" aria-hidden="true"><path d="M10 50a40 40 0 0 1 80 0" fill="none" stroke="#e4e8ee" stroke-width="12"/><path d="M10 50a40 40 0 0 1 80 0" fill="none" stroke="#2b62e3" stroke-width="12" pathLength="100" stroke-dasharray="'+v[1]+' 100"/><text x="50" y="48" text-anchor="middle">'+v[0]+'</text></svg>';
    return '<div class="gp-t gk-'+k+'"><b>'+t+'</b>'+b+'</div>'}
  function prev(){var on=$$(pane,'[data-w]').filter(function(x){return x.checked}).map(function(x){return +x.dataset.w}),g=$(pane,'.gpv');
    $$(pane,'[data-ly]').forEach(function(b){var o=+b.dataset.ly===ly;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});$(pane,'.gp-u').textContent=LY[ly][1];
    function all(k){return on.map(function(i){return tile(i,k)}).join('')}
    g.className='gpv l'+ly;g.innerHTML=!on.length?'<p>남긴 위젯이 없습니다.</p>':ly===0?all('num')+tile(on[0],'rank')+tile(on[on.length>1?1:0],'line'):all(['','num','line','rank','gauge'][ly])}
  pane.addEventListener('change',function(e){if(e.target.dataset.w!=null)prev()});
  function F(a){flow.innerHTML=a.map(function(t,i){return '<span class="'+(i<st?'done':i===st?'on':'')+'">'+(i+1)+'. '+t+'</span>'}).join('')}
  function draw(){
    if(mode==='d'){F(['되묻기','구성안','미리보기']);
      if(st===0)pane.innerHTML='<div class="msg me" style="margin-left:auto;margin-bottom:10px">CPU·메모리 사용률 보는 대시보드 만들어줘</div><p style="font-weight:650;margin:0 0 8px">어느 리소스를 기준으로 구성할까요?</p><div class="x-opt">'+R.map(function(x,i){return '<button data-r="'+i+'">'+x+'</button>'}).join('')+'</div>';
      if(st===1)pane.innerHTML='<p style="margin:0 0 6px">위젯 4개를 추천했습니다. <b>미리보기</b>에서 실제 데이터로 확인하고 만들 위젯을 골라 주세요.</p><p style="font-size:12.5px;color:var(--soft);margin:0">'+R[res]+' · 공급자 전체 · 상위 10개</p><div class="x-wl">'+W.map(function(w){return '<label>'+w[0]+' <small>'+w[1]+'</small></label>'}).join('')+'</div><ul class="x-why"><li>네트워크 수신 속도: 양을 나타내는 값이라 영역 차트로 제안했습니다.</li><li>가동 인스턴스: 개수를 세는 값이라 스코어로 제안했습니다.</li><li>조회 기간은 대시보드 공통 설정을 따릅니다.</li></ul><div class="x-btns"><button class="m-btn ghost" data-x="back">재구성</button><button class="m-btn" data-x="next">미리보기</button></div>';
      if(st===2){pane.innerHTML='<p style="margin:0 0 6px;font-weight:650">대시보드 미리보기</p><p style="font-size:12.5px;color:var(--soft);margin:0">레이아웃을 고르고, 만들 위젯만 남기세요. 고른 대로 아래에 바로 보입니다.</p><div class="gp-l" role="group" aria-label="추천 레이아웃">'+LY.map(function(l,i){return '<button data-ly="'+i+'">'+l[0]+'</button>'}).join('')+'</div><p class="gp-u"></p><div class="gp-w">'+W.map(function(w,i){return '<label><input type="checkbox" checked data-w="'+i+'"> '+w[0]+'</label>'}).join('')+'</div><div class="gpv"></div><div class="x-btns"><button class="m-btn ghost" data-x="back">취소</button><button class="m-btn" data-x="make">이 구성으로 생성</button></div><p class="x-msg"></p>';prev()}
    }else{F(['채팅 초안','생성 화면']);
      if(st===0)pane.innerHTML='<div class="msg me" style="margin-left:auto;margin-bottom:10px">Viola 모니터링 대시보드 매주 월요일에 리포트로 받고 싶어</div><div class="rc"><p style="margin:0 0 6px;font-weight:650">리포트 초안 <span class="x-ai">AI</span></p><div class="x-f"><div class="fr"><span>✓ 리포트 이름</span><span>viola dashboard 주간 리포트</span></div><div class="fr"><span>✓ 대시보드</span><span>viola dashboard</span></div><div class="fr"><span>✓ 조회 기간</span><span>최근 7일</span></div><div class="fr"><span>✓ 발송 주기</span><span>매주 월요일 09:00</span></div><div class="fr"><span>수신자</span><span style="color:#9a6b00">미지정</span></div></div><p style="font-size:12.5px;color:#9a6b00;margin:8px 0 0">수신자는 사용자 검색이 필요해 생성 화면에서 고릅니다.</p><div class="x-btns"><button class="m-btn" data-x="next">리포트 생성 화면 열기 →</button></div></div>';
      if(st===1)pane.innerHTML='<p style="margin:0 0 10px;font-weight:650">새 리포트 생성</p><div class="x-f">'+[['리포트명','viola dashboard 주간 리포트'],['대시보드','viola dashboard'],['조회 기간','최근 1주일'],['발송 주기','매주 · 월 · 오전 09:00']].map(function(f){return '<div class="fr"><span>'+f[0]+'<span class="x-ai">AI 채움</span></span><span class="fv">'+f[1]+'</span></div>'}).join('')+'<div class="fr"><span>수신자 *</span><div class="x-rc chips">'+['운영팀 담당자 1','운영팀 담당자 2','인프라팀 담당자'].map(function(n,i){return '<button data-u="'+i+'" class="'+(rcp.indexOf(i)>=0?'on':'')+'">'+n+'</button>'}).join('')+'</div></div></div><div class="x-btns"><button class="m-btn ghost" data-x="back">이전</button><button class="m-btn" data-x="save">저장</button></div><p class="x-msg"></p>';
    }
  }
  pane.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.r!=null){res=+b.dataset.r;st=1;draw();return}
    if(b.dataset.ly!=null){ly=+b.dataset.ly;prev();return}
    if(b.dataset.u!=null){var u=+b.dataset.u,k=rcp.indexOf(u);k<0?rcp.push(u):rcp.splice(k,1);b.classList.toggle('on');return}
    var x=b.dataset.x,m=$(pane,'.x-msg');
    if(x==='back'){st=Math.max(0,st-1);draw()}
    if(x==='next'){st++;draw()}
    if(x==='make'){var n=$$(pane,'[data-w]:checked').length;m.className='x-msg '+(n?'ok':'no');m.textContent=n?LY[ly][0]+' 레이아웃에 위젯 '+n+'개를 놓아 대시보드를 만들었습니다. 저장은 사용자가 고른 구성으로만 됩니다.':'위젯을 하나 이상 골라 주세요.'}
    if(x==='save'){m.className='x-msg '+(rcp.length?'ok':'no');m.textContent=rcp.length?'저장했습니다. 수신자 '+rcp.length+'명은 사용자가 직접 골랐습니다.':'수신자를 한 명 이상 추가해 주세요. AI는 수신자를 채우지 않습니다.'}
  });
  seg(r,'gk',function(v){mode=v;st=0;res=null;rcp=[];draw()});
  draw();
},
duty:function(r){
  var D=[['표준 운영 절차 이력','요청, 승인, 실행과 변경 이력 자동 기록','has',['pub','fin']],['모니터링 자동화와 경보','여러 플랫폼 자원 감시와 경보','has',['pub','fin','pri']],['접근과 작업 기록 보존','감사 로그, 접속 로그, 역할 권한','has',['pub','fin']],['24시간 관제와 장애 조치 결과','인시던트 등록과 처리 이력, 관제 보고 형식','part',['pub','fin']],['클라우드 이용 정보 보고','이용 현황과 변경 이력을 보고 자료로','part',['pub']],['시스템 등급 분류','자원과 시스템에 등급 지정','none',['pub']],['등급별 복구 목표와 이중화','등급별 재해 복구 구성과 목표 준수 현황','none',['pub','fin']],['훈련 기록과 결과 보고','훈련 계획, 실제 복구 시간, 목표 대비 결과서','none',['pub','fin']]];
  var L={has:'있음',part:'일부',none:'없음'},g='pub',f='all',tb=$(r,'tbody'),m=$(r,'.x-msg');
  function draw(){tb.innerHTML=D.map(function(d){var na=d[3].indexOf(g)<0;return '<tr class="'+(na||f!=='all'&&d[2]!==f?'dim':'')+'"><td>'+(d[2]==='none'?'<b>'+d[0]+'</b>':d[0])+'</td><td>'+d[1]+'</td><td>'+(na?'<span class="x-pill">해당 없음</span>':'<span class="x-pill '+d[2]+'">'+L[d[2]]+'</span>')+'</td></tr>'}).join('');
    if(g==='pri'){m.textContent='민간의 구매 이유는 의무 대신 비용과 VMware 전환 부담입니다.'}
    else{var c={has:0,part:0,none:0};D.forEach(function(d){if(d[3].indexOf(g)>=0)c[d[2]]++});m.textContent='있음 '+c.has+' · 일부 '+c.part+' · 없음 '+c.none+(g==='pub'?'. 없는 세 줄이 모두 등급, 복구, 훈련의 증빙입니다.':'. 없는 두 줄은 복구 목표와 훈련 기록입니다.')}}
  $$(r,'.x-seg3 button').forEach(function(b){b.addEventListener('click',function(){$$(r,'.x-seg3 button').forEach(function(x){x.classList.toggle('on',x===b)});g=b.dataset.g;draw()})});
  seg(r,'df',function(v){f=v;draw()});draw();
},
dir:function(r){
  var D=[['등급 운영과 증빙',3,3,3,'중심','core'],['VMware 전환 지원',3,2,2,'입구',''],['비용 관리',3,1,1,'보강',''],['AI · GPU 운영',2,2,1,'3단계',''],['범용 통합 콘솔',1,1,0,'후순위','stop']];
  var T=['없음','낮음','중간','높음'],tb=$(r,'tbody'),mt=$(r,'.x-dmet');
  var N={'중심':'세 기준 모두 높음. 중심 방향으로 정했습니다.','입구':'판단 · 입구','보강':'판단 · 보강','3단계':'판단 · 3단계에서 다룸','후순위':'경쟁 빈칸 없음. 범용 통합 콘솔은 후순위로 둡니다.'};
  tb.innerHTML=D.map(function(d,i){return '<tr data-i="'+i+'"><td>'+d[0]+'</td><td><span class="x-pill '+d[5]+'">'+d[4]+'</span></td></tr>'}).join('');
  function pick(i){var d=D[i];$$(tb,'tr').forEach(function(t){t.classList.toggle('pick',+t.dataset.i===i)});
    mt.innerHTML=[['살 이유',d[1]],['콘솔로 불가',d[2]],['경쟁 빈칸',d[3]]].map(function(x){return '<div>'+x[0]+'<b>'+T[x[1]]+'</b><div class="x-mb"><i style="width:'+(x[1]/3*100)+'%"></i></div></div>'}).join('')+'<p class="ihint" style="grid-column:1/-1;margin:2px 0 0">'+N[d[4]]+'</p>';
    $(r,'.arr').style.opacity=i===0?1:.15}
  $$(tb,'tr').forEach(function(t){t.addEventListener('click',function(){pick(+t.dataset.i)})});pick(0);
},
plan:function(r){
  var pc=$$(r,'.x-pc');
  function upd(){for(var i=0;i<2;i++){var g=$$(pc[i],'input'),ok=g.every(function(x){return x.checked})&&!pc[i].classList.contains('lock');
      $(pc[i],'.ok').hidden=!ok;pc[i+1].classList.toggle('lock',!ok);$$(pc[i+1],'input').forEach(function(x){x.disabled=!ok;if(!ok)x.checked=false})}}
  $$(r,'input').forEach(function(x){x.addEventListener('change',upd)});upd();
}
};
document.querySelectorAll('.mock').forEach(function(m){try{init[m.dataset.mock](m)}catch(e){console.error(e)}});
})();

/* 인시던트 재현 프로토타입 · PDF 캡처 기준 */
(function(){
var NOW=Date.parse('2026-09-09T15:40:00+09:00'),T0=NOW,H=3600e3,M=60e3;
var LIM={Critical:2,Major:4,Minor:8};
function inc(id,t,sev,st,owner,dl,extra,done){return {id:id,t:t,sev:sev,st:st,owner:owner,dl:dl,extra:extra||'',done:done||null,log:[]}}
// dl: 처리 기한까지 남은 분(음수면 초과) · 캡처의 표시값 그대로
var DATA=[
 inc('INC-1318','NFS 마운트 간헐 끊김 · nfs-share','Minor','조치 중','운영자 A',-(7*24*60+60)),
 inc('INC-1304','API 응답 지연 · prd-payment-api','Critical','조치 중','송지혜',-(14*60)),
 inc('INC-1302','커넥션 풀 포화 · prd-order-svc','Major','조치 준비','송지혜',-(8*60)),
 inc('INC-1315','ERROR 로그 반복 · auth-svc','Major','조치 중','송지혜',-(7*60+58)),
 inc('INC-1301','호스트 스토리지 경로 손실','Critical','조치 중','운영자 B',-(60+22)),
 inc('INC-1309','결제 배치 실패 · 카드사 응답 없음','Critical','조치 중','운영자 C',25),
 inc('INC-1306','인증 서비스 응답 지연','Major','조치 준비','운영자 D',58),
 inc('INC-1300','API 응답 지연 · prd-payment-api','Critical','조치 준비','송지혜',80),
 inc('INC-1310','커넥션 풀 포화 · prd-cart-svc','Major','조치 준비','송지혜',7*60+35),
 inc('INC-1307','노드 메모리 부족 · node-pool-b','Minor','조치 중','송지혜',7*60+50,'장애 아님 확인 필요'),
 inc('INC-1305','DB 복제 지연 12분','Critical','처리 완료','운영자 B',0,'완료 확인 필요',{took:85,at:'2026-09-09 12:35:00'}),
 inc('INC-1303','로그 수집기 디스크 87%','Major','처리 완료','송지혜',0,'완료 확인 필요',{took:70,at:'2026-09-09 09:55:00'}),
 inc('INC-1308','쿠버네티스 인그레스 502 반복','Major','처리 완료','운영자 B',0,'보고서 작성 필요',{took:80,at:'2026-09-09 01:35:00'})];
DATA.forEach(function(d,i){d.order=i;d.deadline=NOW+d.dl*M;d.occ=d.deadline-LIM[d.sev]*H;
  if(d.done){d.occ=Date.parse(d.done.at.replace(' ','T')+'+09:00')-d.done.took*M}
  d.reg=d.occ+[15,40,25,30,22,10,20,12,18,35,22,30,16][i]*M;
  d.log=[{at:d.reg+5*M,who:d.owner,txt:'조치를 시작했습니다.'}]});
var x1301=DATA[4];x1301.detect='Alert 발생 내역에서 임계 초과를 확인했습니다.';
function dur(m){m=Math.round(Math.abs(m));var d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return [d?d+'일':'',h?h+'시간':'',mm?mm+'분':''].filter(Boolean).join(' ')||'0분'}
function p2(n){return (n<10?'0':'')+n}
function ts(t){var d=new Date(t+9*H);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate())+' '+p2(d.getUTCHours())+':'+p2(d.getUTCMinutes())}
function bucket(d){if(d.extra==='장애 아님 확인 필요')return 'notinc';if(d.extra==='완료 확인 필요')return 'confirm';if(d.extra==='보고서 작성 필요')return 'report';
  if(d.st==='처리 완료')return 'done';var left=(d.deadline-NOW)/M;return left<0?'over':left<=60?'soon':'ok'}
var BK=[['over','기한 초과','#d24b4b'],['soon','기한 임박','#e0932e'],['ok','기한 준수','#a9adb5'],['notinc','장애 아님 확인','#7d6bd1'],['report','보고서 작성','#2f6fe0'],['confirm','완료 확인','#7d6bd1']];
var SEVC={Critical:'#d24b4b',Major:'#d9862b',Minor:'#9aa0a8'};
var STC={'조치 준비':'prep','조치 중':'doing','처리 완료':'done','완료':'fin'};
var MENU=['Inventory','Monitoring','Cloud Log','Alert','Incident','Cost Explorer','Integration','Cloud Platform','Governance','System Activity','|','Service Catalog','Service Desk','Notifications','My Page'];
function shell(crumb,inner){return '<div class="cs"><aside class="cs-side"><div class="cs-brand"><span>CMP</span>Cloud Console</div>'+
  MENU.map(function(m){return m==='|'?'<hr>':'<a class="'+(m==='Incident'?'on':'')+(m==='Inventory'||m==='Cost Explorer'||m==='Integration'||m==='Cloud Platform'||m==='Governance'||m==='Service Catalog'||m==='Service Desk'||m==='My Page'?' dim':'')+'">'+m+'</a>'}).join('')+
  '</aside><main class="cs-main"><div class="cs-crumb">Admin Console / '+crumb+'</div>'+inner+'</main></div>'}

/* 시간을 보내면 묶음이 바뀐 장애를 알려 줌. 처음으로 돌리면 null */
function hm(t){return ts(t).slice(11)}
var BN={over:'기한 초과',soon:'기한 임박',ok:'기한 준수'};
function pass(m){if(!m){NOW=T0;return null}var b=DATA.map(bucket);NOW+=m*M;return DATA.filter(function(d,i){d.was=b[i];return bucket(d)!==b[i]})}
function moved(l){return !l?'':l.length?l.map(function(d){return d.id+' '+BN[d.was]+' → <b>'+BN[bucket(d)]+'</b>'}).join(', '):'묶음이 바뀐 장애는 없습니다. 남은 시간만 줄었습니다.'}
function clock(msg){var n=NOW-T0;return '<div class="x-tm"><span>시간 보내기</span><b>'+hm(NOW)+'</b><button data-tm="30">30분 뒤</button><button data-tm="60">1시간 뒤</button>'+(n?'<button data-tm="0">처음 시각으로</button>':'')+'<p role="status">'+(msg||'시간이 지나면 어떤 장애가 먼저 급해지는지 볼 수 있습니다.')+'</p></div>'}
window.IncidentKit={data:DATA,bk:BK,lim:LIM,bucket:bucket,dur:dur,hm:hm,ts:ts,now:function(){return NOW},pass:pass,moved:moved,clock:clock,finish:finish};
function finish(d){d.st='처리 완료';d.done={took:Math.round((NOW-d.occ)/M),at:ts(NOW)+':00'};d.extra='완료 확인 필요';d.log.push({at:NOW,who:d.owner,txt:'복구를 확인하고 처리 완료했습니다. 처리 기한이 멈춥니다.'})}
function App(root,opt){
  opt=opt||{};var S={tab:'list',sub:'now',chip:null,q:'',mine:false,sort:'prio',unit:'week',sel:null,modal:null,f:{},logOpen:false,more:false,flash:null,aq:'7',ast:'all'};
  function render(){var inner=S.sel?detail(S.sel):S.tab==='list'?list():stats();root.innerHTML=shell('Incident'+(S.sel?' / 상세':S.tab==='stats'?' / 통계':''),inner+modal());bind();bindX()}
  function head(){return '<div class="cs-head"><b>Incident</b><a data-tab="list" class="'+(S.tab==='list'&&!S.sel?'on':'')+'">목록</a><a data-tab="stats" class="'+(S.tab==='stats'?'on':'')+'">통계</a></div>'}
  function rows(){var r=DATA.filter(function(d){return (!S.chip||bucket(d)===S.chip)&&(!S.mine||d.owner==='송지혜')&&(!S.q||(d.id+d.t+d.owner).toLowerCase().indexOf(S.q.toLowerCase())>=0)});
    var sv={Critical:0,Major:1,Minor:2};
    r.sort(S.sort==='sev'?function(a,b){return sv[a.sev]-sv[b.sev]||a.order-b.order}:S.sort==='old'?function(a,b){return a.occ-b.occ}:function(a,b){return a.order-b.order});return r}
  function list(){
    var cnt={};BK.forEach(function(b){cnt[b[0]]=0});DATA.forEach(function(d){var k=bucket(d);if(cnt[k]!==undefined)cnt[k]++});
    var chip=function(b){return '<button class="cs-chip'+(S.chip===b[0]?' on':'')+'" data-chip="'+b[0]+'"><i style="background:'+b[2]+'"></i>'+b[1]+' <b>'+cnt[b[0]]+'</b></button>'};
    var r=rows(),span=S.unit==='day'?24*H:S.unit==='month'?30*24*H:S.unit==='all'?10*24*H:7*24*H,start=NOW-span*0.82,end=start+span;
    function x(t){return Math.max(0,Math.min(100,(t-start)/(end-start)*100))}
    var ticks='';for(var k=0;k<=6;k++){var t=start+span*k/6,d=new Date(t+9*H);ticks+='<span style="left:'+(k/6*100)+'%">'+(S.unit==='day'?p2(d.getUTCHours())+':00':(d.getUTCMonth()+1)+'/'+d.getUTCDate())+'</span>'}
    var body=r.map(function(d){var left=(d.deadline-NOW)/M,dl;
      if(d.done)dl='<span class="dl t">'+dur(d.done.took)+' 소요</span><small>처리 완료 '+d.done.at+'</small>';
      else dl='<span class="dl '+(left<0?'o':left<=60?'s':'t')+'">'+dur(left)+(left<0?' 초과':' 남음')+'</span>';
      var endT=d.done?d.occ+d.done.took*M:NOW,col=SEVC[d.sev];
      var bar='<i class="tb" style="left:'+x(d.occ)+'%;width:'+Math.max(.6,x(endT)-x(d.occ))+'%;background:'+col+(d.done?';opacity:.45':'')+'"></i><i class="tdl" style="left:'+x(d.deadline)+'%"></i>';
      return '<tr data-id="'+d.id+'"'+(S.flash===d.id||S.mv&&S.mv.indexOf(d.id)>=0?' class="x-new"':'')+'><td class="tt"><p><span class="iid">'+d.id+'</span> '+d.t+'</p><p class="mt2"><span class="sev"><i style="background:'+col+'"></i>'+d.sev+'</span><span class="st '+STC[d.st]+'">'+d.st+'</span>'+(d.extra?'<span class="xn">'+d.extra+'</span>':'')+'<span class="ow">'+d.owner+'</span></p></td><td class="tl">'+bar+'<span class="x-bt">실제 발생 '+ts(d.occ).slice(5)+' · 등록 '+ts(d.reg).slice(5)+' · 기한 '+ts(d.deadline).slice(5)+'</span></td><td class="dd">'+dl+'</td></tr>'}).join('');
    return head()+'<div class="cs-subtabs"><button class="'+(S.sub==='now'?'on':'')+'" data-sub="now">처리 현황 <b>'+DATA.filter(function(x){return x.st!=='완료'}).length+'</b></button><button class="'+(S.sub==='all'?'on':'')+'" data-sub="all">전체 조회 <b>'+(DATA.length+allData().length)+'</b></button></div>'+(S.toast&&S.sub==='now'?'<p class="x-toast">'+S.toast+'</p>':'')+
      (S.sub==='all'?allView():
      (opt.after?'':clock(S.tmsg))+'<div class="cs-card"><div class="cs-chips"><span class="clb">처리 기한</span>'+BK.slice(0,3).map(chip).join('')+'<span class="sep"></span><span class="clb">확인 필요</span>'+BK.slice(3).map(chip).join('')+
      '<span class="unit"><span class="clb">단위</span>'+[['all','전체'],['day','일'],['week','주'],['month','월']].map(function(u){return '<button data-unit="'+u[0]+'" class="'+(S.unit===u[0]?'on':'')+'">'+u[1]+'</button>'}).join('')+'</span></div>'+
      '<div class="cs-tools"><input class="cs-q" placeholder="항목 이름 또는 값을 입력해 주세요." value="'+S.q+'"><span class="n">'+r.length+'건</span><button class="cs-tg'+(S.mine?' on':'')+'" data-mine="1">내 담당만 보기</button>'+
      '<span class="seg2">'+[['prio','우선 처리순'],['sev','심각도순'],['old','오래된순']].map(function(s){return '<button data-sort="'+s[0]+'" class="'+(S.sort===s[0]?'on':'')+'">'+s[1]+'</button>'}).join('')+'</span><span class="sp"></span><button class="cs-pri" data-x="reg">+ 인시던트 등록</button></div>'+
      '<table class="cs-tbl"><thead><tr><th>제목</th><th class="tl"><div class="ticks">'+ticks+'<em style="left:'+x(NOW)+'%">지금</em></div></th><th>처리 기한</th></tr></thead><tbody>'+(body||'<tr><td colspan="3" class="cs-empty">조건에 맞는 인시던트가 없습니다.</td></tr>')+'</tbody></table>'+
      '<div class="nowline" style="--x:'+x(NOW)+'"></div></div>')}
  function stepper(d){var s=['조치 준비','조치 중','처리 완료','완료'],i=s.indexOf(d.st);return '<div class="cs-steps">'+s.map(function(n,k){return '<span class="'+(k<i?'pass':k===i?'cur':'')+'"><i>'+(k<i?'✓':k+1)+'</i>'+n+'</span>'}).join('<b></b>')+'</div>'}
  function detail(id){var d=DATA.filter(function(x){return x.id===id})[0],left=(d.deadline-NOW)/M;
    var acts=d.st==='조치 준비'?'<button class="cs-pri" data-act="start">조치 시작</button><button class="cs-btn" data-act="log">조치 기록 추가</button>':
      d.st==='조치 중'?'<button class="cs-btn" data-act="log">조치 기록 추가</button><button class="cs-pri" data-act="finish">처리 완료</button>':d.st==='처리 완료'?(d.extra==='보고서 작성 필요'?'<button class="cs-pri" data-x="report">보고서 작성</button>':'<button class="cs-pri" data-x="confirm">완료 확인 · 책임자</button>')+'<button class="cs-btn" data-act="log">조치 기록 추가</button>':'<span class="x-fin">완료된 인시던트입니다. 기록만 볼 수 있습니다.</span>';
    var over=d.done?d.done.took-LIM[d.sev]*60:0;var dlv=d.done?'<span class="dl '+(over>0?'o':'t')+'">'+dur(d.done.took)+' 소요'+(over>0?' · 기한 '+dur(over)+' 넘겨 복구':' · 기한 안에 복구')+'</span>':'<span class="dl '+(left<0?'o':left<=60?'s':'t')+'">'+dur(left)+(left<0?' 초과':' 남음')+'</span>';
    return head()+'<a class="cs-back" data-back="1">‹ 인시던트 목록</a><div class="cs-card"><h4 class="cs-ttl"><span>'+d.id+'</span> '+d.t+'</h4>'+stepper(d)+'<div class="cs-acts">'+acts+(d.st!=='완료'?'<button class="cs-btn" data-x="edit">수정</button><span class="x-mw"><button class="cs-btn" data-x="more">···</button>'+(S.more?'<span class="x-menu"><button data-x="notinc">장애 아님으로 종결 요청</button><button data-x="copy">링크 복사</button></span>':'')+'</span>':'')+'</div>'+nextHint(d)+'</div>'+
      '<div class="cs-card c-dl"><h5>처리 기한</h5><dl class="cs-dl"><dt>기한 일시</dt><dd>'+ts(d.deadline)+'</dd><dt>남은 시간</dt><dd>'+dlv+'</dd><dt>기준</dt><dd>'+d.sev+' 기본 '+LIM[d.sev]+'시간 · 실제 발생 '+ts(d.occ)+'부터</dd></dl><div class="cs-bar"><i style="width:'+(d.done?100:Math.min(100,Math.max(4,(NOW-d.occ)/(d.deadline-d.occ)*100)))+'%;background:'+(left<0&&!d.done?'#d24b4b':'#7aa7f0')+'"></i></div></div>'+
      '<div class="cs-card c-info"><h5>기본 정보</h5><dl class="cs-dl"><dt>처리 상태</dt><dd><span class="st '+STC[d.st]+'">'+d.st+'</span></dd><dt>심각도</dt><dd style="color:'+SEVC[d.sev]+'">● '+d.sev+'</dd><dt>책임자</dt><dd>운영자 B</dd><dt>담당자</dt><dd>'+d.owner+'</dd><dt>감지 유형</dt><dd>'+(d.detect||'Alert 발생 내역에서 확인했습니다.')+'</dd><dt>등록 일시</dt><dd>'+ts(d.reg)+'</dd></dl></div>'+
      '<div class="cs-card x-logc"><h5>조치 기록 <small>'+d.log.length+'</small></h5>'+(S.logOpen?'<div class="x-logf"><textarea placeholder="무엇을 확인했고 무엇을 했는지 적어 주세요. 예) 커넥션 풀 최대값을 50에서 80으로 올림">'+(S.f.log||'')+'</textarea><div><button class="cs-btn" data-x="logcancel">취소</button><button class="cs-pri" data-x="logsave">기록 저장</button></div></div>':'')+'<ul class="cs-log">'+d.log.slice().reverse().map(function(l){return '<li><b>'+ts(l.at).slice(5)+'</b><span>'+l.who+'</span><p>'+l.txt+'</p></li>'}).join('')+'</ul></div>'}
  function stats(){var bars=function(v,c,mx){return '<div class="sbars">'+v.map(function(x){return '<i style="height:'+(x/mx*100)+'%;background:'+(c||'#2f6fe0')+'"></i>'}).join('')+'</div><div class="sax"><span>09/03</span><span>09/09</span></div>'};
    var tip=function(t){return '<em class="tip" title="'+t+'">i</em>'};
    var occ=[2,3,0,1,2,4,8],fin=[2,2,1,1,2,1,3],open=[1,2,1,1,1,5,10];
    return head()+'<div class="cs-card cs-filters"><span class="cs-in">2026. 09. 03. ~ 2026. 09. 09.</span><span class="cs-in">심각도 전체 ▾</span><span class="cs-in">플랫폼 전체 ▾</span></div>'+
      '<div class="cs-card"><h5>처리 성과</h5><div class="kpis">'+
      '<div><p>평균 처리 시간(MTTR)'+tip('실제 발생부터 처리 완료까지. 장애 아님으로 종결한 건은 뺌')+'</p><b>3시간 5분</b><dl><dt>처리 완료</dt><dd>12건</dd><dt>최장</dt><dd>16시간 15분</dd></dl>'+bars([.3,1,4,.2,.3,.3,.3],null,4)+'</div>'+
      '<div><p>처리 완료 목표 준수율'+tip('심각도별 처리 기한 안에 처리 완료한 비율')+'</p><b>92<small>%</small></b><dl><dt>기한 초과</dt><dd class="o">1건</dd><dt>대상</dt><dd>12건</dd></dl>'+bars([1,.5,1,1,1,1,1],null,1)+'</div>'+
      '<div><p>처리율'+tip('기간 안의 할 일 가운데 처리 완료한 비율')+'</p><b>55<small>%</small></b><dl><dt>할 일</dt><dd>22건</dd><dt>처리 완료</dt><dd>12건</dd></dl>'+bars([1,.75,.75,.75,1,.25,.6],null,1)+'</div></div></div>'+
      '<div class="cs-card"><h5>발생 · 처리 완료 · 미처리 추이 <small>일별 · 31일까지 일별, 넘으면 주별</small></h5><div class="kp2"><div><p>발생'+tip('기간 안에 실제 발생한 건')+'</p><b>21<small>건</small></b></div><div><p>처리 완료'+tip('기간 안에 처리 완료한 건')+'</p><b>12<small>건</small></b></div><div><p class="o">미처리'+tip('전날 미처리 + 발생 − 처리 완료')+'</p><b class="o">10<small>건</small></b></div></div>'+
      '<div class="dual">'+occ.map(function(v,i){return '<div><i class="up" style="height:'+v*9+'px"></i><i class="dn" style="height:'+fin[i]*9+'px"></i><span class="ol" style="bottom:'+(open[i]*6)+'px"></span><small>09/0'+(3+i)+'</small></div>'}).join('')+'</div><p class="cs-note">숫자를 눌러 목록으로 넘어가지 않습니다. 통계는 보는 화면, 처리는 목록입니다.</p></div>'}

  function nextHint(d){var t={'조치 준비':'다음 할 일: 담당자가 ‘조치 시작’을 누르면 조치 중으로 바뀝니다.','조치 중':'다음 할 일: 복구를 확인하면 ‘처리 완료’. 처리 기한은 이때 멈춥니다.','처리 완료':d.extra==='보고서 작성 필요'?'다음 할 일: 사후 보고서를 써야 완료할 수 있습니다.':'다음 할 일: 책임자가 복구 결과를 보고 ‘완료 확인’을 누릅니다.','완료':''}[d.st];return t?'<p class="x-next">'+t+'</p>':''}
  var SEVS=['Critical','Major','Minor'],OCC=[['now','지금 (15:40)',0],['m30','30분 전 (15:10)',30],['h3','3시간 전 (12:40)',180],['none','모름 · 비워 둠',0]];
  function hm(t){return ts(t).slice(11)}
  function preview(sev,occT){var dlT=occT+LIM[sev]*H,left=(dlT-NOW)/M,b=left<0?['기한 초과','o']:left<=60?['기한 임박','s']:['기한 준수','t'];
    return '<div class="x-pv"><p class="x-pvh">이렇게 계산됩니다</p><ol><li>시작 시각 <b>'+hm(occT)+'</b><small>'+(S.f.occ==='none'?'발생 시각을 모르면 등록 시각부터 셉니다':'등록 시각이 아니라 실제 발생 시각부터')+'</small></li><li>'+sev+' 기한 <b>'+LIM[sev]+'시간</b><small>심각도마다 정한 처리 기한</small></li><li>처리 기한 <b>'+hm(dlT)+'</b><span class="dl '+b[1]+'">'+dur(left)+(left<0?' 초과':' 남음')+'</span></li></ol><p class="x-pvb">'+(S.modal==='edit'?'저장하면 ‘'+b[0]+'’ 묶음으로 옮겨집니다. 다른 묶음에 같이 남지 않습니다.':'등록하면 ‘'+b[0]+'’ 묶음에 한 번만 들어갑니다.')+'</p></div>'}
  function occOf(k){var o=OCC.filter(function(x){return x[0]===k})[0]||OCC[0];return NOW-o[2]*M}
  function modal(){if(!S.modal)return '';var f=S.f,b='';
    if(S.modal==='reg'){f.sev=f.sev||'Critical';f.occ=f.occ||'h3';
      b='<h4>인시던트 등록</h4><label class="x-f"><span>제목<em>*</em></span><input data-f="t" value="'+(f.t||'')+'" placeholder="예) 결제 API 응답 지연 · prd-payment-api"></label>'+
      '<div class="x-f"><span>심각도<em>*</em></span><div class="x-seg">'+SEVS.map(function(v){return '<button data-fs="sev" data-v="'+v+'" class="'+(f.sev===v?'on':'')+'"><i style="background:'+SEVC[v]+'"></i>'+v+' · '+LIM[v]+'시간</button>'}).join('')+'</div></div>'+
      '<div class="x-f"><span>실제 발생 시각</span><div class="x-seg">'+OCC.map(function(o){return '<button data-fs="occ" data-v="'+o[0]+'" class="'+(f.occ===o[0]?'on':'')+'">'+o[1]+'</button>'}).join('')+'</div></div>'+
      '<label class="x-f"><span>담당자</span><select data-f="ow">'+['송지혜','운영자 A','운영자 B'].map(function(o){return '<option'+(f.ow===o?' selected':'')+'>'+o+'</option>'}).join('')+'</select></label>'+
      preview(f.sev,occOf(f.occ))+'<div class="x-ft">'+(f.err?'<span class="x-err">제목을 입력해 주세요.</span>':'')+'<button class="cs-btn" data-x="close">취소</button><button class="cs-pri" data-x="regsave">등록</button></div>'}
    if(S.modal==='edit'){var d=cur();f.sev=f.sev||d.sev;
      b='<h4>'+d.id+' 수정</h4><p class="x-sub">심각도를 바꾸면 처리 기한을 실제 발생 시각('+hm(d.occ)+') 기준으로 다시 계산합니다.</p><div class="x-f"><span>심각도</span><div class="x-seg">'+SEVS.map(function(v){return '<button data-fs="sev" data-v="'+v+'" class="'+(f.sev===v?'on':'')+'"><i style="background:'+SEVC[v]+'"></i>'+v+' · '+LIM[v]+'시간</button>'}).join('')+'</div></div>'+
      (d.st==='처리 완료'?'<p class="x-sub">처리 완료된 건이라 기한은 멈춰 있고, 소요 시간만 다시 판정합니다.</p>':preview(f.sev,d.occ))+'<div class="x-ft"><button class="cs-btn" data-x="close">취소</button><button class="cs-pri" data-x="editsave">저장</button></div>'}
    if(S.modal==='report'){var d2=cur();b='<h4>사후 보고서 · '+d2.id+'</h4><p class="x-sub">처리 완료 뒤 책임자가 확정합니다. 아래는 조치 기록에서 채운 초안입니다.</p><dl class="cs-dl x-rp"><dt>발생</dt><dd>'+ts(d2.occ)+'</dd><dt>처리 완료</dt><dd>'+(d2.done?d2.done.at.slice(0,16):'-')+'</dd><dt>소요</dt><dd>'+(d2.done?dur(d2.done.took):'-')+'</dd><dt>원인</dt><dd><input data-f="cause" value="'+(f.cause||'')+'" placeholder="예) 인그레스 컨트롤러 재시작 중 헬스 체크 실패"></dd><dt>재발 방지</dt><dd><input data-f="prev" value="'+(f.prev||'')+'" placeholder="예) 롤링 재시작 간격 늘림"></dd></dl><div class="x-ft">'+(f.err?'<span class="x-err">원인과 재발 방지를 채워야 확정할 수 있습니다.</span>':'')+'<button class="cs-btn" data-x="close">취소</button><button class="cs-pri" data-x="repsave">보고서 확정 · 완료</button></div>'}
    return '<div class="x-ov" data-x="ovl"><div class="x-md">'+b+'</div></div>'}
  function cur(){return DATA.filter(function(x){return x.id===S.sel})[0]}
  var ALL=null;function allData(){if(ALL)return ALL;ALL=[];var T=['DB 복제 지연','API 응답 지연','노드 디스크 부족','인증서 만료 임박','배치 실패','커넥션 풀 포화','로그 수집 지연','인그레스 502 반복','메모리 사용률 급증','스토리지 경로 손실','DNS 조회 실패','큐 적체'];
    for(var i=0;i<48;i++){var sev=SEVS[(i*7)%3],occ=NOW-((i+1)*14*H)-((i*37)%55)*M,took=Math.round(LIM[sev]*60*(.3+((i*13)%17)/10)),ni=(i%9===4);ALL.push({id:'INC-'+(1299-i),t:T[i%T.length]+' · '+['prd','stg','ops'][i%3]+'-'+['api','db','web','batch'][i%4],sev:sev,occ:occ,took:took,st:ni?'장애 아님 종결':'완료',ok:took<=LIM[sev]*60})}
    return ALL}
  function allView(){var lim=S.aq==='7'?7*24*H:30*24*H,rows=DATA.map(function(d){return {id:d.id,t:d.t,sev:d.sev,occ:d.occ,took:d.done?d.done.took:null,st:d.st,ok:d.done?d.done.took<=LIM[d.sev]*60:(d.deadline>=NOW),live:1}}).concat(allData()).filter(function(r){return NOW-r.occ<=lim&&(S.ast==='all'||(S.ast==='open'?r.live&&r.st!=='완료':S.ast==='fin'?r.st==='완료':r.st==='장애 아님 종결'))});
    var n=DATA.length+allData().length;
    return '<div class="cs-card"><div class="cs-tools"><span class="clb">실제 발생</span><span class="seg2">'+[['7','최근 7일'],['30','최근 30일']].map(function(x){return '<button data-aq="'+x[0]+'" class="'+(S.aq===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</span><span class="clb" style="margin-left:10px">상태</span><span class="seg2">'+[['all','전체'],['open','처리 중'],['fin','완료'],['ni','장애 아님']].map(function(x){return '<button data-ast="'+x[0]+'" class="'+(S.ast===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</span><span class="sp"></span><span class="n">'+rows.length+'건 / 전체 '+n+'건</span></div>'+
      '<table class="cs-tbl x-all"><thead><tr><th>ID · 제목</th><th>심각도</th><th>상태</th><th>실제 발생</th><th>처리 시간</th><th>기한</th></tr></thead><tbody>'+rows.map(function(r){return '<tr'+(r.live?' data-id="'+r.id+'"':' class="x-ro"')+'><td><span class="iid">'+r.id+'</span> '+r.t+'</td><td><span class="sev"><i style="background:'+SEVC[r.sev]+'"></i>'+r.sev+'</span></td><td>'+r.st+'</td><td>'+ts(r.occ).slice(5)+'</td><td>'+(r.took!=null?dur(r.took):'-')+'</td><td>'+(r.st==='장애 아님 종결'?'<span class="x-mu">제외</span>':r.ok?'<span class="dl t">준수</span>':'<span class="dl o">초과</span>')+'</td></tr>'}).join('')+'</tbody></table><p class="cs-note">종결된 건까지 실제 발생 시각 기준으로 찾습니다. 처리 중인 건을 누르면 상세로 갑니다. 장애 아님으로 종결한 건은 기한 준수율에서 뺍니다.</p></div>'}
  function bindX(){
    root.querySelectorAll('[data-x]').forEach(function(el){el.addEventListener('click',function(e){var k=el.dataset.x;if(k==='ovl'&&e.target!==el)return;var d=S.sel?cur():null;
      if(k==='reg'){S.modal='reg';S.f={}}
      else if(k==='edit'){S.modal='edit';S.f={};S.more=false}
      else if(k==='report'){S.modal='report';S.f={}}
      else if(k==='close'||k==='ovl'){S.modal=null}
      else if(k==='more'){S.more=!S.more}
      else if(k==='copy'){S.more=false}
      else if(k==='notinc'){d.extra='장애 아님 확인 필요';d.log.push({at:NOW,who:'송지혜',txt:'장애 아님으로 종결을 요청했습니다. 책임자가 확인하면 기한 준수율에서 빠집니다.'});S.more=false}
      else if(k==='confirm'){d.st='완료';d.extra='';d.log.push({at:NOW,who:'운영자 B',txt:'책임자가 복구 결과를 확인하고 완료했습니다.'})}
      else if(k==='logcancel'){S.logOpen=false}
      else if(k==='logsave'){var t=root.querySelector('.x-logf textarea').value.trim();if(!t){root.querySelector('.x-logf textarea').classList.add('bad');return}d.log.push({at:NOW,who:'송지혜',txt:t});S.logOpen=false}
      else if(k==='regsave'){if(!(S.f.t||'').trim()){S.f.err=1;render();return}var occT=occOf(S.f.occ),n={id:'INC-'+(1319+DATA.filter(function(x){return x.mine}).length),t:S.f.t.trim(),sev:S.f.sev,st:'조치 준비',owner:S.f.ow||'송지혜',extra:'',done:null,mine:1,occ:occT,deadline:occT+LIM[S.f.sev]*H,reg:NOW};var left=(n.deadline-NOW)/M;n.order=left<0?-1:left<=60?4.5:7.5;n.log=[{at:NOW,who:n.owner,txt:'인시던트를 등록했습니다.'+(S.f.occ==='none'?' 발생 시각을 몰라 등록 시각부터 기한을 셉니다.':'')}];DATA.push(n);S.modal=null;S.sub='now';S.chip=null;S.q='';S.flash=n.id;S.flashGo=1;var bk=left<0?'기한 초과':left<=60?'기한 임박':'기한 준수';S.toast=n.id+'를 등록했습니다. 처리 기한 '+hm(n.deadline)+' · ‘'+bk+'’ 묶음에 들어갔습니다.'}
      else if(k==='editsave'){var ns=S.f.sev;if(ns!==d.sev){d.log.push({at:NOW,who:'송지혜',txt:'심각도를 '+d.sev+'에서 '+ns+'(으)로 바꿨습니다. 처리 기한을 실제 발생 시각 기준으로 다시 계산했습니다.'});d.sev=ns;d.deadline=d.occ+LIM[ns]*H}S.modal=null}
      else if(k==='repsave'){if(!(S.f.cause||'').trim()||!(S.f.prev||'').trim()){S.f.err=1;render();return}d.st='완료';d.extra='';d.log.push({at:NOW,who:'운영자 B',txt:'사후 보고서를 확정했습니다. 원인: '+S.f.cause+' · 재발 방지: '+S.f.prev});S.modal=null}
      render()})});
    root.querySelectorAll('[data-fs]').forEach(function(b){b.onclick=function(){S.f[b.dataset.fs]=b.dataset.v;S.f.err=0;render()}});
    root.querySelectorAll('[data-f]').forEach(function(i){var h=function(){S.f[i.dataset.f]=i.value};i.oninput=h;i.onchange=h});
    var ta=root.querySelector('.x-logf textarea');if(ta)ta.oninput=function(){S.f.log=ta.value};
    root.querySelectorAll('[data-aq]').forEach(function(b){b.onclick=function(){S.aq=b.dataset.aq;render()}});
    root.querySelectorAll('[data-ast]').forEach(function(b){b.onclick=function(){S.ast=b.dataset.ast;render()}});
    var md=root.querySelector('.x-md');if(md){var sc2=root.parentElement;while(sc2&&sc2!==document.body&&!(sc2.scrollHeight>sc2.clientHeight+4&&/auto|scroll/.test(getComputedStyle(sc2).overflowY)))sc2=sc2.parentElement;var ov=md.parentNode,base=sc2&&sc2!==document.body?sc2.getBoundingClientRect().top:0,top=Math.max(0,base-ov.getBoundingClientRect().top)+16;md.style.marginTop=Math.max(0,top-56)+'px';var mr=md.getBoundingClientRect();if(mr.top<0||mr.bottom>innerHeight)md.scrollIntoView({block:'nearest'})}
    if(S.flash){var fl=S.flash,nr=root.querySelector('tr.x-new');if(nr&&S.flashGo){S.flashGo=0;var sc=nr.closest('.app-body')||nr.parentNode;while(sc&&sc!==document.body&&!(sc.scrollHeight>sc.clientHeight+4&&/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;if(sc&&sc!==document.body){var a=nr.getBoundingClientRect(),c=sc.getBoundingClientRect();if(a.top<c.top+60||a.bottom>c.bottom-20)sc.scrollTop+=a.top-c.top-120}}setTimeout(function(){if(S.flash===fl)S.flash=null},2500)}
  }
  function bind(){
    root.querySelectorAll('[data-tab]').forEach(function(a){a.onclick=function(){S.tab=a.dataset.tab;S.sel=null;render()}});
    root.querySelectorAll('[data-sub]').forEach(function(a){a.onclick=function(){S.sub=a.dataset.sub;render()}});
    root.querySelectorAll('[data-tm]').forEach(function(a){a.onclick=function(){var l=pass(+a.dataset.tm);S.mv=(l||[]).map(function(d){return d.id});S.tmsg=moved(l);S.toast='';render();S.mv=null}});
    root.querySelectorAll('[data-chip]').forEach(function(a){a.onclick=function(){S.chip=S.chip===a.dataset.chip?null:a.dataset.chip;render()}});
    root.querySelectorAll('[data-unit]').forEach(function(a){a.onclick=function(){S.unit=a.dataset.unit;render()}});
    root.querySelectorAll('[data-sort]').forEach(function(a){a.onclick=function(){S.sort=a.dataset.sort;render()}});
    var m=root.querySelector('[data-mine]');if(m)m.onclick=function(){S.mine=!S.mine;render()};
    var q=root.querySelector('.cs-q');if(q)q.oninput=function(){S.q=q.value;var p=q.selectionStart;render();var n=root.querySelector('.cs-q');n.focus();n.setSelectionRange(p,p)};
    root.querySelectorAll('tr[data-id]').forEach(function(tr){tr.onclick=function(){S.sel=tr.dataset.id;S.toast='';S.more=false;S.logOpen=false;render();if(opt.onDetail)opt.onDetail()}});
    var b=root.querySelector('[data-back]');if(b)b.onclick=function(){S.sel=null;render()};
    root.querySelectorAll('[data-act]').forEach(function(a){a.onclick=function(){var d=DATA.filter(function(x){return x.id===S.sel})[0];
      if(a.dataset.act==='start'){d.st='조치 중';d.log.push({at:NOW,who:d.owner,txt:'조치를 시작했습니다.'})}
      if(a.dataset.act==='log'){S.logOpen=true;S.f.log='';render();var t=root.querySelector('.x-logf textarea');if(t){t.focus();t.closest('.cs-card').scrollIntoView({block:'nearest'})}return}
      if(a.dataset.act==='finish')finish(d);
      render()}});
    if(opt.after)opt.after(S);
  }
  render();return {state:S,go:function(id){S.sel=id;render()},render:render};
}
window.IncidentApp=App;window.IncidentData=DATA;
})();

(function(){
/* 화면 설계서 재현 · 왼쪽 화면 + 번호, 오른쪽 디스크립션 */
var SPEC={
 list:{name:'1 인시던트 목록',code:'SCR-INC-01',purpose:'인시던트를 처리 상태 · 심각도 · 기한으로 걸러 보고, 여러 건을 한 번에 처리합니다.',from:'Incident 메뉴',
  fn:[['INC-FN-LST-01','인시던트 목록 컬럼',[1]],['INC-FN-LST-08','처리 단계 빠른 필터',[2]],['INC-FN-LST-03','검색 · 기간 조회',[3]],['INC-FN-LST-10','경과 막대 · 우선 처리순',[4,5]],['INC-FN-CMN-07','기한 초과 · 임박 표시',[6]],['INC-FN-REG-01','인시던트 직접 등록',[7]],['INC-FN-CMN-01','역할별 권한 적용',[7]]],
  marks:[[1,'.cs-tbl thead th'],[2,'.cs-chips'],[3,'.cs-q'],[4,'.seg2'],[5,'.cs-tbl thead th.tl'],[6,'.cs-tbl tbody tr:first-child .dd'],[7,'.cs-pri']]},
 detail:{name:'2 인시던트 상세',code:'SCR-INC-02',purpose:'책임자 · 담당자가 인시던트 한 건을 조치 시작부터 완료까지 처리합니다.',from:'인시던트 목록 · 통계 · Alert 발생 내역',
  fn:[['INC-FN-STA-01','4단계 처리 상태',[2]],['INC-FN-STA-11','상태별 버튼 노출 · 다음 단계 안내',[3]],['INC-FN-STA-04','조치 시작',[3]],['INC-FN-ACT-01','조치 기록 추가',[4]],['INC-FN-STA-05','처리 완료',[5]],['INC-FN-STA-06','완료',[3]]],
  marks:[[1,'.cs-back'],[2,'.cs-steps'],[3,'.cs-acts'],[4,'[data-act=log]'],[5,'[data-act=finish]'],[8,'.c-dl h5'],[9,'.c-info h5']]},
 stats:{name:'3 인시던트 통계',code:'SCR-INC-03',purpose:'책임자가 고른 기간의 처리 상황을 지표 하나씩으로 판단합니다. 처리는 목록에서 합니다.',from:'Incident 메뉴 · 통계 탭',
  fn:[['처리 성과','평균 처리 시간 · 목표 준수율 · 처리율',[1]],['추이','발생 · 처리 완료 · 미처리',[2]],['기간 · 심각도 · 플랫폼','모든 숫자가 고른 기간을 따름',[3]]],
  marks:[[1,'.kpis'],[2,'.kp2'],[3,'.cs-filters']]}};

function Spec(root){
  var cur='detail',app,sd='over';
  var RULE={list:['처리 기한은 등록 시각이 아니라 실제 발생 시각부터 셉니다.','한 장애는 기한 초과, 임박, 준수 가운데 한 곳에만 넣어 셉니다.'],detail:['처리 기한은 심각도에 따라 Critical 2시간, Major 4시간, Minor 8시간입니다.','‘처리 완료’를 누르면 처리 기한이 멈춥니다.','완료 확인은 책임자가 합니다.'],stats:['모든 숫자는 고른 기간을 따릅니다.','통계에서는 보기만 하고 처리는 목록에서 합니다.']};
  function ul(a){return '<ul class="sd-ul">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
  function doc(k){return '<div class="sd-h"><b>'+(k==='1'?'기능 정의서':'정책 정의서')+'</b><span>화면 3장에 쓰인 것만</span></div><div class="sd-b">'+['list','detail','stats'].map(function(c){return '<h6>'+SPEC[c].name.slice(2)+'</h6>'+ul(k==='1'?SPEC[c].fn.map(function(f){return '<u>'+f[0]+'</u> · '+f[1]}):RULE[c])}).join('')+'</div>'}
  root.innerHTML='<div class="sp-top"><b>인시던트</b><span>화면 설계서 0.13 · 2026-10-27</span><nav>'+['화면 설계','기능 정의서','정책 정의서','이전 버전 대비','기획서 이력'].map(function(t,i){return i>2?'<span class="sp-no" title="이 목업에서는 열리지 않습니다">'+t+'</span>':'<a class="'+(i?'':'on')+'" data-doc="'+i+'">'+t+'</a>'}).join('')+'</nav></div>'+
    '<div class="sp-scr">'+['list','detail','stats'].map(function(k){return '<button data-scr="'+k+'">'+SPEC[k].name+'</button>'}).join('')+'<span>화면 9장 가운데 3장 재현</span></div>'+
    '<div class="sp-wrap"><div class="sp-frame"><div class="sp-app"></div></div><aside class="sp-desc"></aside></div>';
  var appEl=root.querySelector('.sp-app'),desc=root.querySelector('.sp-desc');
  app=window.IncidentApp(appEl,{after:function(S){var k=S.sel?'detail':S.tab==='stats'?'stats':'list';if(k!==cur){cur=k;tabs()}mark()}});
  function tabs(){root.querySelectorAll('[data-scr]').forEach(function(b){b.classList.toggle('on',b.dataset.scr===cur)});var s=SPEC[cur];
    desc.innerHTML='<div class="sd-h"><b>'+s.name.slice(2)+'</b><span>'+s.code+'</span></div><div class="sd-tabs">'+[['over','개요'],['fn','기능'],['rule','규칙'],['ask','확인 필요']].map(function(t){return '<a data-sd="'+t[0]+'" class="'+(sd===t[0]?'on':'')+'">'+t[1]+'</a>'}).join('')+'</div>'+
     (sd==='rule'?'<div class="sd-b"><h6>이 화면이 지키는 규칙</h6>'+ul(RULE[cur])+'</div>':sd==='ask'?'<div class="sd-b"><h6>확인 필요</h6>'+(cur==='detail'?'<p><b>동시 수정 처리 방식</b></p><p>두 사람이 같은 인시던트를 동시에 고칠 때 무엇을 남길지 정해야 합니다. 지금은 나중 저장이 이깁니다.</p><p>누가 (미확정) · 언제 (미확정)</p>':'<p>이 목업에는 싣지 않았습니다.</p>')+'</div>':
     '<div class="sd-b">'+(sd==='fn'?'':'<p class="sd-from">'+s.from+' › <b>'+s.name.slice(2)+'</b></p><h6>화면 목적</h6><p>'+s.purpose+'</p>')+'<h6>반영한 기능 <em>'+s.fn.length+'</em></h6>'+
     s.fn.map(function(f,i){return '<div class="sd-fn" data-i="'+i+'"><p><u>'+f[0]+'</u> · '+f[1]+'</p><p class="sd-pos">이 화면의 자리 '+f[2].map(function(n){return '<i>'+n+'</i>'}).join('')+'</p></div>'}).join('')+
     '<p class="sd-note">번호나 기능을 누르면 서로 연결된 자리를 표시합니다.</p></div>');
    desc.querySelectorAll('[data-sd]').forEach(function(a){a.onclick=function(){sd=a.dataset.sd;tabs()}});
    desc.querySelectorAll('.sd-fn').forEach(function(el){el.onclick=function(){hl(SPEC[cur].fn[+el.dataset.i][2],el)}})}
  function mark(){var s=SPEC[cur];appEl.querySelectorAll('.mk').forEach(function(m){m.remove()});
    s.marks.forEach(function(m){var el=appEl.querySelector(m[1]);if(!el)return;var b=document.createElement('i');b.className='mk';b.textContent=m[0];b.dataset.n=m[0];
      b.onclick=function(e){e.stopPropagation();var hit=null;s.fn.forEach(function(f,i){if(f[2].indexOf(m[0])>=0&&!hit)hit=i});
        if(sd!=='over'&&sd!=='fn'){sd='fn';tabs()}
        var el2=hit===null?null:desc.querySelector('.sd-fn[data-i="'+hit+'"]');hl([m[0]],el2);if(el2)el2.scrollIntoView({block:'nearest'})};
      el.style.position=el.style.position||'relative';el.appendChild(b)})}
  function hl(ns,el){appEl.querySelectorAll('.mk').forEach(function(m){m.classList.toggle('on',ns.indexOf(+m.dataset.n)>=0)});desc.querySelectorAll('.sd-fn').forEach(function(f){f.classList.toggle('on',f===el)});
    var t=appEl.querySelector('.mk.on');if(t)t.scrollIntoView({block:'nearest',behavior:'smooth'})}
  root.querySelectorAll('[data-scr]').forEach(function(b){b.onclick=function(){var k=b.dataset.scr;root.querySelectorAll('[data-doc]').forEach(function(x){x.classList.toggle('on',x.dataset.doc==='0')});app.state.sel=k==='detail'?'INC-1301':null;app.state.tab=k==='stats'?'stats':'list';app.render();tabs()}});
  root.querySelectorAll('[data-doc]').forEach(function(a){a.onclick=function(){root.querySelectorAll('[data-doc]').forEach(function(x){x.classList.toggle('on',x===a)});if(a.dataset.doc!=='0'){desc.innerHTML=doc(a.dataset.doc)}else tabs()}});
  app.go('INC-1301');
}

/* 기획서 작성 양식 재현 · 칸을 채우면 오른쪽 결과가 바뀜 */
function Form(root){
  var F={name:'',code:'',prev:'',ver:'',pprev:'',pver:'',date:'',who:'',link:'',lver:'',scr:[['',''],['',''],['','']],tbl:'',empty:'',msg:'',dev:'',q:[{t:'',what:'',now:'',who:'',when:''}]};
  var EX={name:'인시던트',code:'INC',prev:'',ver:'0.1',pprev:'3.0.5',pver:'4.0',date:'2026-10-06',who:'송지혜',link:'인시던트 기능 정의서',lver:'v1.0',
    scr:[['인시던트 목록','인시던트를 처리 상태 · 심각도 · 기한으로 걸러 보고, 여러 건을 한 번에 처리한다.'],['인시던트 상세','책임자 · 담당자가 인시던트 한 건을 조치 시작부터 완료까지 처리한다.'],['인시던트 통계','']],
    tbl:'정렬 · 우선 처리순\n행 클릭 · 인시던트 상세로 이동\n페이지 · 한 쪽 20건',empty:'조건에 맞는 건이 없음 · 표 자리에 ‘조건에 맞는 인시던트가 없습니다.’',msg:'처리 완료 · ‘처리 완료했습니다. 처리 기한이 멈춥니다.’',dev:'처리 기한은 실제 발생 시각부터 센다',
    q:[{t:'동시 수정 처리 방식',what:'두 사람이 같은 인시던트를 동시에 고칠 때 무엇을 남기나',now:'나중 저장이 이긴다',who:'',when:''}]};
  function inp(k,label,req,ph){return '<label class="ff"><span>'+label+(req?'<em>*</em>':'')+'</span><input data-k="'+k+'" value="'+(F[k]||'').replace(/"/g,'&quot;')+'" placeholder="'+(ph||'')+'"></label>'}
  function ta(k,label,ph){return '<label class="ff"><span>'+label+'</span><textarea data-k="'+k+'" placeholder="'+(ph||'')+'">'+(F[k]||'')+'</textarea></label>'}
  function form(){return '<div class="fm-h"><b>기획서 작성 양식</b><span>· '+(F.name||'새 기능')+'</span><button class="cs-btn" data-ex="1">예시로 채우기</button><button class="cs-btn" data-clr="1">비우기</button></div>'+
    '<section><h6>1 기획서 머리 <small>'+(F.name||'')+(F.ver?' · 판 '+F.ver:'')+'</small></h6><p class="fh">기획서 판 · 제품 버전은 여기 한 곳에만 씁니다. MD · AI 지시문 · 이력에 그대로 들어갑니다.</p>'+
    '<div class="g2">'+inp('name','기능 이름',1)+'<div>'+inp('code','영역 코드',1)+'<p class="fh">화면 코드 SCR-{영역}-{두 자리}를 만듭니다</p></div></div>'+
    '<div class="g4">'+inp('prev','기획서 판 · 이전',0,'처음이면 비움')+inp('ver','기획서 판 · 이번',1)+inp('pprev','제품 버전 · 이전',0,'예) 3.0.5')+inp('pver','제품 버전 · 이번',1)+'</div><div class="g2">'+inp('date','날짜',0,'2026-10-06')+inp('who','작성',0)+'</div></section>'+
    '<section><h6>2 근거 문서</h6><p class="fh">링크 · 판 · 읽어 온 날만 적습니다. 원문을 어떻게 싣는지는 규격이 정하므로 쓰지 않습니다.</p><div class="g2">'+inp('link','기능 정의서 링크',1)+inp('lver','문서 판',1)+'</div></section>'+
    '<section><h6>3 화면</h6>'+F.scr.map(function(s,i){return '<div class="g2 scr"><label class="ff"><span>'+(F.code?'SCR-'+F.code+'-0'+(i+1):'화면 '+(i+1))+' 이름</span><input data-s="'+i+'" data-f="0" value="'+s[0]+'"></label><label class="ff"><span>화면 목적<em>*</em></span><input data-s="'+i+'" data-f="1" value="'+s[1]+'"></label></div>'}).join('')+'</section>'+
    '<section><h6>4 화면 내용</h6><div class="g2">'+ta('tbl','표와 목록','정렬 · 기본 정렬\n행 클릭 · 무엇이 되나\n페이지 · 한 쪽 건수')+ta('empty','예외와 빈 상태','조건 · 표시 · ‘문구’')+ta('msg','안내 문구','저장 끝 · ‘…했습니다.’')+ta('dev','개발 기준','')+'</div></section>'+
    '<section><h6>확인 필요 <small>논의가 필요한 것만</small></h6>'+F.q.map(function(q,i){return '<div class="qc"><p><i>'+(i+1)+'</i>확인 필요 <span>'+(q.t||'')+'</span></p><div class="g2">'+
      ['t:제목','what:정할 것'].map(function(x){x=x.split(':');return '<label class="ff"><span>'+x[1]+'</span><input data-q="'+i+'" data-f="'+x[0]+'" value="'+q[x[0]]+'"></label>'}).join('')+'</div><div class="g3">'+
      ['now:지금은','who:누가','when:언제'].map(function(x){x=x.split(':');return '<label class="ff"><span>'+x[1]+'</span><input data-q="'+i+'" data-f="'+x[0]+'" value="'+q[x[0]]+'" placeholder="모르면 비움 · (미확정)"></label>'}).join('')+'</div></div>'}).join('')+'</section>'}
  function missing(){var m=[];if(!F.name)m.push(['기획서 머리','기능 이름']);if(!F.code)m.push(['기획서 머리','영역 코드']);if(!F.ver)m.push(['기획서 머리','기획서 판 · 이번']);if(!F.pver)m.push(['기획서 머리','제품 버전 · 이번']);
    if(!F.link)m.push(['근거 문서','기능 정의서 링크']);if(!F.lver)m.push(['근거 문서','문서 판']);
    F.scr.forEach(function(s,i){if(s[0]&&!s[1])m.push([(F.code?'SCR-'+F.code+'-0'+(i+1):'화면 '+(i+1)),'화면 목적'])});if(!F.scr.some(function(s){return s[0]}))m.push(['화면','화면 한 장 이상']);return m}
  function out(){var mis=missing(),scr=F.scr.filter(function(s){return s[0]}),code=F.code||'??';
    var say=(F.name||'(기능 이름)')+' 프로토타입을 만들어 주세요.\n\n범위     화면 '+scr.length+'장 · '+scr.map(function(s,i){return 'SCR-'+code+'-0'+(i+1)+' '+s[0]}).join(' · ')+
      '\nMD       기능 정의서 · 정책 정의서 · 프로토타입 MD 세 장을 함께 보냅니다\n버전     '+(F.prev||'처음')+' → '+(F.ver||'?')+'\n근거     '+(F.link||'?')+' '+(F.lver||'')+
      '\n\n받을 것 · 하나라도 빠지면 다시 요청합니다\n 1  화면 액자와 디스크립션을 좌우로\n 2  화면마다 기능 ID 번호를 화면 위 자리에\n 3  정하지 않은 것은 채우지 말고 (미확정)으로'+
      (F.q.some(function(q){return q.t})?'\n\n확인 필요 · 화면에 임의로 정하지 않음\n'+F.q.filter(function(q){return q.t}).map(function(q,i){return ' '+(i+1)+'  '+q.t+' · 지금은 '+(q.now||'(미확정)')+' · 누가 '+(q.who||'(미확정)')+' · 언제 '+(q.when||'(미확정)')}).join('\n'):'');
    var pv='<div class="sd-h"><b>'+(scr[0]?scr[0][0]:'화면')+'</b><span>SCR-'+code+'-01</span></div><div class="sd-b"><h6>화면 목적</h6><p>'+(scr[0]&&scr[0][1]?scr[0][1]:'<span class="ms">비어 있음</span>')+'</p>'+
      '<h6>경로</h6><p>'+(F.name?F.name.replace('인시던트','Incident')+' › '+(scr[0]?scr[0][0]:''):'<span class="ms">비어 있음</span>')+'</p><h6>표와 목록</h6><p class="pre">'+(F.tbl||'<span class="ms">비어 있음</span>')+'</p></div>';
    return '<div class="fo-pv">'+pv+'</div><div class="fo-get"><div class="fo-gh"><b>받을 것</b><span>MD 세 장 + AI 지시문</span></div>'+
      (mis.length?'<div class="warn"><b>빠진 칸 '+mis.length+'</b>'+mis.map(function(x){return '<p>'+x[0]+' · '+x[1]+'</p>'}).join('')+'<small>채우기 전에는 시킬 수 없습니다(규격 5-1).</small></div>':'<div class="okk">빠진 칸 없음 · 시킬 수 있습니다</div>')+
      '<div class="say-h"><b>AI 지시문</b><button class="cs-btn" data-copy="1"'+(mis.length?' disabled':'')+'>복사</button></div><pre class="say">'+say.replace(/</g,'&lt;')+'</pre></div>'}
  function render(){root.innerHTML='<div class="fm"><div class="fm-l">'+form()+'</div><div class="fm-r">'+out()+'</div></div>';bind()}
  function refreshOut(){root.querySelector('.fm-r').innerHTML=out();bindCopy();var h=root.querySelector('.fm-h span');if(h)h.textContent='· '+(F.name||'새 기능')}
  function bindCopy(){var c=root.querySelector('[data-copy]');if(c)c.onclick=function(){try{navigator.clipboard.writeText(root.querySelector('.say').textContent).then(function(){c.textContent='복사됨'},function(){c.textContent='복사 안 됨'})}catch(e){c.textContent='복사 안 됨'}}}
  function bind(){root.querySelectorAll('[data-k]').forEach(function(el){el.oninput=function(){F[el.dataset.k]=el.value;refreshOut()}});
    root.querySelectorAll('[data-s]').forEach(function(el){el.oninput=function(){F.scr[+el.dataset.s][+el.dataset.f]=el.value;refreshOut()}});
    root.querySelectorAll('[data-q]').forEach(function(el){el.oninput=function(){F.q[+el.dataset.q][el.dataset.f]=el.value;refreshOut()}});
    root.querySelector('[data-ex]').onclick=function(){F=JSON.parse(JSON.stringify(EX));render()};
    root.querySelector('[data-clr]').onclick=function(){F={name:'',code:'',prev:'',ver:'',pprev:'',pver:'',date:'',who:'',link:'',lver:'',scr:[['',''],['',''],['','']],tbl:'',empty:'',msg:'',dev:'',q:[{t:'',what:'',now:'',who:'',when:''}]};render()};
    bindCopy()}
  F=JSON.parse(JSON.stringify(EX));F.scr[2][1]='';render();
}
window.IncidentSpec=Spec;window.IncidentForm=Form;
})();

/* exemONE 재현 · PDF 캡처 기준 */
(function(){
function h(s){return s}
var NAV=[['dash','대시보드'],['mon','데이터 모니터링'],['agent','에이전트 운영']];
function shell(cur,crumb,inner){return '<div class="ex"><aside class="ex-side"><div class="ex-logo">e</div>'+NAV.map(function(n){return '<a data-ev="'+n[0]+'" class="'+(n[0]===cur?'on':'')+'" title="'+n[1]+'">'+({dash:'대시보드',mon:'모니터링',agent:'에이전트'}[n[0]]||n[1])+'</a>'}).join('')+'</aside><main class="ex-main"><div class="ex-crumb">'+crumb+'</div>'+inner+'</main></div>'}
function spark(seed,n,amp,base){var p=[],v=base;for(var i=0;i<n;i++){v=Math.max(2,Math.min(98,v+Math.sin(i*1.7+seed)*amp+Math.cos(i*.6+seed*2)*amp*.6));p.push(v)}return p}
function line(p,col){return '<svg viewBox="0 0 200 60" preserveAspectRatio="none"><polyline fill="none" stroke="'+col+'" stroke-width="1.6" points="'+p.map(function(y,i){return (i*200/(p.length-1)).toFixed(1)+','+(58-y*.55).toFixed(1)}).join(' ')+'"/></svg>'}

/* ---------- 대시보드 ----------
   위젯 하나 = 어떤 데이터(d)의 어느 부분(m 값, v·k 대상, p 기간)을 어떤 모양(t, st, sr, op)으로 */
var AGS=['By','Avg','Max','Sum'],SN={Avg:'평균',Max:'가장 높은 값',Sum:'모두 더한 값',By:'하나씩 따로'};
/* 볼 수 있는 대상: 이름, 용도, 위치 */
var TGT={'서버':[['웹 서버 1','운영','서울'],['웹 서버 2','운영','부산'],['시험 서버','시험','서울']],'데이터베이스':[['주문 DB','운영','서울'],['결제 DB','운영','부산'],['시험 DB','시험','서울']],'앱':[['주문 앱','운영','서울'],['결제 앱','운영','부산'],['시험 앱','시험','서울']]};
var CF={'용도':['운영','시험'],'위치':['서울','부산']},KIND={};Object.keys(TGT).forEach(function(k){KIND[k]=TGT[k].map(function(t){return t[0]})});
/* 값마다 [단위, 가장 낮은 값, 가장 높은 값, 눈금 끝] */
var MT={'CPU 사용률':['%',30,66,100],'메모리 사용률':['%',42,74,100],'디스크 읽기·쓰기':['MB/s',35,150,200],'동시 작업 수':['개',12,52,80],'초당 처리 건수':['건',220,760,1000],'실행 횟수':['회',260,1400,0],'걸린 시간':['초',1,9,0]};
/* 데이터마다 한 줄 설명, 대상 종류, 볼 값, 쓸 수 있는 모양 */
var GR=['ts','sc','dc','eq','sb','pie','pb','ga','se'],DS={'서버 상태':{d:'서버마다 시각별로 남는 기록',k:'서버',m:['CPU 사용률','메모리 사용률','디스크 읽기·쓰기'],t:GR},'DB 상태':{d:'데이터베이스마다 시각별로 남는 기록',k:'데이터베이스',m:['CPU 사용률','동시 작업 수'],t:GR},'앱 처리':{d:'앱마다 시각별로 남는 기록',k:'앱',m:['초당 처리 건수','동시 작업 수'],t:GR},'실행된 작업':{d:'서버에서 실행된 작업 목록',k:'서버',m:['실행 횟수','걸린 시간'],t:['tl','tb','tg']},'서비스 연결':{d:'무엇이 무엇과 이어졌는지',k:'연결',m:['연결 상태'],t:['tp']}};
/* 모양: n 이름, st 세부 모양, sr 여러 대 보는 법, op 더 표시할 것, np 지금 값만 */
var TY={ts:{n:'시간별 추이',st:['선','면','막대'],sr:AGS,op:['주의·위험 선']},sc:{n:'점 그래프',sr:['By'],op:['점 크게']},dc:{n:'어제와 비교',sr:['Avg','Max','Sum'],op:[]},eq:{n:'막대 눈금',sr:['By'],op:[]},sb:{n:'숫자',sr:AGS,op:['주의·위험 선']},pie:{n:'원 그래프',sr:['By'],op:['한 가지 색으로']},pb:{n:'비율 막대',sr:['By'],op:[]},ga:{n:'게이지',st:['반원형','원형'],sr:AGS,op:['주의·위험 선']},
 tl:{n:'순위',sr:[],op:['적은 순서로']},tb:{n:'표',sr:[],op:[]},tg:{n:'묶음 표',sr:[],op:[]},se:{n:'상태',sr:['By'],op:[],np:1},tp:{n:'연결 그림',sr:[],op:['연결선 굵게'],np:1}};
var IC={ts:'<path d="M3 17l5-6 4 3 7-9"/><path d="M3 20h18"/>',sc:'<circle cx="6" cy="15" r="1.4"/><circle cx="11" cy="9" r="1.4"/><circle cx="16" cy="13" r="1.4"/><circle cx="18" cy="6" r="1.4"/><path d="M3 20h18"/>',dc:'<path d="M3 15l6-5 5 3 7-6"/><path d="M3 19l6-4 5 2 7-4" stroke-dasharray="2 2"/>',eq:'<path d="M4 9v6M8 6v12M12 3v18M16 7v10M20 10v4"/>',sb:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 10v4M12 10h2v4h-2zM17 10v4"/>',pie:'<circle cx="12" cy="12" r="8"/><path d="M12 4v8l6 5"/>',pb:'<rect x="3" y="9" width="18" height="6" rx="1"/><path d="M10 9v6M16 9v6"/>',ga:'<path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17l4-5"/>',tb:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18M3 14.5h18M10 5v14"/>',tg:'<path d="M4 6h7M8 12h12M8 18h12M5 8v10h3M5 12h3"/>',tl:'<path d="M4 6h16M4 12h11M4 18h6"/>',se:'<rect x="4" y="7" width="16" height="10" rx="2"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',tp:'<circle cx="5" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M7 11l9-4M7 13l9 4"/>'};
function ico(t){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[t]+'</svg>'}
var JOB=['주문 조회','재고 수정','기록 저장'],LINK=[['웹 서버 1','주문 앱','정상'],['웹 서버 2','결제 앱','정상'],['주문 앱','주문 DB','위험'],['결제 앱','결제 DB','정상']];
var VP=[{n:'서버 상태 한눈에',d:'서버가 바쁜지 볼 때',k:'서버',w:[['서버 상태','CPU 사용률','ts'],['서버 상태','메모리 사용률','ts'],['서버 상태','디스크 읽기·쓰기','eq']]},{n:'DB 상태 한눈에',d:'데이터베이스가 느릴 때',k:'데이터베이스',w:[['DB 상태','CPU 사용률','se'],['DB 상태','동시 작업 수','ts'],['DB 상태','CPU 사용률','ga']]}];
var DC=['#2b62e3','#0f9a86','#d08a16','#8a5cf0'];
function mkw(d,m,t,x){var y=TY[t],w={d:d,m:m,t:t,st:(y.st||[''])[0],sr:y.sr[0]||'',op:{},v:'',k:DS[d].k,p:!y.np};for(var q in x)w[q]=x[q];return w}
function num(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;return h}
/* 조건을 모두 만족하는 대상 */
function vlist(k,c){return TGT[k].filter(function(t){return c.every(function(q){return t[q[0]==='용도'?1:2]===q[1]})}).map(function(t){return t[0]})}
function mkv(k,x){var v={n:k,k:k,c:[],d:'전체',v:'전체'};for(var q in x)v[q]=x[q];return v}
function snap(S){return JSON.stringify([S.w,S.vars,S.pr])}
function psOf(S){var m=S.vars.every(function(v){return v.v===v.d})?'기본':'';S.pr.forEach(function(p){if(!m&&S.vars.every(function(v){return v.v===(p.v[v.n]||v.d)}))m=p.n});return m}
function verr(S){var d=S.nv;if(!d||!d.k)return '하나를 골라 주세요.';if(!d.n.trim())return '변수 이름을 적어 주세요.';if(S.vars.some(function(v,i){return i!==d.i&&v.n===d.n.trim()}))return '같은 이름의 변수가 이미 있습니다.';if(!vlist(d.k,d.c).length)return '조건에 모두 맞는 대상이 없습니다. 조건을 바꿔 주세요.';return ''}
function vopen(S,i){var v=S.vars[i],w={};if(!v)return {i:-1,s:1,n:'',k:'',c:[],d:'전체',w:w};S.w.forEach(function(x,j){if(x.v===v.n)w[j]=1});return {i:i,s:1,n:v.n,k:v.k,c:JSON.parse(JSON.stringify(v.c)),d:v.d,w:w}}
function fresh(S){S.w=[mkw('서버 상태','CPU 사용률','ts',{v:'서버'}),mkw('실행된 작업','실행 횟수','tl',{v:'서버'}),mkw('DB 상태','동시 작업 수','ts'),mkw('앱 처리','초당 처리 건수','sb',{sr:'Sum',p:false})];S.vars=[mkv('서버',{c:[['용도','운영']]})];S.pr=[];S.rng=[0,29];S.at='home';S.wz=null;S.nv=null;S.msg='';S.un=null;S.saved=snap(S)}
function jo(t,a,b){var c=t.charCodeAt(t.length-1);return (c<44032||c>55203?/[013678]$/.test(t):(c-44032)%28)?a:b}
/* 예시 기록: 하루 값은 날마다 하나, 하루만 볼 때는 두 시간마다 하나. 11/13–11/15에 웹 서버 2와 주문 DB가 바빴던 상황 */
function rec(t,m,i,h){var q=num(t+m),x=MT[m],r=.45+(q%40-20)/100+Math.sin(i*.9+q)*.13+Math.cos(i*.41+q)*.1;if((t==='웹 서버 2'&&m==='CPU 사용률'||t==='주문 DB')&&i>11&&i<15)r+=i===13?.62:.36;if(h!=null)r+=Math.sin(h*.8+q)*.12;return Math.round(x[1]+(x[2]-x[1])*Math.max(0,r))}
function job(t,m,j,a,b){var s=0;for(var i=a;i<=b;i++)s+=rec(t+JOB[j],m,i);return m==='걸린 시간'?Math.round(s/(b-a+1)*10)/10:Math.round(s*(1-j*.27)/7)}
function Dash(root,S){
  if(!S.w)fresh(S);
  var ra=S.rng[0],rb=S.rng[1];
  function vr(n){return S.vars.filter(function(v){return v.n===n})[0]}
  function tgts(w){var v=w.v&&vr(w.v);return v?(v.v==='전체'?vlist(v.k,v.c):[v.v]):KIND[w.k]||[]}
  function span(w){return TY[w.t].np?[29,29]:w.p?[ra,rb]:[0,29]}
  function dl(a,b){return a===b?'11/'+(a+1):'11/'+(a+1)+'–11/'+(b+1)}
  function u(m){return MT[m]?MT[m][0]:''}
  function f(v){return v>=1000?v.toLocaleString():v}
  function nm(w){return w.m==='실행 횟수'?'많이 실행된 작업':w.m==='걸린 시간'?'오래 걸린 작업':w.d==='서비스 연결'?'서비스 연결':w.m}
  /* 그릴 값: [이름, 대표 값, 시각별 값들] */
  function ser(w){var s=span(w),T=tgts(w),P=T.map(function(t){var o=[],i;if(s[0]===s[1]&&!TY[w.t].np)for(i=0;i<12;i++)o.push(rec(t,w.m,s[0],i));else for(i=s[0];i<=s[1];i++)o.push(rec(t,w.m,i));return o});
    function avg(a){return Math.round(a.reduce(function(x,y){return x+y},0)/a.length)}
    if(w.sr==='By')return T.map(function(t,i){return [t,avg(P[i]),P[i]]});
    var g=P[0].map(function(x,j){var c=P.map(function(p){return p[j]}),z=c.reduce(function(a,b){return a+b},0);return w.sr==='Max'?Math.max.apply(0,c):w.sr==='Sum'?z:Math.round(z/c.length)});
    return [[T.length===1?T[0]:T.length+'개'+({Avg:' 평균',Max:' 중 가장 높은 값',Sum:' 합계'}[w.sr]),avg(g),g]]}
  function top(w,s){var e=MT[w.m][3],m=Math.max.apply(0,[].concat.apply([],s.map(function(x){return x[2]})));if(u(w.m)==='%'&&w.sr!=='Sum')return 100;while(e<m)e+=MT[w.m][3];return e}
  /* 숫자가 어떻게 나왔는지 한 문장 */
  function calc(w){var T=tgts(w),y=TY[w.t],one=T.length===1,k={'서버':'서버','데이터베이스':'DB','앱':'앱'}[w.k];if(w.t==='tp')return '이어진 두 곳을 선으로 잇고, 위험한 연결은 빨갛게 보여 줍니다.';if(y.np)return k+'마다 지금 값으로 정상, 주의, 위험을 나눕니다.';
    if(w.d==='실행된 작업')return w.t==='tl'?'같은 작업끼리 '+(w.m==='걸린 시간'?'평균을 내':'더해')+' 순서대로 보여 줍니다.':'서버와 작업마다 한 줄씩 보여 줍니다.';
    var g=one||w.sr==='By'?'':'시각마다 '+T.length+'개를 '+{Avg:'평균 내고',Max:'견줘 가장 높은 값을 뽑고',Sum:'모두 더하고'}[w.sr]+', ',e=(g||one?'':k+'마다 ');
    if(w.t==='pie'||w.t==='pb')return e+'고른 기간의 평균을 내고, 전체에서 차지하는 몫으로 보여 줍니다.';
    return g+e+(w.t==='ts'||w.t==='sc'||w.t==='dc'?'시각 순서로 '+(w.t==='sc'?'점을 찍습니다.':w.st==='막대'?'막대를 세웁니다.':'선을 잇습니다.')+' 아래 숫자는 기간 평균입니다.':'고른 기간의 평균을 냅니다.')}
  function lv(r){return r>=.85?2:r>=.7?1:0}
  var LC=['#23845a','#a86500','#c93a30'],LN=['정상','주의','위험'];
  function leg(w,s,c){return '<p class="wz-lg"><span>기간 평균</span>'+s.map(function(x,i){return '<span><i style="background:'+(c||DC)[i%4]+'"></i>'+x[0]+' <b>'+f(x[1])+u(w.m)+'</b></span>'}).join('')+'</p>'}
  function chart(w){var s=ser(w),W=300,H=100,mx=top(w,s),n=s[0][2].length,o='',sp=span(w),bar=w.st==='막대',one=sp[0]===sp[1];
    function X(j){return bar?(j+.5)*W/n:n<2?W/2:j*W/(n-1)}function Y(v){return H-v*H/mx}
    function pl(p,c,d){return '<polyline fill="none" stroke="'+c+'" stroke-width="2"'+(d?' stroke-dasharray="4 3"':'')+' vector-effect="non-scaling-stroke" points="'+p.map(function(v,j){return X(j).toFixed(1)+','+Y(v).toFixed(1)}).join(' ')+'"/>'}
    [0,.5,1].forEach(function(r){o+='<path d="M0 '+(H-r*H)+'H'+W+'" stroke="#e4e8ee" vector-effect="non-scaling-stroke"/>'});
    var L=s;if(w.t==='dc'){var y=s[0][2].map(function(v,j){return Math.round(v*(.86+.08*Math.sin(j*1.1)))});L=[[one?'고른 날':'이번 기간',s[0][1],s[0][2]],[one?'하루 전':'하루씩 앞선 값',Math.round(y.reduce(function(a,b){return a+b},0)/n),y]];o+=pl(y,'#97a3b6',1)+pl(s[0][2],DC[0])}
    else s.forEach(function(x,i){var c=DC[i%4],p=x[2];
      if(w.t==='sc')p.forEach(function(v,j){o+='<ellipse cx="'+X(j).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" rx="'+(w.op['점 크게']?3.6:2.2)+'" ry="'+(w.op['점 크게']?4.6:2.8)+'" fill="'+c+'" opacity=".8"/>'});
      else if(bar){var bw=W/n*.76/s.length;p.forEach(function(v,j){o+='<rect x="'+(j*W/n+W/n*.12+i*bw).toFixed(1)+'" y="'+Y(v).toFixed(1)+'" width="'+(bw*.9).toFixed(1)+'" height="'+(H-Y(v)).toFixed(1)+'" fill="'+c+'"/>'})}
      else{if(w.st==='면')o+='<polygon fill="'+c+'" opacity=".16" points="0,'+H+' '+p.map(function(v,j){return X(j).toFixed(1)+','+Y(v).toFixed(1)}).join(' ')+' '+W+','+H+'"/>';o+=pl(p,c)}});
    if(w.op['주의·위험 선'])o+='<path d="M0 '+H*.3+'H'+W+'" stroke="#d08a16" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/><path d="M0 '+H*.15+'H'+W+'" stroke="#c93a30" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>';
    var ax=one?['0시','12시','24시']:[dl(sp[0],sp[0]),dl(Math.round((sp[0]+sp[1])/2),Math.round((sp[0]+sp[1])/2)),dl(sp[1],sp[1])];
    var hv=JSON.stringify({a:sp[0],o:one,b:bar,u:u(w.m),s:L.map(function(x){return x[2]})});
    return '<div class="wz-ch" data-hv=\''+hv+'\'><p class="y"><span>'+f(mx)+u(w.m)+'</span><span>'+f(mx/2)+'</span><span>0</span></p><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img" aria-label="'+nm(w)+' '+TY[w.t].n+'">'+o+'</svg><p class="x">'+ax.map(function(a){return '<span>'+a+'</span>'}).join('')+'</p></div>'+leg(w,L,w.t==='dc'?[DC[0],'#97a3b6']:0)+(w.op['주의·위험 선']?'<p class="wz-lg"><span style="color:#a86500">주의 '+f(mx*.7)+u(w.m)+' 이상</span><span style="color:#c93a30">위험 '+f(mx*.85)+u(w.m)+' 이상</span></p>':'')}
  function gauge(w){var s=ser(w),mx=top(w,s),mk=w.op['주의·위험 선'],full=w.st==='원형',L=full?100:50;
    return '<div class="wz-gs">'+s.map(function(x){var r=Math.min(1,x[1]/mx),c=mk?LC[lv(r)]:DC[0];function arc(a,b,q,col,wd){return '<circle cx="50" cy="50" r="'+q+'" fill="none" stroke="'+col+'" stroke-width="'+wd+'" pathLength="100" stroke-dasharray="'+(b-a)*L+' 100" stroke-dashoffset="'+-a*L+'" transform="rotate('+(full?-90:180)+' 50 50)"/>'}
      return '<div><svg viewBox="0 0 100 '+(full?100:56)+'" aria-hidden="true">'+arc(0,1,36,'#e4e8ee',11)+arc(0,r,36,c,11)+(mk?arc(0,.7,46,LC[0],3)+arc(.7,.85,46,'#d08a16',3)+arc(.85,1,46,LC[2],3):'')+'<text x="50" y="'+(full?56:49)+'" text-anchor="middle">'+f(x[1])+u(w.m)+'</text></svg><b>'+x[0]+'</b>'+(mk?'<span style="color:'+c+'">'+LN[lv(r)]+'</span>':'')+'</div>'}).join('')+'</div>'}
  function jobs(w,by){var s=span(w),T=tgts(w),r=[];if(by)T.forEach(function(t){JOB.forEach(function(j,i){r.push([j,t,job(t,w.m,i,s[0],s[1])])})});else JOB.forEach(function(j,i){var z=T.map(function(t){return job(t,w.m,i,s[0],s[1])}),q=z.reduce(function(a,b){return a+b},0);r.push([j,T.length===1?T[0]:T.length+'대',w.m==='걸린 시간'?Math.round(q/T.length*10)/10:q])});return r}
  function body(w){if(w.t==='ts'||w.t==='sc'||w.t==='dc')return chart(w);if(w.t==='ga')return gauge(w);
    if(w.t==='tp')return '<svg class="wz-tp" viewBox="0 0 300 120" role="img" aria-label="서비스 연결 그림">'+[[50,32,150,32],[50,88,150,88],[150,32,250,32],[150,88,250,88]].map(function(p,i){return '<path d="M'+p[0]+' '+p[1]+'H'+p[2]+'" stroke="'+(i===2?LC[2]:'#97a3b6')+'" stroke-width="'+(w.op['연결선 굵게']?4:1.8)+'"/>'}).join('')+[[50,32,'웹 서버 1'],[50,88,'웹 서버 2'],[150,32,'주문 앱'],[150,88,'결제 앱'],[250,32,'주문 DB'],[250,88,'결제 DB']].map(function(q,i){return '<rect x="'+(q[0]-32)+'" y="'+(q[1]-14)+'" width="64" height="28" rx="7" fill="#fff" stroke="'+(i===4?LC[2]:'#97a3b6')+'" stroke-width="1.4"/><text x="'+q[0]+'" y="'+(q[1]+4)+'" text-anchor="middle">'+q[2]+'</text>'}).join('')+'</svg>';
    if(w.t==='tl'){var r=jobs(w).sort(function(a,b){return (b[2]-a[2])*(w.op['적은 순서로']?-1:1)}),m=Math.max.apply(0,r.map(function(x){return x[2]}));return '<ol class="wz-tl">'+r.map(function(x){return '<li><span>'+x[0]+'</span><i><u style="width:'+Math.round(x[2]/m*100)+'%"></u></i><b>'+f(x[2])+u(w.m)+'</b></li>'}).join('')+'</ol>'}
    if(w.t==='tb'||w.t==='tg'){var q=jobs(w,1),l='';return '<table class="wz-tb"><tr><th>'+(w.t==='tg'?'서버와 작업':'작업')+'</th>'+(w.t==='tb'?'<th>서버</th>':'')+'<th class="n">'+w.m+'</th></tr>'+q.map(function(x){var h=w.t==='tg'&&l!==x[1]?'<tr class="g"><td colspan="2">'+x[1]+'</td></tr>':'';l=x[1];return h+'<tr><td>'+(w.t==='tg'?'　':'')+x[0]+'</td>'+(w.t==='tb'?'<td>'+x[1]+'</td>':'')+'<td class="n">'+f(x[2])+u(w.m)+'</td></tr>'}).join('')+'</table>'}
    var s=ser(w),mx=top(w,s);
    if(w.t==='eq')return '<div class="wz-eq">'+s.map(function(x){var n=Math.round(x[1]/mx*10),o='';for(var i=9;i>=0;i--)o+='<i'+(i<n?' style="background:'+['#3f9d72','#d08a16',LC[2]][i>8?2:i>6?1:0]+'"':'')+'></i>';return '<div><span>'+o+'</span><b>'+f(x[1])+u(w.m)+'</b>'+x[0]+'</div>'}).join('')+'</div>';
    if(w.t==='sb')return '<div class="wz-sb">'+s.map(function(x){return '<p><strong'+(w.op['주의·위험 선']?' style="color:'+LC[lv(x[1]/mx)]+'"':'')+'>'+f(x[1])+'<small>'+u(w.m)+'</small></strong>'+x[0]+'</p>'}).join('')+'</div>';
    if(w.t==='se')return '<div class="wz-se">'+s.map(function(x){var l=lv(x[1]/mx);return '<p style="border-color:'+LC[l]+'"><b style="color:'+LC[l]+'">'+LN[l]+'</b>'+x[0]+'<small>'+f(x[1])+u(w.m)+'</small></p>'}).join('')+'</div>';
    var tot=s.reduce(function(a,x){return a+x[1]},0),c=w.op['한 가지 색으로']?['#1d4fc4','#7f9fee','#c5d3f8','#e3eafc']:DC,ac=0,pc=s.map(function(x){return [x[0],Math.round(x[1]/tot*100)]}),lg='<p class="wz-lg">'+pc.map(function(x,i){return '<span><i style="background:'+c[i]+'"></i>'+x[0]+' <b>'+x[1]+'%</b></span>'}).join('')+'</p>';
    if(w.t==='pb')return '<div class="wz-pb">'+pc.map(function(x,i){return '<i style="flex:'+x[1]+';background:'+c[i]+'">'+x[1]+'%</i>'}).join('')+'</div>'+lg;
    return '<div class="wz-pie"><svg viewBox="0 0 80 80" aria-hidden="true">'+s.map(function(x,i){var z=x[1]/tot*100,r='<circle cx="40" cy="40" r="26" fill="none" stroke="'+c[i]+'" stroke-width="18" pathLength="100" stroke-dasharray="'+z+' 100" stroke-dashoffset="'+-ac+'" transform="rotate(-90 40 40)"/>';ac+=z;return r}).join('')+'</svg>'+lg+'</div>'}
  /* 세 마디: 어떤 데이터 / 어느 부분 / 어떤 모양 */
  function who(w){var T=tgts(w);return w.d==='서비스 연결'?'모든 연결':T.length===1?T[0]:T.length===KIND[w.k].length?'모든 '+w.k:T.join(', ')}
  function part(w){return who(w)+(w.d==='서비스 연결'?'':' · '+w.m)}
  function how(w){return TY[w.t].n+(w.sr&&tgts(w).length>1?' · '+SN[w.sr]:'')}
  function when(w){var s=span(w);return TY[w.t].np?'지금':dl(s[0],s[1])}
  /* 원본 기록: 고른 칸만 진하게 */
  function table(w,pick){var D=DS[w.d],T=tgts(w),s=span(w),h,b='',all,use,cap;
    if(w.d==='서비스 연결'){h='<th>보내는 쪽</th><th>받는 쪽</th><th class="on">연결 상태</th>';b=LINK.map(function(l){return '<tr><td class="on">'+l[0]+'</td><td class="on">'+l[1]+'</td><td class="on v">'+l[2]+'</td></tr>'}).join('');cap='연결 4건을 모두 씁니다.'}
    else{function th(m){var on=m===w.m;return '<th class="n'+(on?' on':'')+'">'+(pick?'<button data-sm="'+m+'"'+(on?' aria-pressed="true"':'')+'>'+m+'</button>':m)+'</th>'}
      function row(a,t,g){var on=T.indexOf(t)>=0;return '<tr class="'+(on?'':'off')+'"><td>'+a+'</td><td class="'+(on?'on':'')+'">'+t+'</td>'+D.m.map(function(m){return '<td class="n'+(on&&m===w.m?' on v':'')+'">'+f(g(m))+u(m)+'</td>'}).join('')+'</tr>'}
      if(w.k==='서버'&&w.d==='실행된 작업'){h='<th>작업</th><th>서버</th>'+D.m.map(th).join('');KIND[w.k].forEach(function(t){JOB.slice(0,2).forEach(function(j,i){b+=row(j,t,function(m){return job(t,m,i,s[0],s[1])})})});cap='작업 9줄 가운데 <b>'+T.length*3+'줄</b>의 ‘'+w.m+'’ 칸만 씁니다.'}
      else{var one=s[0]===s[1]&&!TY[w.t].np,ts=one?[6,7]:s[0]===s[1]?[29]:[12,13];h='<th>시각</th><th>'+w.k+'</th>'+D.m.map(th).join('');ts.forEach(function(i){KIND[w.k].forEach(function(t){b+=row(one?dl(s[0],s[0])+' '+i*2+'시':dl(i,i),t,function(m){return one?rec(t,m,s[0],i):rec(t,m,i)})})});
        all=one?12:s[1]-s[0]+1;cap=when(w)+' 기록 '+all*3+'줄 가운데 <b>'+all*T.length+'줄</b>의 ‘'+w.m+'’ 칸만 씁니다.'}}
    return '<table class="wz-raw"><tr>'+h+'</tr>'+b+'</table><p class="wz-cap">'+cap+(w.d==='서비스 연결'?'':' 표에는 일부만 보입니다.')+'</p>'}
  function btn(at,t,on,x){return '<button '+at+' class="wz-o'+(on?' on':'')+(x||'')+'"'+(on?' aria-pressed="true"':'')+'>'+t+'</button>'}
  function sel(at,list,cur){return '<select '+at+'>'+list.map(function(o){return '<option'+(o===cur?' selected':'')+'>'+o+'</option>'}).join('')+'</select>'}
  function row(t,h){return '<div class="wz-r"><span>'+t+'</span><div>'+h+'</div></div>'}
  function card(w,i){return '<article class="dx-w" data-w="'+i+'"><header><button class="dx-g" data-mv="'+i+'" aria-label="'+nm(w)+' 옮기기. 화살표 키로도 옮깁니다" title="끌어서 옮기기"><svg viewBox="0 0 10 16" aria-hidden="true"><circle cx="2.5" cy="3" r="1.3"/><circle cx="7.5" cy="3" r="1.3"/><circle cx="2.5" cy="8" r="1.3"/><circle cx="7.5" cy="8" r="1.3"/><circle cx="2.5" cy="13" r="1.3"/><circle cx="7.5" cy="13" r="1.3"/></svg></button><b>'+nm(w)+'</b><button data-we="'+i+'" aria-label="'+nm(w)+' 고치기">고치기</button></header><p>'+w.d+' · '+who(w)+' · '+when(w)+(/^(ga|eq|sb)$/.test(w.t)?' 평균':'')+(TY[w.t].np||w.p?'':' · 기간 고정')+(w.v?'<em>변수 ‘'+w.v+'’</em>':'')+'</p>'+body(w)+'</article>'}
  /* 만드는 화면의 틀: 위에 세 마디(또는 네 마디)와 질문, 아래에 데이터에서 결과로 */
  function maker(at,cur,l,off,q,h,note,foot,live){return '<div class="wz-m"><ol class="wz-s">'+l.map(function(t,i){return '<li><button data-'+at+'="'+(i+1)+'" class="'+(cur===i+1?'on':'')+'"'+(off&&i?' disabled':'')+(cur===i+1?' aria-current="step"':'')+'><small>'+(i+1)+'. '+t[0]+'</small><b>'+(t[1]||'고르기 전')+'</b></button></li>'}).join('')+'</ol><section class="wz-q"><h5>'+q+'</h5>'+h+'<p class="wz-n" role="status">'+(note||'')+'</p></section>'+live+'<footer class="wz-f">'+foot+'</footer></div>'}
  function widget(){var d=S.wz,w=d.w,y=TY[w.t],n=d.s,q,h,D=DS[w.d];
    if(n===1){q='어떤 데이터를 볼까요?';h='<div class="wz-c">'+Object.keys(DS).map(function(x){return btn('data-ds="'+x+'"',x+'<small>'+DS[x].d+'</small>',x===w.d)}).join('')+'</div>'}
    if(n===2){q='그중 어느 부분을 볼까요?';h=w.d==='서비스 연결'?'<p class="wz-h">연결은 전체를 함께 봅니다. 고를 것이 없습니다.</p>':
      row('볼 값',D.m.map(function(m){return btn('data-sm="'+m+'"',m,m===w.m)}).join(''))+row('대상',S.vars.filter(function(v){return v.k===D.k}).map(function(v){return btn('data-tg="'+v.n+'"','변수 ‘'+v.n+'’를 따름',w.v===v.n)}).join('').replace(/(.)’를 따름/g,function(a,c){return c+'’'+jo(c,'을','를')+' 따름'})+btn('data-tg=""','항상 모든 '+D.k,!w.v))+
      (y.np?'':row('기간',btn('data-sp="1"','위에서 고른 기간을 따름',w.p)+btn('data-sp="0"','항상 11월 한 달',!w.p)))}
    if(n===3){q='어떤 모양으로 보여 줄까요?';h='<div class="wz-t">'+D.t.map(function(t){return btn('data-ct="'+t+'"',ico(t)+TY[t].n,t===w.t)}).join('')+'</div>'+(y.st?row('세부 모양',y.st.map(function(x){return btn('data-sty="'+x+'"',x,x===w.st)}).join('')):'')+(y.sr.length>1?row('여러 대는',y.sr.map(function(a){return btn('data-sr="'+a+'"',SN[a],a===w.sr)}).join('')):'')+(y.op.length?row('더 표시할 것',y.op.map(function(o){return btn('data-op="'+o+'"',(w.op[o]?'✓ ':'')+o,w.op[o])}).join('')):'')}
    return maker('st',n,[['어떤 데이터',w.d],['어느 부분',part(w)],['어떤 모양',how(w)]],0,q,h,d.note,'<button class="ex-btn ghost" data-no="1">취소</button>'+(d.i>=0?'<button class="ex-btn ghost" data-del="1">지우기</button>':'')+'<span></span>'+(n<3?'<button class="ex-btn" data-nx="1">다음</button>':'')+'<button class="ex-btn'+(n<3?' ghost':'')+'" data-put="1">'+(d.i<0?'대시보드에 놓기':'고친 대로 놓기')+'</button>',
      '<div class="wz-l"><section><h6>원본 데이터 <span>'+w.d+'</span></h6>'+table(w,1)+'</section><i class="wz-a" aria-hidden="true"></i><section class="r"><h6>대시보드에 보이는 모습</h6><article class="dx-w"><header><b>'+nm(w)+'</b></header><p>'+w.d+' · '+who(w)+' · '+when(w)+'</p>'+body(w)+'</article><p class="wz-cap">'+calc(w)+'</p></section></div>')}
  function variable(){var d=S.nv,k=d.k,n=d.s,ok=k?vlist(k,d.c):[],er=verr(S),q,h,old=d.i>=0?S.vars[d.i].n:'',cn=Object.keys(d.w).length;
    if(n===1){q='무엇을 바꿔 가며 볼까요?';h='<div class="wz-c">'+Object.keys(TGT).map(function(x){return btn('data-vk="'+x+'"',x+'<small>'+KIND[x].join(', ')+'</small>',x===k)}).join('')+'</div>'}
    if(n===2){q='어디까지 고를 수 있게 할까요?';h=Object.keys(CF).map(function(x){var c=d.c.filter(function(z){return z[0]===x})[0];return row(x,btn('data-cf="'+x+':"','상관없음',!c)+CF[x].map(function(v){return btn('data-cf="'+x+':'+v+'"',v,c&&c[1]===v)}).join(''))}).join('')}
    if(n===3){q='어느 위젯이 함께 바뀔까요?';h='<div class="wz-c">'+S.w.map(function(w,i){var no=w.k!==k,on=d.w[i]&&!no;return '<button data-vw="'+i+'" class="wz-o'+(on?' on':'')+'"'+(no?' disabled':'')+'>'+(on?'✓ ':'')+nm(w)+'<small>'+(no?w.d+' 데이터라 고를 수 없음':w.v&&w.v!==old?'지금은 변수 ‘'+w.v+'’를 따름':on?'값을 따라 바뀜':'지금은 항상 모든 '+w.k)+'</small></button>'}).join('')+'</div>'}
    if(n===4){q='이름과 처음 값은 무엇으로 할까요?';h=row('이름','<input data-vn="1" maxlength="12" aria-label="변수 이름" value="'+d.n+'">')+row('처음 값',['전체'].concat(ok).map(function(x){return btn('data-vd="'+x+'"',x,x===d.d)}).join(''))}
    var c=d.c.map(function(x){return x[1]}).join(', '),live=!k?'':'<div class="wz-l"><section><h6>고를 수 있는 '+k+'</h6><table class="wz-raw"><tr><th>이름</th><th>용도</th><th>위치</th></tr>'+TGT[k].map(function(t){var on=ok.indexOf(t[0])>=0;return '<tr class="'+(on?'':'off')+'"><td class="'+(on?'on v':'')+'">'+t[0]+'</td><td>'+t[1]+'</td><td>'+t[2]+'</td></tr>'}).join('')+'</table><p class="wz-cap">3개 가운데 <b>'+ok.length+'개</b>만 고를 수 있습니다.</p></section><i class="wz-a" aria-hidden="true"></i><section class="r"><h6>값을 바꾸면</h6><ul class="wz-w">'+S.w.map(function(w,i){var on=d.w[i];return '<li class="'+(on?'on':'')+'"><b>'+nm(w)+'</b><span>'+(on?'함께 바뀜':'그대로')+'</span></li>'}).join('')+'</ul></section></div>';
    return maker('vs',n,[['무엇을',k],['어디까지',k?(c||'모든 '+k):''],['어느 위젯',k?(cn?cn+'개':'없음'):''],['이름',d.n]],!k,q,h,n>1&&er?er:'','<button class="ex-btn ghost" data-no="1">취소</button>'+(d.i>=0?'<button class="ex-btn ghost" data-vdel="1">지우기</button>':'')+'<span></span>'+(n<4?'<button class="ex-btn" data-vx="1"'+(!k||!ok.length?' disabled':'')+'>다음</button>':'')+'<button class="ex-btn'+(n<4?' ghost':'')+'" data-vadd="1"'+(er?' disabled':'')+'>'+(d.i<0?'변수 만들기':'고친 대로 적용')+'</button>',live)}
  function packs(){return '<div class="wz-pk">'+VP.map(function(v){return '<article data-vpn="'+v.n+'"><b>'+v.n+'</b><p>'+v.d+'</p><table><tr><th>어떤 데이터</th><th>어느 부분</th><th>어떤 모양</th></tr>'+v.w.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+ico(x[2])+TY[x[2]].n+'</td></tr>'}).join('')+'</table><button class="ex-btn">불러오기</button></article>'}).join('')+'</div>'}
  var T={home:'운영 대시보드',widget:S.wz&&S.wz.i>=0?'위젯 고치기':'위젯 만들기',variable:S.nv&&S.nv.i>=0?'변수 고치기':'변수 만들기',pack:'위젯 묶음 고르기'}[S.at],home=S.at==='home',ps=psOf(S);
  var head='<div class="dx-h"><h4>'+T+'</h4>'+(home?(S.saved!==snap(S)?'<button class="dx-lk" data-dx="reset">처음 상태로</button>':'')+'<button class="ex-btn" data-nw="1">위젯 만들기</button><button class="ex-btn ghost" data-nv="1">변수 만들기</button><button class="ex-btn ghost" data-pk="1">묶음 불러오기</button>':S.at==='pack'?'<button class="ex-btn ghost" data-savevp="1">지금 화면을 묶음으로 저장</button><button class="ex-btn ghost" data-no="1">닫기</button>':'')+'</div>';
  if(!home)return shell('dash','대시보드 / <b>운영 대시보드</b>','<div class="dx">'+head+(S.at==='widget'?widget():S.at==='variable'?variable():packs())+'</div>');
  var bar='<div class="dx-f">'+S.vars.map(function(v,i){return '<div class="dx-v"><label>'+v.n+sel('data-var="'+v.n+'"',['전체'].concat(vlist(v.k,v.c)),v.v)+'</label><button class="dx-lk" data-ve="'+i+'" aria-label="변수 '+v.n+' 고치기">고치기</button></div>'}).join('')+
    (S.pr.length?'<label>자주 보는 값'+sel('data-ps="1"',(ps?[]:['고르기']).concat(['기본'],S.pr.map(function(p){return p.n})),ps||'고르기')+'</label>':'')+(ps?'':'<button class="dx-lk" data-psv="1">이 값 저장</button>')+
    '<span class="dx-d" role="group" aria-label="기간">'+[['all','한 달',0,29],['week','11/10 – 11/16',9,15],['day','11/14 하루',13,13]].map(function(q){return '<button data-q="'+q[0]+'" class="'+(ra===q[2]&&rb===q[3]?'on':'')+'">'+q[1]+'</button>'}).join('')+'</span></div>';
  return shell('dash','대시보드 / <b>운영 대시보드</b>','<div class="dx">'+head+bar+'<p class="dx-m'+(S.msg?' on':'')+'" role="status">'+(S.msg||root.dataset.lite?'위쪽 값을 바꾸면 연결한 위젯만 바뀝니다. 그래프를 누르면 같은 날의 값을 함께 봅니다.':'위쪽 값을 바꾸면 연결한 위젯만 바뀝니다. 위젯은 끌어서 옮기고, 그래프에 마우스를 올리면 같은 날의 값을 함께 봅니다.')+'</p><div class="dx-c">'+(S.w.map(card).join('')||'<p class="wz-h">‘위젯 만들기’를 눌러 첫 위젯을 놓아 보세요.</p>')+'</div></div>')}
function bindDash(root,S,re){
  function all(q,f){root.querySelectorAll(q).forEach(function(e){f(e,e.dataset)})}
  function on(q,f){var b=root.querySelector(q);if(b)b.onclick=f}
  function click(q,f){all(q,function(b,d){b.onclick=function(e){e.stopPropagation();f(d,b)}})}
  /* 바뀐 위젯과 그대로인 위젯 표시 */
  function mark(f){re();root.querySelectorAll('.dx-c .dx-w').forEach(function(e,i){e.classList.add(f(S.w[i],i)?'dt-upd':'dt-keep')})}
  function show(f){re();root.querySelectorAll('.dx-c .dx-w').forEach(function(e,i){if(f(S.w[i],i))e.classList.add('hi')})}
  function home(m){S.at='home';S.wz=null;S.nv=null;S.msg=m||''}
  function cp(x){return JSON.parse(JSON.stringify(x))}
  on('[data-no]',function(){home();re()});
  on('[data-dx]',function(){fresh(S);re()});
  /* 위젯 */
  var z=S.wz,w=z&&z.w;
  function vfor(k){var q=S.vars.filter(function(v){return v.k===k})[0];return q?q.n:''}
  on('[data-nw]',function(){S.wz={i:-1,s:1,w:mkw('서버 상태','CPU 사용률','ts',{v:vfor('서버')})};S.at='widget';re()});
  function edit(i){S.wz={i:i,s:1,w:cp(S.w[i])};S.at='widget';re()}
  if(!root.dataset.lite)click('.dx-c [data-w]',function(d){edit(+d.w)});
  cross();drag();click('[data-we]',function(d){edit(+d.we)});
  function set(f){return function(d){z.note='';f(d);re()}}
  click('[data-st]',set(function(d){z.s=+d.st}));
  on('[data-nx]',function(){z.s++;z.note='';re()});
  /* 데이터를 바꾸면 그 데이터에 있는 값, 대상, 모양으로 맞춤 */
  click('[data-ds]',set(function(d){var D=DS[d.ds];if(d.ds===w.d)return;z.w=w=mkw(d.ds,D.m.indexOf(w.m)>=0?w.m:D.m[0],D.t.indexOf(w.t)>=0?w.t:D.t[0],{v:vfor(D.k)})}));
  click('[data-sm]',set(function(d){w.m=d.sm}));click('[data-tg]',set(function(d){w.v=d.tg}));click('[data-sp]',set(function(d){w.p=d.sp==='1'}));
  click('[data-ct]',set(function(d){var y=TY[d.ct],sr=w.sr,lost=Object.keys(w.op).filter(function(x){return w.op[x]&&y.op.indexOf(x)<0}),c=[];if(d.ct===w.t)return;
    if(TY[w.t].np&&!y.np)w.p=true;w.t=d.ct;w.st=(y.st||[''])[0];if(y.sr.indexOf(sr)<0)w.sr=y.sr[0]||'';lost.forEach(function(x){delete w.op[x]});
    if(sr&&w.sr&&sr!==w.sr)c.push('이 모양에서는 여러 대를 ‘'+SN[w.sr]+'’'+jo(SN[w.sr],'으로','로')+' 보여 줍니다.');if(lost.length)c.push('이 모양에 없는 ‘'+lost[0]+'’'+jo(lost[0],'은','는')+' 뺐습니다.');z.note=c.join(' ')}));
  click('[data-sty]',set(function(d){w.st=d.sty}));click('[data-sr]',set(function(d){w.sr=d.sr}));click('[data-op]',set(function(d){w.op[d.op]=!w.op[d.op]}));
  on('[data-put]',function(){var i=z.i;if(i<0){S.w.unshift(w);i=0}else S.w[i]=w;home('‘'+w.m+'’ 위젯을 '+(z.i<0?'맨 앞에 놓았습니다.':'고쳤습니다.'));show(function(x,j){return j===i})});
  on('[data-del]',function(){S.un=[z.i,S.w.splice(z.i,1)[0]];home('‘'+S.un[1].m+'’ 위젯을 지웠습니다. <button data-undo="1">되돌리기</button>');re()});
  on('[data-undo]',function(){if(!S.un)return;var i=S.un[0];S.w.splice(i,0,S.un[1]);S.un=null;S.msg='지운 위젯을 되돌렸습니다.';show(function(x,j){return j===i})});
  /* 값 고르기 */
  all('[data-var]',function(s){s.onchange=function(){var v=S.vars.filter(function(x){return x.n===s.dataset['var']})[0];v.v=s.value;var n=S.w.filter(function(w){return w.v===v.n}).length;S.msg=n?'‘'+v.n+'’에 연결한 위젯 '+n+'개만 바뀌었습니다.':'‘'+v.n+'’에 연결한 위젯이 없어 화면은 그대로입니다.';mark(function(w){return w.v===v.n})}});
  click('[data-q]',function(d,b){S.rng={all:[0,29],week:[9,15],day:[13,13]}[d.q];S.msg='기간을 따르는 위젯 '+S.w.filter(function(w){return w.p}).length+'개만 바뀌었습니다.';mark(function(w){return w.p})});
  on('[data-psv]',function(){var v={},t=[];S.vars.forEach(function(x){v[x.n]=x.v;if(x.v!==x.d)t.push(x.v)});var n=t.join(' + ')||'전체';S.pr=S.pr.filter(function(p){return p.n!==n});S.pr.push({n:n,v:v});S.msg='‘'+n+'’'+jo(n,'을','를')+' 자주 보는 값으로 저장했습니다.';re()});
  all('[data-ps]',function(b){b.onchange=function(){var p=S.pr.filter(function(x){return x.n===b.value})[0],ch=[];if(!p&&b.value!=='기본')return;S.vars.forEach(function(v){var q=p&&p.v[v.n]||v.d;if(q!=='전체'&&vlist(v.k,v.c).indexOf(q)<0)q=v.d;if(q!==v.v)ch.push(v.n);v.v=q});S.msg='‘'+b.value+'’ 값으로 한 번에 바꿨습니다.';mark(function(w){return ch.indexOf(w.v)>=0})}});
  /* 변수 */
  var d=S.nv;
  on('[data-nv]',function(){S.nv=vopen(S,-1);S.at='variable';re()});
  click('[data-ve]',function(x){S.nv=vopen(S,+x.ve);S.at='variable';re()});
  click('[data-vs]',function(x){d.s=+x.vs;re()});on('[data-vx]',function(){d.s++;re()});
  click('[data-vk]',function(x){var k=x.vk;if(k!==d.k){if(!d.n||d.n===d.k||d.n===d.k+' 2')d.n=S.vars.some(function(v,i){return i!==d.i&&v.n===k})?k+' 2':k;d.k=k;d.c=[];d.d='전체';d.w={}}re()});
  click('[data-cf]',function(x){var q=x.cf.split(':');d.c=d.c.filter(function(c){return c[0]!==q[0]});if(q[1])d.c.push(q);if(d.d!=='전체'&&vlist(d.k,d.c).indexOf(d.d)<0)d.d='전체';re()});
  click('[data-vw]',function(x){if(d.w[x.vw])delete d.w[x.vw];else d.w[x.vw]=1;re()});
  click('[data-vd]',function(x){d.d=x.vd;re()});
  all('[data-vn]',function(b){b.oninput=function(){d.n=b.value.replace(/["'<>&]/g,'');if(d.n!==b.value)b.value=d.n;var er=verr(S),e=root.querySelector('.wz-s li:last-child b');if(e)e.textContent=d.n||'고르기 전';root.querySelector('.wz-n').textContent=er;root.querySelector('[data-vadd]').disabled=!!er}});
  on('[data-vdel]',function(){var o=S.vars.splice(d.i,1)[0],n=0;S.w.forEach(function(w){if(w.v===o.n){w.v='';n++}});home('변수 ‘'+o.n+'’'+jo(o.n,'을','를')+' 지웠습니다.'+(n?' 연결했던 위젯 '+n+'개는 모든 '+o.k+jo(o.k,'을','를')+' 보여 줍니다.':''));re()});
  on('[data-vadd]',function(){if(verr(S))return;var nw=d.i<0,o=nw?mkv(d.k):S.vars[d.i],old=o.n,n=0;o.n=d.n.trim();o.k=d.k;o.c=d.c;if(nw||o.v===o.d||(o.v!=='전체'&&vlist(o.k,o.c).indexOf(o.v)<0))o.v=d.d;o.d=d.d;if(nw)S.vars.push(o);
    if(old!==o.n)S.pr.forEach(function(p){if(old in p.v){p.v[o.n]=p.v[old];delete p.v[old]}});
    S.w.forEach(function(w,i){if(d.w[i]){w.v=o.n;w.k=o.k;n++}else if(!nw&&w.v===old)w.v=''});
    home('변수 ‘'+o.n+'’'+jo(o.n,'을','를')+' '+(nw?'만들었습니다.':'고쳤습니다.')+(n?' 위쪽에서 값을 바꿔 보세요.':' 아직 연결한 위젯이 없습니다.'));show(function(w){return w.v===o.n})});
  /* 그래프 하나에서 고른 날을 다른 그래프에도 세로선과 값으로 표시. 손을 떼거나 나가면 기간 평균으로 돌아감 */
  function cross(){var G=[].map.call(root.querySelectorAll('.dx-c .wz-ch'),function(e){var g=e.nextElementSibling,l=document.createElement('i');l.className='dx-hl';e.appendChild(l);return {e:e,s:e.querySelector('svg'),l:l,q:JSON.parse(e.dataset.hv),n:g.querySelector('span'),b:[].slice.call(g.querySelectorAll('b')),t:g.innerHTML,g:g}}),pin=false;
    function off(){pin=false;G.forEach(function(c){c.l.classList.remove('on');c.n.textContent='기간 평균';c.b.forEach(function(b,i){b.textContent=c.v[i]});c.g.classList.remove('at')})}
    G.forEach(function(c){c.v=c.b.map(function(b){return b.textContent})});
    function at(c,k){G.forEach(function(x){var n=x.q.s[0].length,j=x.q.o===c.q.o?k-(x.q.o?0:x.q.a):-1,ok=j>=0&&j<n&&(!x.q.o||x.q.a===c.q.a);x.l.classList.toggle('on',ok);x.g.classList.toggle('at',ok);
      if(!ok){x.n.textContent='기간 평균';x.b.forEach(function(b,i){b.textContent=x.v[i]});return}
      var p=x.q.b?(j+.5)/n:n<2?.5:j/(n-1);x.l.style.left=x.s.getBoundingClientRect().left-x.e.getBoundingClientRect().left+p*x.s.getBoundingClientRect().width+'px';
      x.n.textContent=x.q.o?'11/'+(x.q.a+1)+' '+j*2+'시':'11/'+(k+1);x.b.forEach(function(b,i){b.textContent=x.q.s[i][j].toLocaleString()+x.q.u})})}
    function key(c,ev){var R=c.s.getBoundingClientRect(),n=c.q.s[0].length,p=Math.max(0,Math.min(1,(ev.clientX-R.left)/R.width)),j=c.q.b?Math.min(n-1,Math.floor(p*n)):Math.round(p*(n-1));return c.q.o?j:c.q.a+j}
    G.forEach(function(c){c.s.onpointermove=function(ev){if(!pin||ev.pointerType==='touch')at(c,key(c,ev))};
      c.s.onpointerleave=function(ev){if(!pin&&ev.pointerType!=='touch')off()};
      c.s.onclick=function(ev){ev.stopPropagation();if(pin&&ev.isTrusted&&!root.dataset.lite){off();return}pin=true;at(c,ev.isTrusted&&ev.clientX?key(c,ev):c.q.o?6:Math.min(c.q.a+c.q.s[0].length-1,Math.max(c.q.a,13)))}})}
  /* 손잡이를 끌거나 화살표 키로 위젯 순서를 바꿈 */
  function drag(){var box=root.querySelector('.dx-c');if(!box||root.dataset.lite)return;
    function done(id){var o=[].map.call(box.querySelectorAll('.dx-w'),function(e){return +e.dataset.w}),n=o.indexOf(id),t=box.querySelector('[data-w="'+id+'"] header b').textContent;if(n===id)return;S.w=o.map(function(i){return S.w[i]});S.msg='‘'+t+'’ 위젯을 '+(n+1)+'번째 자리로 옮겼습니다.';show(function(w,i){return i===n});return n}
    all('[data-mv]',function(g,d){var id=+d.mv;g.onclick=function(e){e.stopPropagation()};
      g.onkeydown=function(e){var v={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(!v)return;e.preventDefault();var c=g.closest('.dx-w'),s=v<0?c.previousElementSibling:c.nextElementSibling;if(!s)return;v<0?s.before(c):s.after(c);var n=done(id),b=root.querySelector('[data-mv="'+n+'"]');if(b)b.focus()};
      g.onpointerdown=function(e){if(e.button)return;e.preventDefault();var c=g.closest('.dx-w'),x=e.clientX,y=e.clientY,l=c.offsetLeft,t=c.offsetTop;c.classList.add('drag');
        function mv(ev){c.style.transform='none';var cx=ev.clientX,cy=ev.clientY;var o=[].filter.call(box.children,function(k){if(k===c)return false;var R=k.getBoundingClientRect();return cx>R.left&&cx<R.right&&cy>R.top&&cy<R.bottom})[0];
          if(o){var a=[].indexOf.call(box.children,c),b=[].indexOf.call(box.children,o);a<b?o.after(c):o.before(c)}
          c.style.transform='translate('+(cx-x+l-c.offsetLeft)+'px,'+(cy-y+t-c.offsetTop)+'px)'}
        function up(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);c.classList.remove('drag');c.style.transform='';done(id)}
        addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}})}
  /* 묶음 */
  on('[data-pk]',function(){S.at='pack';re()});
  all('[data-vpn]',function(e){e.querySelector('button').onclick=function(){var v=VP.filter(function(x){return x.n===e.dataset.vpn})[0],vn=v.k,mv=false;if(v.k){var h=S.vars.filter(function(x){return x.k===v.k})[0];if(h)vn=h.n;else{S.vars.push(mkv(v.k));mv=true}}
    v.w.slice().reverse().forEach(function(x){S.w.unshift(x[3]?JSON.parse(x[3]):mkw(x[0],x[1],x[2],{v:vn}))});v.w.forEach(function(x){if(x[3]){var q=JSON.parse(x[3]);if(q.v&&!S.vars.some(function(z){return z.n===q.v}))S.vars.push(mkv(q.k,{n:q.v}))}});
    var n=v.w.length;home('위젯 '+n+'개'+(mv?'와 변수 ‘'+v.k+'’':'')+'를 한 번에 놓았습니다.');show(function(x,i){return i<n})}});
  on('[data-savevp]',function(){var n=VP.filter(function(v){return v.mine}).length+1;VP.unshift({n:'내 묶음 '+n,mine:1,d:'지금 화면의 위젯 '+S.w.length+'개',k:'',w:S.w.map(function(w){return [w.d,w.m,w.t,JSON.stringify(w)]})});re()});
}

/* ---------- 데이터 모니터링 ---------- */
var ENG=['Oracle','MySQL','PostgreSQL','Tibero','Altibase','MongoDB','Redis','ClickHouse'];
var INST=[];(function(){var st='nnnnwnnnnndnnnnwnnnnnnnndnnnnnwn',DR=['Active Session 임계 초과','Connection Pool 고갈','Lock Wait 급증'],WR=['CPU 사용률 82%','Slow Query 증가','디스크 사용률 88%','Replication 지연 12s'],di=0,wi=0;for(var i=0;i<32;i++){var e=ENG[i%8],sv=st[i]==='d'?'위험':st[i]==='w'?'주의':'정상';INST.push({n:e.toLowerCase().slice(0,5)+'-prd-'+(10+i),e:e,s:sv,host:'db-host-'+(11+i),grp:['결제','주문','회원','정산'][i%4],why:sv==='위험'?DR[di++%3]:sv==='주의'?WR[wi++%4]:'',ago:sv==='위험'?(3+i%5)+'분 전':sv==='주의'?(10+i%9)+'분 전':''})}})();
function Mon(root,S){
  if(!S.eng)S.eng=ENG.slice();if(!S.mt)S.mt='info';
  var all=INST.filter(function(x){return S.eng.indexOf(x.e)>=0});
  var cnt={정상:0,주의:0,위험:0};all.forEach(function(x){cnt[x.s]++});
  var R={위험:0,주의:1,정상:2},f=S.f||'문제';
  var list=all.filter(function(x){return f==='전체'||(f==='문제'?x.s!=='정상':x.s===f)}).sort(function(a,b){return R[a.s]-R[b.s]});
  var top=all.filter(function(x){return x.s==='위험'})[0];
  var hex=all.map(function(x,i){return '<button class="hx '+(x.s==='위험'?'hd':x.s==='주의'?'hw':'hn')+(S.sel===x.n?' on':'')+'" data-i="'+x.n+'" title="'+x.n+'"><span>'+x.e.slice(0,2)+'</span></button>'}).join('');
  var d=INST.filter(function(x){return x.n===S.sel})[0],panel='';
  if(d){var tabs=[['info','기본 정보'],['alarm','알람'],['metric','메트릭'],['log','로그']];
    var body=S.mt==='info'?(d.why?'<p class="ex-why '+(d.s==='위험'?'cd':'cw')+'"><b>'+d.s+'</b> '+d.why+' · '+d.ago+'</p>':'')+'<dl class="ex-dl"><dt>인스턴스</dt><dd>'+d.n+'</dd><dt>엔진</dt><dd>'+d.e+'</dd><dt>호스트</dt><dd>'+d.host+'</dd><dt>업무</dt><dd>'+d.grp+'</dd><dt>상태</dt><dd class="'+(d.s==='위험'?'cd':d.s==='주의'?'cw':'cn')+'">'+d.s+'</dd></dl>':
      S.mt==='alarm'?(d.s==='정상'?'<p class="ex-sm">최근 1시간 알람 없음</p>':'<ul class="ex-al"><li class="'+(d.s==='위험'?'cd':'cw')+'"><b>'+(d.s==='위험'?'Critical':'Warning')+'</b> '+d.why+'<small>'+d.ago+'</small></li><li class="cw"><b>Warning</b> CPU 사용률 82%<small>12분 전</small></li></ul>'):
      S.mt==='metric'?['CPU 사용률','Active Session','Lock Wait'].map(function(m,j){return '<div class="ex-mm"><p>'+m+'</p>'+line(spark(j+d.n.length,30,8,d.s==='위험'?70:40),['#6ea8fe','#7ee0b5','#f6c86b'][j])+'</div>'}).join(''):
      '<pre class="ex-log">'+(d.e==='Tibero'?'[TBR] lock wait detected session=184\n':'')+'2026-08-08 07:22:01 WARN  slow query 2.4s\n2026-08-08 07:22:04 INFO  checkpoint done\n2026-08-08 07:22:09 '+(d.s==='정상'?'INFO  connections 128':'ERROR connection pool exhausted')+'</pre>';
    panel='<aside class="ex-pn"><div class="ex-pnh"><b>'+d.n+'</b><span>'+d.e+'</span><button data-close="1">×</button></div><div class="ex-pnt">'+tabs.map(function(t){return '<a data-mt="'+t[0]+'" class="'+(S.mt===t[0]?'on':'')+'">'+t[1]+'</a>'}).join('')+'</div><div class="ex-pnb">'+body+'</div>'+
      '<div class="ex-pnf"><button class="ex-btn ghost" data-go="dash">대시보드로 이어 분석</button>'+'</div></aside>'}
  return shell('mon','데이터베이스 / <b>인스턴스</b>','<div class="ex-mon"><aside class="ex-flt"><p class="ex-pg">데이터베이스 타입</p>'+ENG.map(function(e){return '<label class="ex-ck"><input type="checkbox" data-eng="'+e+'"'+(S.eng.indexOf(e)>=0?' checked':'')+'> '+e+'</label>'}).join('')+'</aside>'+
    '<div class="ex-mc">'+(top?'<div class="ex-alert"><span class="cd">●</span><b>지금 볼 것</b> 위험 '+cnt.위험+' · 주의 '+cnt.주의+' · 가장 급한 것 <b>'+top.n+'</b> '+top.why+' ('+top.ago+')<span class="sp"></span><button class="ex-btn" data-i="'+top.n+'" data-alarm="1">바로 열기</button></div>':'')+'<div class="ex-sum">'+[['전체',all.length,''],['주의',cnt.주의,'cw'],['위험',cnt.위험,'cd'],['정상',cnt.정상,'cn']].map(function(c){return '<button data-f="'+c[0]+'" class="'+(f===c[0]?'on':'')+'"><span>'+c[0]+'</span><b class="'+c[2]+'">'+c[1]+'</b></button>'}).join('')+'</div>'+
    '<p class="ex-pg">인스턴스 맵 <small>육각형을 누르면 화면을 떠나지 않고 오른쪽에 상세가 열립니다</small></p><div class="hxs">'+hex+'</div>'+
    '<p class="ex-pg">인스턴스 목록 <small>'+(f==='문제'?'문제 있는 것만 · 위험부터':f==='전체'?'전체 · 위험부터':f+'만')+' · 행을 누르면 오른쪽에 상세</small>'+(f!=='전체'?' <a class="ex-lk" data-f="전체">전체 보기</a>':' <a class="ex-lk" data-f="문제">문제만 보기</a>')+'</p><table class="ex-t ex-il"><tr><th>상태</th><th>Instance</th><th>문제</th><th>Engine</th><th>Host</th></tr>'+list.map(function(x){var c=x.s==='위험'?'cd':x.s==='주의'?'cw':'cn';return '<tr data-i="'+x.n+'" class="'+(S.sel===x.n?'on ':'')+(x.s==='위험'?'rd':x.s==='주의'?'rw':'')+'"><td class="'+c+'">● '+x.s+'</td><td>'+x.n+'</td><td>'+(x.why?x.why+' <small>'+x.ago+'</small>':'<span class="ex-sm">없음</span>')+'</td><td>'+x.e+'</td><td>'+x.host+'</td></tr>'}).join('')+'</table></div>'+panel+'</div>')}
function bindMon(root,S,re,go){
  root.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){S.sel=b.dataset.i;var d=INST.filter(function(x){return x.n===S.sel})[0];S.mt=d&&d.s!=='정상'?'alarm':'info';re()}});
  root.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){S.f=b.dataset.f;re()}});
  root.querySelectorAll('[data-eng]').forEach(function(c){c.onchange=function(){var e=c.dataset.eng;S.eng=c.checked?S.eng.concat([e]):S.eng.filter(function(x){return x!==e});re()}});
  root.querySelectorAll('[data-mt]').forEach(function(a){a.onclick=function(){S.mt=a.dataset.mt;re()}});
  var c=root.querySelector('[data-close]');if(c)c.onclick=function(){S.sel=null;re()};
  var g=root.querySelector('[data-go]');if(g)g.onclick=function(){go('dash')};
}

/* ---------- 에이전트 운영 ---------- */
var AG=[['DB','ora-agent','db-prd-01','5.2.1','정상'],['DB','mysql-agent','db-prd-02','5.2.1','정상'],['DB','pg-agent','db-prd-03','5.1.8','오류'],['APM','java-agent','was-01','4.9.0','정상'],['APM','java-agent','was-02','4.9.0','응답 불가'],
 ['Kubernetes','k8s-agent','node-pool-a','3.4.2','정상'],['Kubernetes','k8s-agent','node-pool-b','3.4.2','중단'],['Network','net-agent','sw-core-01','2.0.7','정상'],['Cloud','aws-agent','aws-ap-ne-2','1.6.3','정상']];
function Agent(root,S){
  if(!S.ag)S.ag=AG.map(function(a,i){var tl=[{t:'2024-08-01 10:12',f:'설치',to:'정상',by:'admin',why:'에이전트 설치 '+a[3]}],lg=['2024-08-01 10:12:03 INFO  agent '+a[1]+' '+a[3]+' started','2024-08-01 10:12:05 INFO  registered to exemONE server'];
      if(a[4]==='오류'){tl.push({t:'2024-09-12 09:41',f:'정상',to:'오류',by:'system',why:'수집 모듈 패키지 검증 실패'});lg.push('2024-09-12 09:41:17 ERROR package checksum mismatch (collector-5.1.8.jar)')}
      if(a[4]==='응답 불가'){tl.push({t:'2024-09-12 11:05',f:'정상',to:'응답 불가',by:'system',why:'heartbeat 30초 동안 없음'});lg.push('2024-09-12 11:05:30 WARN  heartbeat timeout 30s')}
      if(a[4]==='중단'){tl.push({t:'2024-09-11 18:20',f:'정상',to:'중단',by:'admin',why:'사용자가 중지'});lg.push('2024-09-11 18:20:02 INFO  agent stopped by admin')}
      return {i:i,p:a[0],n:a[1],h:a[2],v:a[3],s:a[4],ck:false,tl:tl,lg:lg,ph:[]}});if(!S.at)S.at='list';if(!S.hist){S.hist=[];var sr=[];S.ag.forEach(function(x){if(x.s==='오류')sr.push({i:x.i,h:x.h,n:x.n,to:'',ok:false,res:'패치 실패',log:'package checksum mismatch'});});S.ag.filter(function(x){return x.s==='정상'}).slice(0,2).forEach(function(x){sr.push({i:x.i,h:x.h,n:x.n,to:'→ '+x.v,ok:true,res:'성공',log:'package verified · done'});x.ph.push({act:'패치',t:'2024-09-12 09:40',v:x.v,ok:true,res:'성공'})});S.ag.forEach(function(x){if(x.s==='오류')x.ph.push({act:'패치',t:'2024-09-12 09:40',v:x.v,ok:false,res:'패치 실패'})});if(sr.length)S.hist.push({id:1,act:'패치',at:'2024-09-12 09:40',r:sr});}
  var tabs='<div class="ex-ptab tabsbig"><a data-at="list" class="'+(S.at==='list'?'on':'')+'">에이전트 목록</a><a data-at="hist" class="'+(S.at==='hist'?'on':'')+'">패치 결과 이력 <b>'+S.hist.length+'</b></a></div>';
  var stc=function(s){return s==='정상'?'cn':s==='오류'?'cd':s==='응답 불가'?'cw':'cg'};
  var inner;
  if(S.at==='list'){var n=S.ag.filter(function(a){return a.ck}).length;
    inner='<div class="ex-bar"><span>플랫폼</span>'+['전체','DB','APM','Kubernetes','Network','Cloud'].map(function(p){return '<button class="ex-chip'+((S.pf||'전체')===p?' on':'')+'" data-pf="'+p+'">'+p+'</button>'}).join('')+'<span class="sp"></span><span class="ex-ro">'+(n?n+'개 선택':'목록에서 고르면 켜집니다')+'</span>'+
      ['패치','재기동','중지'].map(function(a){return '<button class="ex-btn'+(a==='패치'?'':' ghost')+'" data-run="'+a+'"'+(n?'':' disabled')+'>'+a+'</button>'}).join('')+'</div>'+(S.msg?'<p class="ex-msg">'+S.msg+'</p>':'')+
      '<table class="ex-t ex-ag"><tr><th><input type="checkbox" data-all="1"></th><th>플랫폼</th><th>에이전트</th><th>서버</th><th>버전</th><th>상태</th></tr>'+S.ag.filter(function(a){return !S.pf||S.pf==='전체'||a.p===S.pf}).map(function(a){return '<tr class="'+(S.sd===a.i?'on':'')+'"><td><input type="checkbox" data-ck="'+a.i+'"'+(a.ck?' checked':'')+'></td><td>'+a.p+'</td><td><a class="ex-lk" data-sd="'+a.i+'">'+a.n+'</a></td><td>'+a.h+'</td><td>'+a.v+'</td><td><span class="ex-st '+stc(a.s)+'">'+a.s+'</span></td></tr>'}).join('')+'</table>'+
      '<p class="ex-hint">에이전트 이름을 누르면 상태 전이, 패치 결과, 로그가 오른쪽에 열립니다. 상태 네 가지 · 정상, 오류, 응답 불가, 중단. 패치는 대상 서버에 올라간 패키지가 맞는지 먼저 확인한 뒤 버전을 올립니다.</p>'}
  else inner=S.hist.length?S.hist.slice().reverse().map(function(j){return '<div class="ex-job"><div class="ex-jh"><b>'+j.act+'</b><span>'+j.at+' · 대상 '+j.r.length+'개 · 성공 '+j.r.filter(function(r){return r.ok}).length+'</span></div><table class="ex-t"><tr><th>서버</th><th>에이전트</th><th>결과</th><th>로그</th><th>후속 조치</th></tr>'+
      j.r.map(function(r){return '<tr><td><a class="ex-lk" data-sd="'+r.i+'">'+r.h+'</a></td><td>'+r.n+' '+(r.to||'')+'</td><td class="'+(r.ok?'cn':'cd')+'">'+r.res+'</td><td class="ex-sm">'+r.log+'</td><td>'+(r.ok?'':'<button class="ex-btn ghost" data-fix="'+j.id+':'+r.i+'">'+(r.res==='응답 불가'||r.res==='패치 실패'?'재배포':'재시도')+'</button>')+'</td></tr>'}).join('')+'</table></div>'}).join(''):'<p class="ex-hint">아직 실행한 작업이 없습니다. 목록에서 대상을 골라 패치해 보세요.</p>';
  var dp='';var a=S.sd!=null?S.ag[S.sd]:null;if(a){if(!S.dt)S.dt='tl';
    var body=S.dt==='tl'?'<ol class="ex-tl">'+a.tl.slice().reverse().map(function(x){return '<li><span class="ex-sm">'+x.t+' · '+x.by+'</span><b><span class="ex-st '+stc(x.f)+'">'+x.f+'</span> → <span class="ex-st '+stc(x.to)+'">'+x.to+'</span></b><small>'+x.why+'</small></li>'}).join('')+'</ol>':
      S.dt==='ph'?(a.ph.length?'<table class="ex-t"><tr><th>작업</th><th>시각</th><th>버전</th><th>결과</th></tr>'+a.ph.slice().reverse().map(function(p){return '<tr><td>'+p.act+'</td><td>'+p.t+'</td><td>'+p.v+'</td><td class="'+(p.ok?'cn':'cd')+'">'+p.res+'</td></tr>'}).join('')+'</table>':'<p class="ex-sm">아직 이 에이전트에 실행한 작업이 없습니다.</p>'):
      S.dt==='tg'?(function(){var m={DB:[['인스턴스',a.h.replace('db-','')+'-main'],['인스턴스',a.h.replace('db-','')+'-standby']],APM:[['WAS',a.h+'-was'],['애플리케이션',a.h+'-app']],Kubernetes:[['노드',a.h+'-1'],['노드',a.h+'-2'],['파드','monitoring-agent']],Network:[['장비',a.h]],Cloud:[['계정',a.h+' 계정'],['리전',a.h.replace('aws-','')]]}[a.p]||[];return '<table class="ex-t"><tr><th>종류</th><th>대상</th><th>수집</th></tr>'+m.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td class="'+(a.s==='정상'?'cn':'cd')+'">'+(a.s==='정상'?'수집 중':'수집 멈춤')+'</td></tr>'}).join('')+'</table><p class="ex-sm">이 에이전트가 모니터링하는 대상입니다. 에이전트 상태가 바뀌면 대상 수집도 함께 멈추는지 여기서 봅니다.</p>'})():
      '<pre class="ex-log">'+a.lg.join('\n')+'</pre>';
    dp='<aside class="ex-pn"><div class="ex-pnh"><b>'+a.n+'</b><span>'+a.h+' · '+a.v+'</span><button data-dclose="1">×</button></div><p class="ex-why '+stc(a.s)+'">지금 상태 <b>'+a.s+'</b>'+(a.tl.length>1?' · '+a.tl[a.tl.length-1].why:'')+'</p><div class="ex-pnt">'+[['tl','상태 전이'],['ph','패치 결과'],['tg','연결된 대상'],['lg','로그']].map(function(t){return '<a data-dt="'+t[0]+'" class="'+(S.dt===t[0]?'on':'')+'">'+t[1]+'</a>'}).join('')+'</div><div class="ex-pnb">'+body+'</div></aside>'}
  return shell('agent','설정 / <b>에이전트</b>','<div class="ex-agw"><div class="ex-agm">'+tabs+inner+'</div>'+dp+'</div>')}
function bindAgent(root,S,re){
  root.querySelectorAll('[data-at]').forEach(function(a){a.onclick=function(){S.at=a.dataset.at;S.msg='';re()}});
  root.querySelectorAll('[data-pf]').forEach(function(a){a.onclick=function(){S.pf=a.dataset.pf;re()}});
  root.querySelectorAll('[data-ck]').forEach(function(c){c.onchange=function(){S.ag[+c.dataset.ck].ck=c.checked;re()}});
  var al=root.querySelector('[data-all]');if(al)al.onchange=function(){S.ag.forEach(function(a){if(!S.pf||S.pf==='전체'||a.p===S.pf)a.ck=al.checked});re()};
  if(S.cf){var bar=root.querySelector('.ex-bar');var sel=S.ag.filter(function(a){return a.ck});if(bar&&sel.length){var bad=sel.filter(function(a){return !(a.s==='정상'||a.s==='중단'&&S.cf!=='패치')});var cfd=document.createElement('div');cfd.className='ex-cf';cfd.innerHTML='<p class="ex-cft"><b>'+S.cf+' '+sel.length+'개를 진행할까요?</b> '+(S.cf==='패치'?'대상 서버에 올라간 패키지를 검증한 뒤 바꿉니다.':'지금 동작만 바꾸고 버전은 그대로입니다.')+'</p><ul>'+sel.map(function(a){var w=!(a.s==='정상'||a.s==='중단'&&S.cf!=='패치');return '<li><b>'+a.n+'</b><span>'+a.h+' · '+a.v+'</span><em class="'+(w?'cfw':'cfok')+'">지금 '+a.s+(w?' · 실패할 수 있음':'')+'</em></li>'}).join('')+'</ul><div class="ex-cfa"><button class="ex-btn ghost" data-cfx="1">취소</button><button class="ex-btn" data-cfgo="1">'+S.cf+' 시작</button></div>';bar.parentNode.insertBefore(cfd,bar.nextSibling);cfd.querySelector('[data-cfx]').onclick=function(){S.cf=null;re()};cfd.querySelector('[data-cfgo]').onclick=function(){var act=S.cf;cfd.querySelector('.ex-cft').innerHTML='<b>'+act+' 중</b> 대상마다 상태가 ‘'+act+' 중’으로 바뀌었습니다. 끝나면 결과 이력으로 넘어갑니다.';cfd.querySelectorAll('li em').forEach(function(e){e.className='cfp';e.textContent=act+' 중'});cfd.querySelector('.ex-cfa').remove();setTimeout(function(){S.cf=null;S.go=act;var rb=root.querySelector('[data-run="'+act+'"]');if(rb)rb.click()},1300)}}else S.cf=null} root.querySelectorAll('[data-run]').forEach(function(b){b.onclick=function(){if(S.go!==b.dataset.run){if(!S.ag.some(function(a){return a.ck}))return;S.cf=b.dataset.run;re();return}S.go=null;var act=b.dataset.run,id=S.hist.length+1,t=S.ag.filter(function(a){return a.ck});
    var tm='2024-09-12 14:0'+id;
    var r=t.map(function(a){var ok=a.s==='정상'||a.s==='중단'&&act!=='패치',res=ok?'성공':a.s==='응답 불가'?'응답 불가':act==='패치'?'패치 실패':'실패',from=a.s,v0=a.v;
      if(ok&&act==='패치'){var to=a.v.replace(/\d+$/,function(x){return +x+1});a.v=to}
      if(ok&&act==='중지')a.s='중단';if(ok&&act==='재기동')a.s='정상';
      var mid=act==='패치'?'패치 중':act==='재기동'?'재기동 중':'중지 중';
      a.tl.push({t:tm,f:from,to:mid,by:'admin',why:act+' 요청 · 작업 #'+id});
      a.tl.push({t:tm,f:mid,to:ok?a.s:from==='응답 불가'?'응답 불가':'오류',by:'system',why:ok?(act==='패치'?'패키지 검증 완료 · '+v0+' → '+a.v:act+' 완료'):(from==='응답 불가'?'에이전트 응답 없음 (30초)':'패키지 체크섬 불일치')});
      if(!ok&&from!=='응답 불가')a.s='오류';
      a.lg.push(tm+':01 INFO  '+act+' requested (job #'+id+')');
      a.lg.push(tm+':09 '+(ok?'INFO  '+(act==='패치'?'package verified · '+a.v:act+' done'):from==='응답 불가'?'WARN  agent no response (timeout 30s)':'ERROR package checksum mismatch'));
      a.ph.push({act:act,t:tm,v:act==='패치'?v0+(ok?' → '+a.v:''):a.v,ok:ok,res:res});
      return {i:a.i,h:a.h,n:a.n,to:act==='패치'&&ok?'→ '+a.v:'',ok:ok,res:res,log:ok?'package verified · done':a.s==='응답 불가'?'agent no response (timeout 30s)':'package checksum mismatch'}});
    S.ag.forEach(function(a){a.ck=false});S.hist.push({id:id,act:act,at:'2024-09-12 14:0'+id,r:r});S.at='hist';re()}});
  root.querySelectorAll('[data-fix]').forEach(function(b){b.onclick=function(){var k=b.dataset.fix.split(':'),j=S.hist.filter(function(x){return x.id===+k[0]})[0],r=j.r.filter(function(x){return x.i===+k[1]})[0],a=S.ag[r.i];
    var tm='2024-09-12 14:3'+j.id;a.tl.push({t:tm,f:a.s,to:'정상',by:'admin',why:b.textContent+' 성공 · 작업 #'+j.id});a.lg.push(tm+':05 INFO  redeployed package · verified');a.ph.push({act:b.textContent,t:tm,v:a.v,ok:true,res:'성공'});
    r.ok=true;r.res=b.textContent+' 성공';r.log='redeployed package · verified';a.s='정상';re()}});
  root.querySelectorAll('[data-sd]').forEach(function(x){x.onclick=function(e){e.stopPropagation();S.sd=+x.dataset.sd;re()}});
  root.querySelectorAll('[data-dt]').forEach(function(x){x.onclick=function(){S.dt=x.dataset.dt;re()}});
  var dc=root.querySelector('[data-dclose]');if(dc)dc.onclick=function(){S.sd=null;re()};
}

function Exem(root,view){var S={view:view||'dash',dash:{},mon:{},agent:{}};
  function re(){var v=S.view,st=S[v],f=document.activeElement,fs='';if(f&&f!==root&&root.contains(f))for(var i=0;i<f.attributes.length;i++){var t=f.attributes[i];if(/^data-/.test(t.name)){fs='['+t.name+'="'+CSS.escape(t.value)+'"]';break}}
    root.innerHTML=v==='dash'?Dash(root,st):v==='mon'?Mon(root,st):Agent(root,st);
    root.querySelectorAll('[data-ev]').forEach(function(a){a.onclick=function(){go(a.dataset.ev)}});
    if(v==='dash')bindDash(root,st,re);else if(v==='mon')bindMon(root,st,re,go);else bindAgent(root,st,re);
    if(fs){var g=root.querySelector(fs);if(g)g.focus({preventScroll:true})}
    if(root.onview)root.onview(v)}
  function go(v){S.view=v;re()}
  re();return {go:go}}
window.ExemApp=Exem;
/* 휴대폰: 만드는 단추 없이 다 만든 대시보드만 봄 */
window.ExemLite=function(root){var S={};root.dataset.lite='1';function re(){var t=document.createElement('div');t.innerHTML=Dash(root,S);root.innerHTML='';['.dx-f','.dx-m','.dx-c'].forEach(function(q){root.appendChild(t.querySelector(q))});bindDash(root,S,re)}re()};
})();



(function(){
function mount(p){var b=p.querySelector('.app-body');if(!b||b.firstChild)return;var key=b.dataset.app,g=key.split(':')[0],k=key.split(':')[1];
  b.innerHTML='<div></div>';var r=b.firstChild;
  if(g==='inc'){if(k==='app')window.IncidentApp(r);else if(k==='spec')window.IncidentSpec(r);else window.IncidentForm(r)}
  else if(g==='qa'){window.QaApp(r,k)}else if(g==='cmp'){window.CmpApp(r,k==='account'?'link':k)}else{r.onview=function(v){};window.ExemApp(r,k)}}
document.querySelectorAll('.frame').forEach(function(f){
  var ts=[].slice.call(f.querySelectorAll('.ft')),ps=[].slice.call(f.querySelectorAll('.panel'));
  var pm=f.parentNode&&f.parentNode.querySelector('.pm'),px=pm?[].slice.call(pm.querySelectorAll('.pm-x')):[];
  function miss(k){if(!px.length)return;var on=null;px.forEach(function(x){if(x.dataset.t===k)on=x});if(!on)on=px[0];px.forEach(function(x){x.hidden=x!==on})}
  function show(k){ts.forEach(function(t){t.classList.toggle('on',t.dataset.t===k)});ps.forEach(function(p){p.hidden=p.dataset.p!==k;if(!p.hidden){try{mount(p)}catch(e){console.error(e)}}});miss(k)}
  ts.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.t)})});
  f.__show=function(i){if(ts[i])show(ts[i].dataset.t)};
  show(ts[0].dataset.t)});
})();

/* ===== [11] block-11 ===== */
;
(function(){
/* 해시 라우팅: #사례, #사례-파트, #사례-r2(결과 탭)를 한 곳에서 처리합니다.
   - 보이는 화면, 사이드바 활성 표시, 문서 제목, 스크롤 위치를 한 번에 맞춥니다.
   - 뒤로/앞으로 가기는 브라우저 해시 기록을 그대로 씁니다. */
var views=[].slice.call(document.querySelectorAll('.view')),navA=[].slice.call(document.querySelectorAll('#links a'));
var BASE='송지혜 · 서비스 기획 포트폴리오';
function route(){
  var h=(location.hash||'').slice(1),vid='home',part=null,tab=null;
  views.forEach(function(v){if(v.id!=='home'&&(h===v.id||h.indexOf(v.id+'-')===0))vid=v.id});
  if(vid!=='home'){var rest=h.slice(vid.length+1);if(/^r\d+$/.test(rest))tab=+rest.slice(1);else if(rest)part=rest}
  views.forEach(function(v){v.hidden=v.id!==vid});
  navA.forEach(function(a){
    var on=a.getAttribute('href')==='#'+vid;
    a.classList.toggle('on',on);
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  var v=document.getElementById(vid),t=v&&v.querySelector('h2');
  document.title=(vid==='home'||!t?'':t.textContent+' · ')+BASE;
  document.documentElement.setAttribute('data-view',vid);
  var target=null;
  if(tab!==null){var f=v.querySelector('.frame');if(f&&f.__show)f.__show(tab);target=document.getElementById(vid+'-res')}
  else if(part)target=document.getElementById(vid+'-'+part);
  if(target)setTimeout(function(){target.scrollIntoView({block:'start'})},0);
  else window.scrollTo(0,0);          /* 위쪽으로 초기화: 화면을 옮길 때마다 맨 위에서 시작 */
}
window.addEventListener('hashchange',route);
/* 지금 보고 있는 화면의 사이드바 항목을 다시 눌러도 맨 위로 */
navA.concat([].slice.call(document.querySelectorAll('a.brand'))).forEach(function(a){
  a.addEventListener('click',function(){
    if(a.getAttribute('href')==='#'+((location.hash||'').slice(1)))setTimeout(function(){window.scrollTo(0,0)},0);
  });
});
route();
})();

/* ===== [12] block-12 ===== */
;
(function(){
function cur(){return [].slice.call(document.querySelectorAll('section.case')).filter(function(x){return !x.hidden})[0]}
function navH(){return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav'))||60}
function off(v){var sn=v.querySelector('.cs-sub-nav');var side=v.querySelector('.cs-aside');if(side&&getComputedStyle(side).display!=='none')return navH()+28;return navH()+(sn?sn.getBoundingClientRect().height:0)+16}
var lock=0;
function mark(v,href){v.querySelectorAll('.cs-sub-nav a:not(.back),.cs-toc a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===href)})}
function spy(){if(Date.now()<lock)return;var v=cur();if(!v)return;var toc=v.querySelector('.cs-toc');if(!toc)return;
 var hs=[].slice.call(toc.querySelectorAll('a')).map(function(a){return a.getAttribute('href')}),o=off(v)+30,pick=hs[0];
 hs.forEach(function(h){var t=document.getElementById(h.slice(1));if(t&&t.getBoundingClientRect().top<=o)pick=h});
 if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-4)pick=hs[hs.length-1];
 if(v.getBoundingClientRect().top>navH()+40&&scrollY<200)pick=null;mark(v,pick)}
document.addEventListener('click',function(e){var a=e.target.closest('.cs-sub-nav a:not(.back),.cs-toc a');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
 e.preventDefault();var v=cur();var y=t.getBoundingClientRect().top+scrollY-off(v)+2;mark(v,a.getAttribute('href'));lock=Date.now()+900;
 window.scrollTo({top:y,behavior:'smooth'});setTimeout(spy,950);history.replaceState(null,'',a.getAttribute('href'))});
window.addEventListener('scroll',spy,{passive:true});window.addEventListener('hashchange',function(){setTimeout(spy,80);setTimeout(spy,400)});setTimeout(spy,100);setTimeout(spy,500);
document.querySelectorAll('.lg-m a').forEach(function(a){a.addEventListener('click',function(){document.activeElement&&document.activeElement.blur()})});
})();

/* ===== [13] block-13 ===== */
;
(function(){
document.querySelectorAll('.why-r[data-fx]').forEach(function(w){
 var S=JSON.parse(w.getAttribute('data-fx')),panel=w.parentElement,li=[].slice.call(w.querySelectorAll('li')),t;
 function area(){return [].slice.call(panel.children).filter(function(c){return c!==w&&!c.classList.contains('p-hd')})}
 function els(i){var out=[];area().forEach(function(a){try{a.querySelectorAll(S[i]).forEach(function(e){if(!e.closest('.ex-side,.ex-ptab'))out.push(e)})}catch(e){}});return out}
 function clear(){panel.querySelectorAll('.fx-on').forEach(function(e){e.classList.remove('fx-on')});li.forEach(function(x){x.classList.remove('hit')})}
 function show(i,scroll){clear();li[i]&&li[i].classList.add('hit');var es=els(i).slice(0,4);es.forEach(function(e){e.classList.add('fx-on')});
  if(scroll&&es[0]){var b=panel.querySelector('.app-body');if(b){var r=es[0].getBoundingClientRect(),br=b.getBoundingClientRect();if(r.top<br.top||r.bottom>br.bottom)b.scrollTop+=r.top-br.top-40}}
  clearTimeout(t);t=setTimeout(clear,4000)}
 li.forEach(function(x,i){x.addEventListener('mouseenter',function(){show(i,false)});x.addEventListener('click',function(){show(i,true)});x.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(clear,600)})});
 area().forEach(function(a){if(1)return;a.addEventListener('click',function(e){if(!e.isTrusted)return;var el=e.target;if(el.closest('.ex-side,.cs-side'))return;
  for(var i=0;i<S.length;i++){try{if(el.closest(S[i])){var k=i;setTimeout(function(){show(k,false)},60);return}}catch(x){}}},true)});
});})();

/* ===== [14] block-14 ===== */
;
document.querySelectorAll('.why-r ol>li').forEach(function(li){li.tabIndex=0;li.setAttribute('role','button');li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();li.click();}});li.addEventListener('focus',function(){li.dispatchEvent(new MouseEvent('mouseenter'));});});

/* ===== [15] block-15 ===== */
;
window.addEventListener('load',function(){var h=(location.hash||'').slice(1),t=h&&document.getElementById(h);if(t&&t.classList.contains('cs-part')){t.scrollIntoView({block:'start'});setTimeout(function(){window.dispatchEvent(new Event('scroll'))},60)}});

/* ===== [16] block-16 ===== */
;
document.addEventListener('click',function(e){var a=e.target.closest('a.res-go');if(!a)return;e.preventDefault();var d=document.querySelector(a.getAttribute('href'));if(!d)return;var dd=d.closest('details');if(dd)dd.open=true;d.scrollIntoView({behavior:'smooth',block:'start'});d.classList.add('flash');setTimeout(function(){d.classList.remove('flash')},1600)});

/* ===== [17] block-17 ===== */
;
(function(){var x=document.querySelector('.hz');if(!x)return;var bl=x.querySelectorAll('.hz-blk'),nt=x.querySelectorAll('.hz-notes li'),k=-1,tm,hold=0;
function on(n){bl.forEach(function(b){b.classList.toggle('on',b.dataset.n==n)});nt.forEach(function(b){b.classList.toggle('on',b.dataset.n==n)})}
function step(){if(hold)return;k=(k+1)%3;on(String(k+1))}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(function(){x.classList.add('go');if(!rm){0}},rm?0:1300);
nt.forEach(function(li){li.addEventListener('mouseenter',function(){hold=1;on(li.dataset.n)});li.addEventListener('mouseleave',function(){hold=0})});})();

/* ===== [18] block-18 ===== */
;
(function(){var as=[].slice.call(document.querySelectorAll('.hr-list a'));if(!as.length)return;var k=-1,hold=0;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function step(){if(hold)return;as.forEach(function(a){a.classList.remove('on')});k=(k+1)%as.length;as[k].classList.add('on')}

as.forEach(function(a){a.addEventListener('mouseenter',function(){hold=1;as.forEach(function(x){x.classList.remove('on')})});a.addEventListener('mouseleave',function(){hold=0})})})();

/* ===== [19] block-19 ===== */
;
(function(){var pn=document.querySelector('[data-p="ai-assistant:0"]');if(!pn||!window.IntersectionObserver)return;var done=0;
new IntersectionObserver(function(es,ob){es.forEach(function(e){if(e.isIntersecting&&!done){done=1;ob.disconnect();setTimeout(function(){var m=pn.querySelectorAll('.msgs .msg');var c=pn.querySelector('.chips button');if(0&&c&&m.length<=1)c.click()},600)}})},{threshold:.4}).observe(pn);})();

/* ===== [20] block-20 ===== */
;
(function(){function fit(){if((!document.documentElement.classList.contains("pcf")&&(innerWidth<=620||document.documentElement.classList.contains("mob")))&&!document.documentElement.classList.contains("pcmode"))return;document.querySelectorAll('.panel:not([hidden]) .app-body').forEach(function(a){if(!a.offsetParent)return;var c=a.firstElementChild;if(!c)return;var prev=a.style.height;a.style.setProperty('height',(a.dataset.app==='exem:dash'?980:760)+'px','important');var top=a.getBoundingClientRect().top-a.scrollTop,H=a.getBoundingClientRect().height,n=0;a.querySelectorAll('*').forEach(function(e){var r=e.getBoundingClientRect();if(!r.height||r.height>=H-4)return;var b=r.bottom-top;if(b>n)n=b});n=Math.max(n+16,200);var cap=a.dataset.app==='exem:dash'?980:760;var t=Math.min(cap,Math.ceil(n)+2);a.style.setProperty('height',t+'px','important')})}
setInterval(fit,700);document.addEventListener('click',function(){setTimeout(fit,80)});window.addEventListener('load',fit)})();

/* ===== [21] block-21 ===== */
;
(function(){
/* 화면을 바꿀 때 그 화면의 이미지만 바로 불러옵니다.
   (예전에는 2.5초 뒤 모든 화면의 이미지를 한꺼번에 불러왔습니다.) */
function hydrate(v){v.querySelectorAll('img[data-src]').forEach(function(i){
  i.setAttribute('src',i.getAttribute('data-src'));i.removeAttribute('data-src');i.loading='eager'})}
function eager(){var v=[].slice.call(document.querySelectorAll('.view')).filter(function(x){return !x.hidden})[0];if(!v)return;
  hydrate(v);
  v.querySelectorAll('img[loading="lazy"]').forEach(function(i){i.loading='eager'})}
window.addEventListener('hashchange',function(){setTimeout(eager,0)});
window.addEventListener('load',eager);eager();})();

/* ===== [22] tippop ===== */
;
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('em.tip[title],em.tip[data-t]');document.querySelectorAll('.tip-pop').forEach(function(x){if(!t||x.previousSibling!==t)x.remove()});if(!t)return;e.stopPropagation();if(t.nextSibling&&t.nextSibling.classList&&t.nextSibling.classList.contains('tip-pop')){t.nextSibling.remove();return}if(t.title){t.dataset.t=t.title;t.removeAttribute('title')}var s=document.createElement('span');s.className='tip-pop';s.textContent=t.dataset.t;t.after(s)},true);

/* ===== [23] glj ===== */
;
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('dfn.gl');document.querySelectorAll('.gl-pop').forEach(function(x){if(!t||x.previousSibling!==t)x.remove()});if(!t)return;if(t.nextSibling&&t.nextSibling.classList&&t.nextSibling.classList.contains('gl-pop')){t.nextSibling.remove();return}var p=document.createElement('span');p.className='gl-pop';p.textContent=t.dataset.t;t.after(p)});document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('dfn.gl')){e.preventDefault();e.target.click()}});

/* ===== [24] pchide ===== */
;
(function(){var y=0;addEventListener("scroll",function(){var b=document.getElementById("pcbtn");if(!b)return;var n=scrollY;b.classList.toggle("hid",n>y&&n>120);y=n},{passive:true})})();

/* ===== [25] bzgo ===== */
;
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-bzgo]");if(!a)return;e.preventDefault();var b=document.querySelector('#ex-mon .ft[data-t="exem:biz"]');if(b)b.click();var r=document.getElementById("ex-mon-res");if(r)r.scrollIntoView({behavior:"smooth",block:"start"})});

/* ===== [26] chapjs ===== */
;
(function(){
document.querySelectorAll('.cs-sub-nav').forEach(function(n){if(n.dataset.ok)return;n.dataset.ok=1;[].forEach.call(n.querySelectorAll('a'),function(a,i){a.insertAdjacentHTML('afterbegin','<span class="sn-n">0'+(i+1)+'</span>')});n.insertAdjacentHTML('beforeend','<a class="sn-top" href="#top">처음 화면</a>')});
var tt=document.getElementById('totop');tt.onclick=function(){var v=[].filter.call(document.querySelectorAll('section.case'),function(x){return !x.hidden})[0];window.scrollTo({top:v?v.offsetTop:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
function spy(){tt.classList.toggle('show',scrollY>900);var v=[].filter.call(document.querySelectorAll('section.case'),function(x){return !x.hidden})[0];if(!v)return;var ps=v.querySelectorAll('.cs-main>.cs-part'),cur=null;ps.forEach(function(p){if(p.getBoundingClientRect().top<220)cur=p.id});v.querySelectorAll('.cs-sub-nav a').forEach(function(a){a.classList.toggle('on',!!cur&&a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',spy,{passive:true});addEventListener('hashchange',function(){setTimeout(spy,50)});spy()})();

/* ===== [27] sxjs ===== */
;
(function(){var I=[{"k": "사례", "t": "대시보드와 분석", "d": "고객사마다 화면을 만드는 대신, 운영자가 위젯을 골라 엮는 대시보드를 설계했습니다.", "a": "ex-dash", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "운영자가 직접 구성", "d": "정해진 대시보드 → 운영자가 직접 구성 · 위젯, 대시보드 변수, 뷰팩", "a": "ex-dash-prob", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "기준 안에서 구성으로 수용", "d": "고객사마다 화면 제작 → 기준 안에서 구성으로 수용 · 필수 기능, 공통 정책, 역할과 권한을 먼저 정의", "a": "ex-dash-prob", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "고객사별 요구를 받는 방식", "d": "제품 기준을 먼저 정하고, 고객사 요구는 그 기준 안에서 운영자가 위젯으로 구성합니다.", "x": "고객사마다 다른 요구를 어떻게 받았나요? 제품 기준을 먼저 정하고, 고객사 요구는 그 기준 안에서 운영자가 위젯으로 구성합니다. 문제 DB, APM, 쿠버네티스, 인프라 데이터를 한 제품에서 보려는 요구가 커졌는데, 고객사마다 보고 싶은 대상과 지표가 달라 요청마다 화면을 새로 만들 수 없었습니다. 어떻게 판단했나 시장 조사를 해 보니 글로벌 제품은 사용자가 위젯을 직접 구성하는 방향이었고, 국내 제품은 정해진 화면을 제공하는 데 머물러 있었습니다. 이 제품은 고객사 환경에 설치되는 방식이라 요구마다 화면을 만들면 제품 기준이 흩어집니다. 그래서 DB, APM, 쿠버네티스 엔지니어를 인터뷰해 필수 기능을 뽑고, 공통 정책과 역할, 권한까지 내부 기준으로 먼저 정했습니다. 고객사 요구는 그 기준 위에서 위젯 구성으로 받기로 했습니다. 정한 것 영역별로 정해진 대시보드는 기본으로 두고, 운영자가 위젯을 골라 엮는 구성 기능을 더했습니다. 고객사 요구는 화면 개발이 아니라 위젯 구성으로 받습니다.", "a": "ex-dash-d1", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "기간을 바꿀 때 다시 계산하는 범위", "d": "바꾼 기간 값을 참조하는 위젯만 다시 계산합니다.", "x": "기간 하나를 바꾸면 어디까지 다시 계산하나요? 바꾼 기간 값을 참조하는 위젯만 다시 계산합니다. 문제 분석 보드의 위젯은 다른 위젯의 값을 조건으로 써서, 기간 하나를 바꾸면 어디까지 다시 계산할지 정해야 했습니다. 어떻게 판단했나 모두 다시 계산하면 엔지니어가 비교용으로 만든 분석까지 바뀌고, 가까이 놓인 위젯만 다시 계산하면 화면 배치에 따라 결과가 달라졌습니다. 그래서 화면 위치가 아니라 그 값을 참조하는지로 다시 계산할 범위를 정했습니다. 정한 것 값을 참조하는 위젯만 다시 계산하고, 위젯은 자기보다 먼저 만든 위젯만 참조할 수 있게 해 순환 참조를 막았습니다.", "a": "ex-dash-d2", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "처음 쓰는 운영자의 출발점", "d": "운영자가 봐야 할 주요 지표를 뷰팩으로 묶어, 불러오기만 하면 대시보드가 꾸려집니다.", "x": "처음 쓰는 운영자는 무엇부터 보나요? 운영자가 봐야 할 주요 지표를 뷰팩으로 묶어, 불러오기만 하면 대시보드가 꾸려집니다. 문제 위젯을 직접 고를 수 있게 됐지만, 운영자는 어떤 지표를 봐야 할지 몰랐습니다. 어떻게 판단했나 무엇을 봐야 하는지 알려 주는 출발점이 먼저 필요했습니다. 정한 것 운영 목적별 주요 지표를 위젯 세트(뷰팩)로 묶었습니다. 처음 쓰는 운영자도 불러오기만 하면 대시보드가 꾸려집니다.", "a": "ex-dash-d3", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "차트 클릭과 마우스 오버", "d": "차트를 클릭하면 대상이 1개일 때는 상세 화면을, 여러 대상이 집계돼 있을 때는 목록형 상세를 엽니다. 툴팁은 대상이 1개일 때만 보이고, 색은 임계값 설정 여부와 현재 값에 따라 바뀝니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "게이지 차트 기본 구성", "d": "임계 범위를 색으로 보여 주고, 임계값을 설정하면 임계 가이드라인과 범위의 최소·최대값을 표시합니다. 시리즈 타입이 avg·sum·max면 게이지에 설정한 대상 이름을, by면 각 대상 이름을 보여 줍니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "멀티 게이지", "d": "멀티 게이지 켜짐·꺼짐과 시리즈 타입 by 여부를 조합한 경우마다 한 위젯에 그릴 값과 이름이 놓일 위치를 정의했습니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "위젯 · 차트 유형 정의", "d": "위젯 그룹과 차트 타입마다 쓸 수 있는 데이터, 집계 방식, 옵션을 한 표로 정리하고, 타입별로 추가해야 하는 옵션을 따로 표시했습니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "뷰팩", "d": "운영 목적에 맞춰 자주 쓰는 위젯을 미리 묶은 세트를 제공해, 처음 쓰는 사용자도 불러오기만 하면 대시보드를 바로 꾸릴 수 있게 했습니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "역할과 시간 기준을 먼저 정했습니다", "d": "화면을 그리기 전에 필수 기능, 공통 정책, 권한을 먼저 정의했습니다. 권한은 부서와 팀 단위로 나눠, 고객사마다 계정 구조가 달라도 충돌이 없습니다.", "a": "ex-dash-dec", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "기간을 참조한 위젯만 다시 계산합니다", "d": "대시보드와 분석 · 기간을 바꾸면 그 기간을 참조한 위젯만 다시 계산합니다. 운영자는 장애 구간만 좁혀 보면서, 비교용 위젯은 그대로 두고 전후를 나란히 봅니다.", "a": "ex-dash-res", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "대상은 대시보드 변수로 바꿉니다", "d": "대시보드와 분석 · 변수 ‘서버’를 바꾸면 변수를 참조한 위젯만 바뀌고, 직접 지정한 위젯은 그대로입니다. 고객사마다 화면을 새로 만들지 않고 변수로 대상을 바꿉니다.", "a": "ex-dash-res", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "관리 단위를 나눴습니다", "d": "대시보드와 분석 · 대시보드는 복제 · 저장 · 공유, 위젯은 생성 · 편집 · 삭제, 뷰팩은 위젯 조합의 저장과 불러오기로 단위를 나눴습니다.", "a": "ex-dash-res", "c": "ex-dash", "n": "대시보드와 분석", "g": "데이터 옵저버빌리티"}, {"k": "사례", "t": "데이터 모니터링", "d": "DB부터 인프라까지 같은 화면 틀로 묶고, 문제가 있는 대상을 맨 앞에 두었습니다. 대상은 업무 단위로 묶어 서로의 연결 관계를 한 장에 그렸습니다.", "a": "ex-mon", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "공통 화면 틀 하나", "d": "데이터마다 다른 화면 → 공통 화면 틀 하나 · 기본 정보, 알람, 메트릭, 로그 순서로 탐색", "a": "ex-mon-prob", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "정해진 틀로 확장", "d": "새 데이터마다 새 화면 → 정해진 틀로 확장 · 화면을 새로 설계하지 않아 학습 비용과 유지보수 부담을 줄임", "a": "ex-mon-prob", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "업무 단위 비즈니스 맵", "d": "기술 단위로만 나뉜 대상 → 업무 단위 비즈니스 맵 · 대상 사이 연결과 영향 범위", "a": "ex-mon-prob", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "데이터별 화면을 하나의 틀로", "d": "공통 메인 레이아웃 하나에 모든 데이터를 담았습니다.", "x": "데이터마다 다른 화면을 어떻게 하나로 묶었나요? 공통 메인 레이아웃 하나에 모든 데이터를 담았습니다. 문제 인프라, 애플리케이션, DB, 네트워크마다 화면 구조가 달라 같은 제품 안에서도 읽는 법이 달랐고, 새 데이터가 늘 때마다 화면을 새로 설계해야 했습니다. 어떻게 판단했나 데이터마다 다른 것과 늘 같은 것을 나눠 봤습니다. 운영자가 어느 데이터에서든 하는 일은 대상 거르기, 알람과 상태 확인, 지표 보기, 원인 추적으로 같았고, 다른 것은 지표 이름과 엔진별 항목뿐이었습니다. 정한 것 헤더, 필터, 그래프 위치를 공통 레이아웃으로 정하고 모든 데이터에 적용했습니다.", "a": "ex-mon-d1", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "문제 대상이 먼저 보이는 자리", "d": "맵과 알람에서 이상 상태인 대상이 먼저 보입니다.", "x": "문제는 어디서 먼저 보이나요? 맵과 알람에서 이상 상태인 대상이 먼저 보입니다. 문제 대상이 수십 개면 목록만으로는 어디에 문제가 있는지 바로 보이지 않았습니다. 어떻게 판단했나 운영자는 지금 문제가 생긴 곳이 있는지 확인하려고 화면을 엽니다. 그래서 첫 화면에는 개수보다 상태를 먼저 두고, 문제를 찾은 자리에서 바로 원인으로 내려갑니다. 정한 것 대상을 육각형 맵에 상태 색으로 모으고, 위험과 주의를 맨 위에 요약했습니다.", "a": "ex-mon-d2", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "업무 단위 연결 관계", "d": "비즈니스 맵에서 대상 사이 호출과 상태를 한 장으로 봅니다.", "x": "업무 안의 대상끼리는 어떻게 연결돼 있나요? 비즈니스 맵에서 대상 사이 호출과 상태를 한 장으로 봅니다. 문제 업무 하나에 여러 대상이 섞여 있어, 문제가 생기면 어디서 시작돼 어디까지 번졌는지 목록만으로는 보이지 않았습니다. 어떻게 판단했나 영향 범위를 보려면 대상 사이 호출 관계가 선으로 보여야 했습니다. 그래서 화면을 그리기 전에 노드에 무엇을 담을지, 엣지는 어떤 지표로 이을지, 마우스 오버와 클릭에 무엇을 줄지를 먼저 정의했습니다. 같은 제품의 토폴로지 위젯과 엣지 지표, 동작을 맞추고, 권한이 없는 사람에게는 무엇을 보여 줄지도 정했습니다. 정한 것 노드는 알람 등급 색과 알람 수, 엣지는 Calls/sec로 잇고, 권한이 없으면 상세로 넘어가지 않게 했습니다. 끊긴 연결은 blocked로 표시해 영향 범위를 맵에서 바로 읽습니다.", "a": "ex-mon-d3", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "클러스터는 역할로", "d": "장애 조치로 master가 바뀌어도 위젯이 따라가게 역할 이름으로 묶음", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "서버 변경 이벤트", "d": "임계값을 넘지 않는 설정 변경도 이벤트로 남겨 호스트 상세와 알람에", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "로그 수집 설정 순서를 바꿨습니다", "d": "전", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "다른 화면으로 가도 보던 대상과 필터가 이어집니다", "d": "상세 화면에서 대시보드나 외부 URL로 가는 연계 링크를 두고, 이동한 뒤에도 보던 대상, 필터, 상태를 그대로 넘깁니다.", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "데이터와 권한을 같은 구조로", "d": "시스템 종류가 달라도 같은 구조로 비교할 수 있게 데이터 항목을 정의하고, 환경, 버전, 구성이 달라도 같은 화면과 알람 기준을 적용했습니다. 데이터 접근은 사용자, 조직, 역할별로 제어합니다.", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "대상 설정 화면", "d": "새 모니터링 대상을 추가할 때 연결 방식, 수집 경로, 권한 범위를 한 화면에서 정하도록 환경설정의 대상 설정 화면을 설계했습니다.", "a": "ex-mon-dec", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "무엇부터 볼지 먼저 보여 줍니다", "d": "데이터 모니터링 · 위험과 주의를 맨 위에 두고, 목록도 위험, 주의 순으로 문제 있는 것부터 보여 줍니다. ‘바로 열기’를 누르면 그 알람부터 상세가 열립니다.", "a": "ex-mon-res", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "화면을 떠나지 않고 상세를 봅니다", "d": "데이터 모니터링 · 맵이나 목록에서 대상을 고르면 오른쪽 패널에 알람, 지표, 로그가 함께 열립니다. 모든 영역이 기본 정보, 알람, 지표, 로그 순서의 같은 틀을 씁니다.", "a": "ex-mon-res", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "엔진이 늘어도 화면은 하나입니다", "d": "데이터 모니터링 · 탭, 조회 기간, 단위는 모든 엔진이 같습니다. Tibero, Altibase처럼 엔진마다 다른 부분만 따로 정의했습니다.", "a": "ex-mon-res", "c": "ex-mon", "n": "데이터 모니터링", "g": "데이터 옵저버빌리티"}, {"k": "사례", "t": "애플리케이션 분석", "d": "서버 쪽에서는 거래 하나가 웹서버에서 DB까지 어느 구간에서 느려졌는지(트랜잭션 E2E ), 사용자 쪽에서는 브라우저에서 웹 애플리케이션이 얼마나 느린지( RUM )를 각각 볼 수 있게 기획했습니다.", "a": "ex-app", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "사용자 체감 속도까지", "d": "서버 지표만 → 사용자 체감 속도까지 · RUM 로드 구간 분석", "a": "ex-app-prob", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "여러 제품이 수집한 구간을 한 경로로", "d": "같은 거래로 이어진 구간만 한 경로로 잇습니다. 우리 제품이 수집하지 않은 구간은 점선 카드로 표시하고, 누르면 그 데이터를 가진 제품 화면으로 이동합니다.", "x": "여러 제품이 수집한 구간을 어떻게 한 경로로 보여 주나요? 같은 거래로 이어진 구간만 한 경로로 잇습니다. 우리 제품이 수집하지 않은 구간은 점선 카드로 표시하고, 누르면 그 데이터를 가진 제품 화면으로 이동합니다. 문제 애플리케이션과 DB를 따로 보면 거래 하나가 어느 구간에서 느려졌는지 알 수 없었습니다. 어떻게 판단했나 느린 곳을 찾으려면 사용자 접근 환경부터 웹서버, WAS, DB까지 같은 거래로 이어진 구간을 한 줄로 봐야 했습니다. 다만 모든 구간을 우리 제품이 수집하지는 않아서, 카드마다 어느 제품의 데이터인지 보여 줘야 했습니다. 정한 것 같은 거래 ID로 이어진 구간만 묶어 접근 환경, 웹서버, WAS, DB 순서로 놓고, 우리 제품이 수집하지 않은 구간은 점선 카드로 따로 표시했습니다. 점선 카드를 누르면 그 데이터를 가진 제품 화면으로 이동합니다.", "a": "ex-app-d1", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "브라우저 쪽 느린 페이지 찾기", "d": "느린 웹 애플리케이션을 로드 시간 순위로 찾고, 페이지 로드를 구간으로 나눠 봅니다.", "x": "사용자 브라우저에서 웹 애플리케이션이 느린 건 어떻게 찾나요? 느린 웹 애플리케이션을 로드 시간 순위로 찾고, 페이지 로드를 구간으로 나눠 봅니다. 문제 서버 지표가 정상이어도 사용자 브라우저에서는 느릴 수 있는데, 기존 화면으로는 그걸 볼 방법이 없었습니다. 어떻게 판단했나 운영자는 느린 웹 애플리케이션을 찾은 뒤 어느 구간이 느린지 봅니다. 로드 시간 순위로 대상을 좁히고, 고른 페이지에서 구간을 나눠 보는 두 단계로 구성했습니다. 정한 것 RUM 메인에서 웹 애플리케이션 그룹으로 거른 뒤 평균 페이지 로드 시간 순위, 페이지 호출 수, AJAX 응답 시간 추이를 보여 주고 평균 4초 이상은 강조했습니다. 4초는 구글 Core Web Vitals에서 LCP(페이지의 가장 큰 콘텐츠가 뜨기까지 걸린 시간)를 ‘나쁨’으로 보는 경계를 참고한 값입니다.", "a": "ex-app-d2", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "같은 거래만 한 경로로", "d": "트랜잭션 E2E · 같은 거래 ID로 이어지는 구간만 묶고, 맨 앞에 사용자 접근 환경을 두고, 그 뒤로 웹서버, WAS, DB 순서로 놓습니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "출처가 카드에 보이게", "d": "트랜잭션 E2E · 우리 제품이 수집하지 않은 구간은 점선 카드와 제품 이름으로 구분하고, 상세는 그 제품 화면에서 보게 했습니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "대상마다 다른 탭", "d": "트랜잭션 E2E · 우리 제품 WAS와 연계된 DB는 탭을 더 두고, DB 수치는 그 DB가 직접 수행한 SQL만 셉니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "순위로 먼저 좁히기", "d": "페이지 성능(RUM) · 운영자가 가장 먼저 찾는 건 느린 애플리케이션이라, 평균 로드 시간 순위를 맨 앞에 두고 4초 이상은 강조합니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "한 줄로 전체 비율", "d": "페이지 성능(RUM) · 페이지 로드를 막대 하나로 이어 보여 줘, 어느 구간이 대부분을 차지하는지 바로 보입니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "구간과 이벤트 시점을 함께", "d": "페이지 성능(RUM) · 구간별 막대 위에 TTFB, DOM Interactive 같은 시점을 세로선으로 겹쳤습니다. 용어 뜻은 툴팁으로 보여 줍니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "누가 어떤 환경에서", "d": "사용자 세션(RUM) · 세션 ID, 사용자, 접속 시간, 브라우저와 OS를 먼저 보여 줘 재현 조건을 바로 압니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "이벤트를 세 갈래로", "d": "사용자 세션(RUM) · 성능 이벤트, 사용자 이벤트, 브라우저 오류로 나눠 필요한 것만 골라 봅니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "먼저 일어난 일이 위로", "d": "사용자 세션(RUM) · 이벤트를 시간 오름차순으로 놓고 테이블과 흐름 두 방식으로 보여 줍니다. 사용자가 무엇을 하다가 느려졌는지 순서대로 따라갈 수 있습니다.", "a": "ex-app-res", "c": "ex-app", "n": "애플리케이션 분석", "g": "데이터 옵저버빌리티"}, {"k": "사례", "t": "에이전트 운영", "d": "엔지니어가 서버에 접속해 명령어로 하던 에이전트 패치를, 운영자가 화면에서 버튼으로 할 수 있게 바꿨습니다. 패치 뒤 상태 변화와 결과, 연결된 대상, 로그도 한 화면에서 봅니다.", "a": "ex-agent", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "목록에서 화면으로", "d": "서버마다 명령어 → 목록에서 화면으로 · 패치, 동작 제어, 결과 이력", "a": "ex-agent-prob", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "결과", "t": "대상별 결과와 로그", "d": "패치 반영 여부 불명 → 대상별 결과와 로그 · 상태 판단 → 원인 → 후속 조치를 한 화면에서", "a": "ex-agent-prob", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "패치를 한 화면 흐름으로", "d": "파일 고르기, 대상 고르기, 실행, 결과 확인을 한 화면 흐름으로 묶었습니다.", "x": "복잡한 패치를 운영자가 어떻게 쉽게 하나요? 파일 고르기, 대상 고르기, 실행, 결과 확인을 한 화면 흐름으로 묶었습니다. 문제 엔지니어가 서버마다 접속해 패키지를 올리고, 실행하고, 결과를 따로 확인해야 했고 플랫폼마다 방식도 달랐습니다. 어떻게 판단했나 에이전트마다 설치 구조와 패키지 전달 경로를 검토해, 화면에서 실제로 지원할 수 있는 작업부터 골랐습니다. 정한 것 패치 파일 고르기, 대상 고르기, 실행, 결과 확인을 한 화면 흐름으로 이었습니다.", "a": "ex-agent-d1", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "에이전트 상태와 상태 전이", "d": "지금 상태와 함께, 그 상태가 되기까지 어떻게 바뀌었는지도 보여 줍니다.", "x": "에이전트 상태는 어떻게 보여 주나요? 지금 상태와 함께, 그 상태가 되기까지 어떻게 바뀌었는지도 보여 줍니다. 문제 실패나 응답 불가가 생겨도 지금 상태만 보여, 왜 그렇게 됐는지와 다음에 무엇을 할지 알 수 없었습니다. 어떻게 판단했나 운영자가 다음 조치를 고르려면 지금 상태보다 그 상태가 된 과정이 필요했습니다. 그래서 화면을 그리기 전에 배포 실패와 오류가 어떤 상태로 이어지는지부터 정의했습니다. 정한 것 상태를 정상, 오류, 응답 불가, 중단 네 가지로 정하고, 바뀔 때마다 누가, 언제, 왜 바꿨는지 상태 전이로 남겼습니다.", "a": "ex-agent-d2", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "결정", "t": "패치 뒤 확인할 것", "d": "패치 결과, 에이전트에 연결된 대상, 로그를 함께 봅니다.", "x": "패치 뒤에는 무엇을 확인하나요? 패치 결과, 에이전트에 연결된 대상, 로그를 함께 봅니다. 문제 패치를 실행한 기록만으로는 대상에 실제로 반영됐는지 알 수 없었습니다. 어떻게 판단했나 무엇을 실행했는지와 실제로 반영됐는지는 다른 문제라 둘을 따로 보여 주기로 했습니다. 또 에이전트가 멈추면 그 에이전트가 모니터링하던 대상의 데이터도 끊기므로, 영향을 받는 대상까지 함께 보여 줘야 했습니다. 정한 것 패치 결과 이력은 실행 단위로 쌓고 대상마다 버전, 결과, 메시지를 펼쳐 봅니다. 에이전트 상세에서는 연결된 대상과 로그를 함께 봅니다.", "a": "ex-agent-d3", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "정한 것", "t": "동작 제어와 패치를 나눴습니다", "d": "추가, 재기동, 중지, 삭제는 수집을 이어 가기 위한 동작 제어로, 패치는 대상 서버에 실제 올라간 패키지를 기준으로 검증한 뒤 진행하는 버전 업데이트로 나눴습니다.", "a": "ex-agent-dec", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "모든 에이전트를 한 목록에서 봅니다", "d": "에이전트 운영 · DB, APM, Kubernetes, Network, Cloud 에이전트를 플랫폼별로 걸러 보는 한 목록에서 시작합니다. 명령어 대신 목록에서 대상을 고릅니다.", "a": "ex-agent-res", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "동작 제어와 패치는 정책이 다릅니다", "d": "에이전트 운영 · 재기동, 중지는 지금 동작을 바꾸는 일이고, 패치는 대상 서버에 올라간 패키지가 맞는지 먼저 확인한 뒤 버전을 올립니다.", "a": "ex-agent-res", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "프로토타입", "t": "실행 기록과 반영 결과를 나눴습니다", "d": "에이전트 운영 · 패치 결과 이력은 실행 단위로 쌓고, 대상마다 버전, 상태, 로그로 결과를 봅니다. 실패한 대상만 골라 재배포합니다.", "a": "ex-agent-res", "c": "ex-agent", "n": "에이전트 운영", "g": "데이터 옵저버빌리티"}, {"k": "사례", "t": "기획 체계 구축", "d": "기획 체계를 처음부터 만들었습니다. 기획 과정과 문서 양식을 정하고, Figma 기획서도 여럿이 같은 규칙으로 쓰게 했습니다.", "a": "ex-docs", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "결과", "t": "새로 만든 기획 체계", "d": "기획 과정 · 양식 없음 → 새로 만든 기획 체계 · 기획 과정 네 단계와 문서 양식", "a": "ex-docs-prob", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "결과", "t": "기획 리뷰 프로세스 도입", "d": "기획 리뷰 절차 없음 → 기획 리뷰 프로세스 도입 · 협업 부서와 기획서를 주고받는 방식, UX 라이팅 가이드", "a": "ex-docs-prob", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "결과", "t": "같은 구조에서 작업", "d": "사람마다 다른 해석 → 같은 구조에서 작업 · 누가 써도 같은 양식과 순서로 산출물을 남김", "a": "ex-docs-prob", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "결정", "t": "공통 컴포넌트와 가이드", "d": "레이아웃과 자주 쓰는 UI 패턴을 공통 컴포넌트로 만들고, 스타일 · 이름 규칙과 함께 가이드로 남겼습니다.", "x": "여러 기획자가 그려도 같은 화면이 나오게 무엇을 정했나요? 레이아웃과 자주 쓰는 UI 패턴을 공통 컴포넌트로 만들고, 스타일 · 이름 규칙과 함께 가이드로 남겼습니다. 문제 기획팀이 새로 꾸려지면서 여러 기획자가 함께 화면을 그리게 됐습니다. 사용자가 어느 화면에서든 같은 방식으로 쓸 수 있도록, 팀이 함께 따를 규칙이 필요했습니다. 어떻게 판단했나 화면이 일관되려면 팀이 같은 부품으로 그려야 했습니다. 레이아웃과 자주 쓰는 패턴을 먼저 정해 두면 기획자가 달라도 화면 구성이 같아집니다. 정한 것 레이아웃, 자주 쓰는 UI 패턴, 공통 컴포넌트, 서체와 색을 정했습니다. 이를 기획서 작성 양식, 스토리보드 틀, 이름 규칙과 함께 사용 가이드, 스타일 가이드, 레이아웃 가이드로 정리했습니다.", "a": "ex-docs-d1", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "결정", "t": "여럿이 한 Figma 파일을 고칠 때", "d": "파일은 화면 단위로 나누고, 수정은 브랜치에서 합니다.", "x": "여럿이 한 파일을 고칠 때의 문제는 어떻게 풀었나요? 파일은 화면 단위로 나누고, 수정은 브랜치에서 합니다. 문제 한 파일에 작업이 쌓여 파일이 느려지고, 여럿이 함께 고치면 무엇이 바뀌었는지 알 수 없었습니다. 어떻게 판단했나 여러 명이 같은 문서를 쓰려면 개발처럼 작업 단위를 나누고, 바뀐 곳을 검토할 수 있어야 했습니다. 정한 것 파일을 화면과 기능 단위로 나누고 수정은 브랜치에서 해, 바뀐 곳이 남습니다.", "a": "ex-docs-d2", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "정한 것", "t": "Figma 페이지 구조", "d": "사용, 스타일, 레이아웃 가이드로 페이지를 나눴습니다.", "a": "ex-docs-dec", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "정한 것", "t": "공통 컴포넌트 가이드와 설정 모달", "d": "같은 모달을 화면마다 같은 형태로 씁니다.", "a": "ex-docs-dec", "c": "ex-docs", "n": "기획 체계 구축", "g": "기획 프로세스"}, {"k": "사례", "t": "멀티클라우드", "d": "구조가 다른 클라우드 자원도 운영자가 같은 순서로 볼 수 있게 했습니다. 쿠버네티스 비용을 업무별로 나누는 과금 기준과 자사 제품과의 계정 연동 규칙도 정했습니다.", "a": "multicloud", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "공급자 → 리전 → 개요 한 순서", "d": "클라우드마다 다른 진입 → 공급자 → 리전 → 개요 한 순서 · 상태 네 가지로 통일", "a": "multicloud-prob", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "만든 제품에서만 수정", "d": "두 제품에 흩어진 계정 원본 → 만든 제품에서만 수정 · 계정 상태 네 가지에 따른 연동 흐름", "a": "multicloud-prob", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "클라우드 진입 순서와 상태", "d": "진입 순서를 하나로 맞추고, 상태를 네 가지로 통일했습니다.", "x": "구조가 다른 클라우드를 어떻게 한 콘솔에서 보나요? 진입 순서를 하나로 맞추고, 상태를 네 가지로 통일했습니다. 문제 vSphere, AWS, Kubernetes는 리전 유무, 자원 구조, 상태 값이 달라, 플랫폼별로 화면을 만들면 쓰는 법도 플랫폼마다 달라졌습니다. 어떻게 판단했나 플랫폼마다 다른 것(리전, 자원 종류)과 운영자가 늘 하는 일(위험한 자원부터 찾기)을 나눴습니다. 상태 값은 vCenter 헬스 상태의 빨강, 노랑, 초록, 회색을 기준으로 맞출 수 있었습니다. 정한 것 어느 클라우드든 공급자 → 리전 → 개요 순서로 들어오고, 리전이 없으면 건너뜁니다. 상태는 위험, 확인 필요, 정상, 측정 불가 네 가지로 맞췄습니다.", "a": "multicloud-d1", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "업무 라벨로 자원 찾기", "d": "업무 라벨에서 연결 자원까지 관계도 한 장으로 따라갑니다.", "x": "여러 클러스터에 흩어진 업무 자원은 어떻게 찾나요? 업무 라벨에서 연결 자원까지 관계도 한 장으로 따라갑니다. 문제 쿠버네티스 자원은 파드, 서비스처럼 기술 단위로 나뉘어, 한 업무의 자원을 보려면 클러스터마다 화면을 옮겨 다녀야 했습니다. 어떻게 판단했나 운영자는 자원을 업무 단위로 찾기 때문에, 관계도는 업무 라벨에서 출발해 좁혀 갑니다. 같은 라벨이 두 클러스터에 있을 때 하나로 합치면 어느 클러스터의 자원인지 알 수 없었습니다. 또 네임스페이스 를 눌렀을 때 화면 전체가 바뀌면 보던 내용을 놓치게 됩니다. 정한 것 업무 라벨 → 클러스터 → 네임스페이스 → 자원 유형으로 좁히는 관계도를 만들고, 두 클러스터에 같은 라벨이 있으면 클러스터별로 따로 그렸습니다.", "a": "multicloud-d2", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "쿠버네티스 비용 나누기", "d": "파드가 실제로 쓴 만큼 업무별로 나누고, 숫자마다 계산 과정을 보여 줍니다.", "x": "청구서에 없는 쿠버네티스 비용은 어떻게 나눴나요? 파드가 실제로 쓴 만큼 업무별로 나누고, 숫자마다 계산 과정을 보여 줍니다. 노드 비용은 청구서에 VM 한 대로만 나와 어느 업무가 얼마나 썼는지 알 수 없었습니다. 파드는 설정에 적은 요청량과 5분마다 수집되는 실제 사용량이 달라, 무엇으로 세느냐에 따라 금액이 달라졌습니다. 업무별 금액을 믿고 쓰려면 실제 사용량으로 세고, 숫자마다 계산 과정을 보여 줘야 했습니다. 이 화면의 금액은 실제 청구가 아니라 업무별 사용을 보여 주는 참고값이라, 실제 사용량으로 셌습니다. OpenCost 같은 업계 도구는 요청량과 사용량 중 큰 값으로 세기도 합니다. 파드가 5분마다 실제로 쓴 CPU와 메모리에 클러스터별 단가를 곱해 과금하고, request는 사용률을 보여 줄 때만 씁니다. 금액은 파드, 일, 자원마다 계산해 10원 미만은 버리고, 수집이 빠진 날은 관측된 시간만 금액에 넣습니다. 단가를 정하지 않은 클러스터는 기본 단가로 과금해 0원으로 산정되는 클러스터가 없게 했고, 바꾼 단가는 다음 달 1일 0시부터 적용하며 변경 이력을 남깁니다. 어떤 파드도 쓰지 않은 노드 여유분은 업무에 나눠 붙이지 않고 ‘클러스터 공통’ 비용으로 따로 보여 줘, 클러스터를 운영하는 팀이 노드를 줄일지 판단하게 했습니다. 합계마다 ‘계산 보기’로 단가, 사용량, 버림 전후 금액을 펼쳐 볼 수 있습니다.", "a": "multicloud-d3", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "자사 제품 계정 연동", "d": "가진 계정에 따라 로그인과 가입 흐름을 네 갈래로 나눴습니다.", "x": "자사 제품과 계정을 어떻게 연동하나요? 가진 계정에 따라 로그인과 가입 흐름을 네 갈래로 나눴습니다. 문제 CMP는 자사 다른 제품과 함께 납품되기도 하고, 한쪽이 먼저 납품되기도 했습니다. 그래서 사용자마다 가진 계정이 달랐고, 같은 사람이 두 계정을 가진 경우도 있었습니다. 어떻게 판단했나 사용자가 가진 계정의 경우를 모두 나열해 보니 네 가지였습니다. 계정 원본이 두 곳이 되면 어느 쪽이 맞는지 알 수 없어, 수정할 수 있는 곳을 하나로 정했습니다. 정한 것 이메일로 상대 제품 계정을 찾아 흐름을 네 갈래로 나누고, 동기화는 ID, 비밀번호, 이메일, 이름만 합니다.", "a": "multicloud-d4", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "두 제품 정책서의 어긋난 곳", "d": "두 정책서가 어느 결정에서 달라졌는지 이력을 따라 찾아, 하나로 정리했습니다.", "x": "두 제품의 정책서가 서로 다를 때는 어떻게 했나요? 두 정책서가 어느 결정에서 달라졌는지 이력을 따라 찾아, 하나로 정리했습니다. 계정 동기화 회의에서 두 제품의 정책서를 맞춰 보니 두 군데가 어긋나 있었습니다. 삭제한 ID를 다시 쓸 수 있는지, 같은 사람을 무엇으로 판별하는지가 서로 달랐습니다. 원인은 말로 정한 결정이 두 팀에 다르게 기록된 데 있었습니다. 품질팀 리뷰에서 하나로 정리했고, 이후에는 결정마다 언제 누가 정했는지 남겼습니다.", "a": "multicloud-d5", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "연동 실패 안내", "d": "사용자가 고칠 수 있는 인증 실패와, 연동할 대상이 없는 경우를 나눠 안내합니다.", "x": "연동이 실패하면 무엇을 알려 주나요? 사용자가 고칠 수 있는 인증 실패와, 연동할 대상이 없는 경우를 나눠 안내합니다. 클라우드 연동의 ‘연동 상태 확인’은 URL과 토큰 인증에 실패한 경우와, 인증은 됐지만 연동할 대상이 없는 경우를 같은 결과로 보여 줬습니다. 사용자가 고칠 수 있는 실패를 ‘대상 없음’으로 안내하면 사용자는 엉뚱한 곳을 확인하게 됩니다. 상대 팀 API라 실패를 직접 재현할 수 없어, 응답으로 두 경우가 구분되는지부터 확인했습니다. QA가 올린 이슈는 네트워크를 끊은 조건에서 재현된 것이라 그 화면은 정상 동작이었고, 이슈를 버그가 아니라 두 경우를 구분하는 문제로 다시 정리했습니다. 인증 결과에 따라 안내 문구를 나누도록 개발에 요청하고, 정책서의 연동 실패 항목과 이 이슈가 어떻게 이어지는지 이슈 코멘트로 정리했습니다.", "a": "multicloud-d6", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "인증과 세션", "d": "한쪽에서 2단계 인증을 마치면 다른 제품에서도 인증 상태가 유지되고, 10분 동안 활동이 없으면 두 제품 모두 로그아웃합니다.", "a": "multicloud-dec", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "화면 상태 다섯 가지", "d": "쿠버네티스 인벤토리의 모든 화면에 정상, 비어 있음, 불러오는 중(스켈레톤), 오류(영역별 안내와 재시도), 갱신 중(기존 데이터 유지) 다섯 상태를 정의했습니다. 권한이 없을 때와 대상이 없을 때도 빈 화면으로 뭉치지 않게 나눴습니다.", "a": "multicloud-dec", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "자원 분류 다섯 묶음", "d": "네임스페이스 아래 자원을 네임스페이스, 워크로드, 서비스, 스토리지, 설정 다섯 묶음으로 나누고, 클러스터는 Kubernetes, OpenShift, EKS, AKS를 같은 틀로 봅니다.", "a": "multicloud-dec", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "Secret은 통째로 가림", "d": "Secret 자원은 값뿐 아니라 annotation에도 민감한 정보가 들어갈 수 있어, YAML 보기에서 전체를 가리는 쪽으로 제안했습니다.", "a": "multicloud-dec", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "진입 순서는 하나입니다", "d": "클라우드 플랫폼 개요 · 플랫폼마다 리전 유무가 달라도 공급자, 리전, 개요 한 순서로 들어옵니다. 리전이 없는 vSphere와 Kubernetes는 리전 단계를 건너뜁니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "상태는 네 가지로 맞췄습니다", "d": "클라우드 플랫폼 개요 · 플랫폼마다 다른 상태 값을 위험, 확인 필요, 정상, 측정 불가 네 가지 색과 이름으로 맞췄습니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "위험한 자원부터 보여 줍니다", "d": "클라우드 플랫폼 개요 · 개요는 위험한 자원을 먼저 찾는 화면이라, 상태 카드를 누르면 그 상태의 자원만 남깁니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "업무 단위로 찾아 들어갑니다", "d": "쿠버네티스 인벤토리 · 운영자는 자원을 기술 단위가 아니라 업무 단위로 찾습니다. 업무 라벨, 클러스터, 네임스페이스, 자원 순서로 좁혀 갑니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "관계도는 두고 패널만 바꿉니다", "d": "쿠버네티스 인벤토리 · 관계도 전체가 바뀌면 보던 내용을 놓치게 되어, 관계도는 두고 오른쪽 패널을 여는 안을 골랐습니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "같은 라벨이어도 합치지 않습니다", "d": "쿠버네티스 인벤토리 · 합치면 어느 클러스터의 자원인지 알 수 없어 따로 그리고, 라벨이 없는 자원은 미분류로 둡니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "계정 상태에 따라 네 갈래로 나눕니다", "d": "자사 제품 계정 연동 · 두 제품이 함께 또는 따로 납품되어 사용자마다 가진 계정이 달랐습니다. 이메일로 상대 제품 계정을 찾아 흐름을 나눴습니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "본인 확인은 처음 한 번만 합니다", "d": "자사 제품 계정 연동 · 연결은 처음 한 번만 확인하고, ID, 비밀번호, 이메일, 이름만 동기화합니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "계정 원본은 한 곳에만 둡니다", "d": "자사 제품 계정 연동 · 수정과 삭제는 계정을 만든 제품에서만 해, 원본은 늘 한 곳입니다.", "a": "multicloud-res", "c": "multicloud", "n": "멀티클라우드", "g": "클라우드 관리 플랫폼"}, {"k": "사례", "t": "AI 어시스턴트", "d": "운영자가 쓰는 AI 기능(추천 질의, 유휴 자원 찾기, 대시보드 · 리포트 만들기)을 설계했습니다. AI가 실행할 수 있는 조회 기능을 정리하고 같은 질의를 화면과 챗봇에 직접 해 보며, AI가 할 수 있는 범위부터 정했습니다.", "a": "ai-assistant", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "세 단계 판정", "d": "CPU 하나로 유휴 판정 → 세 단계 판정 · 앞 단계에서 정해지면 멈춤", "a": "ai-assistant-prob", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "원래 화면에서 사람이 저장", "d": "채팅에서 바로 실행 → 원래 화면에서 사람이 저장 · AI는 조회와 초안까지", "a": "ai-assistant-prob", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "수요조사 분석", "d": "설문은 비용 예측, 인터뷰는 이상 탐지를 먼저 꼽았습니다.", "x": "고객은 AI에게 무엇을 먼저 원했나요? 설문은 비용 예측, 인터뷰는 이상 탐지를 먼저 꼽았습니다. 문제 AI 기능을 무엇부터 만들지 정할 근거가 없었습니다. 어떻게 판단했나 국내 기업과 공공기관 대상 수요조사를 분석했습니다. 설문에 답한 140개 기관은 규모와 산업별로 나눠 봤고, 인터뷰 21명은 응답 건수와 실제 발언을 봤습니다. 두 조사는 응답 규모가 달라 한 순위로 합치지 않았습니다. 정한 것 설문은 비용 예측과 자원 최적화, 인터뷰는 이상 탐지를 먼저 꼽았습니다.", "a": "ai-assistant-d1", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "유휴 자원 판정 기준", "d": "CPU 하나로 정하지 않고, 세 단계를 차례로 봅니다.", "x": "‘안 쓰는 자원’은 무엇을 기준으로 판정하나요? CPU 하나로 정하지 않고, 세 단계를 차례로 봅니다. 문제 AI가 ‘안 쓰는 자원’을 답하려면 판정 기준이 있어야 했는데, CPU 하나로 보면 틀리기 쉬웠습니다. 어떻게 판단했나 틀리는 경우부터 찾았습니다. 캐시나 프록시 서버는 CPU가 낮아도 네트워크로 일하고, 전원이 꺼진 VM도 스토리지 비용은 냅니다. 클라우드 공급자와 운영 도구의 판정 기준도 함께 참고했습니다. 예를 들어 AWS Compute Optimizer는 14일 동안 CPU 최대 사용률 5% 미만, 네트워크 하루 5MB 미만인 인스턴스를 유휴로 봅니다. 정한 것 만든 지 14일 미만은 보류, 14일 넘게 꺼져 있으면 장기 미사용, 그 외는 CPU와 네트워크를 함께 보는 순서로 판정합니다.", "a": "ai-assistant-d2", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "채팅에서의 권한", "d": "AI는 조회와 초안까지, 저장은 원래 화면에서 사람이 합니다.", "x": "화면이 없는 채팅에서 권한은 어떻게 지키나요? AI는 조회와 초안까지, 저장은 원래 화면에서 사람이 합니다. 문제 콘솔은 화면마다 권한을 검사합니다. 그런데 AI 채팅에는 화면이 없어서, 사용자 권한 밖의 요청을 어디서 막을지 정해야 했습니다. 어떻게 판단했나 개발팀이 낸 ‘역할 권한만 검사’ 안을 받아들이기 전에, 실제 운영자 권한으로 개발 서버에서 직접 시험했습니다. 역할 밖 기능이 열린 경우는 없었고, 읽기 권한으로 시도한 변경은 모두 거부됐습니다. 정한 것 AI는 조회와 초안까지만 합니다. 삭제와 일괄 변경은 원래 화면으로 안내하고, 생성은 값을 채운 생성 화면을 열어 주어 저장은 사용자가 직접 합니다.", "a": "ai-assistant-d3", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "추천 대시보드", "d": "추천할 레이아웃을 미리 정해 두고 그중에서 고릅니다.", "a": "ai-assistant-dec", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "AI 리포트 생성", "d": "요청에 빠진 값은 AI가 되묻고, 발송 시각만 빠지면 오전 9시로 채웁니다. 받는 사람은 생성 화면에서 사람이 고릅니다.", "a": "ai-assistant-dec", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "조회는 바로 답합니다", "d": "AI 채팅 · 조회와 초안은 채팅에서 바로 답합니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "삭제는 원래 화면으로 안내합니다", "d": "AI 채팅 · 여러 VM을 한꺼번에 지우는 일은 채팅에서 실행하지 않고 원래 화면으로 안내합니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "저장은 원래 생성 화면에서 합니다", "d": "AI 채팅 · AI용 권한을 새로 만들지 않고 기존 역할 권한을 쓰되, 저장은 원래 화면에서 사용자가 합니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "기준 자원부터 되묻습니다", "d": "대시보드 · 리포트 생성 · 대상 자원이 없으면 먼저 묻고, 위젯 구성안을 이유와 함께 보여 줍니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "미리 본 뒤 고릅니다", "d": "대시보드 · 리포트 생성 · 실제 데이터로 미리 본 뒤 만들 위젯만 고릅니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "리포트는 수신자만 비워 둡니다", "d": "대시보드 · 리포트 생성 · 대시보드, 요일, 시각은 채팅에서 채우고, 사용자 검색이 필요한 수신자는 생성 화면에서 고릅니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "CPU 하나로 정하지 않습니다", "d": "유휴 자원 판정 · 캐시나 프록시 서버는 CPU가 낮아도 네트워크로 일하고 있어, 여러 지표로 판정합니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "앞 단계에서 정해지면 멈춥니다", "d": "유휴 자원 판정 · 제외, 상태값, 여러 지표 세 단계로 보고, 앞 단계에서 정해지면 다음 단계로 가지 않습니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "확정과 의심을 나눕니다", "d": "유휴 자원 판정 · 확정이 어려운 자원은 의심으로 따로 알리고, 판단 근거와 회수 가능량을 함께 답합니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "답보다 이유를 봤습니다", "d": "되묻기 테스트 · 답이 나왔는지보다, 답하지 못할 때 이유와 필요한 정보를 말하는지로 채점했습니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "한 단어로는 되묻지 못했습니다", "d": "되묻기 테스트 · ‘왜?’처럼 한 단어로 물으면 AI가 앞 질문과 잇지 못해, 사용자가 질문을 다시 다듬어야 했습니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "수요를 먼저 확인했습니다", "d": "되묻기 테스트 · 설문은 비용 예측, 인터뷰는 이상 탐지를 먼저 꼽았고, 응답 규모가 달라 한 순위로 합치지 않았습니다.", "a": "ai-assistant-res", "c": "ai-assistant", "n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼"}, {"k": "사례", "t": "인시던트", "d": "장애가 났을 때 무엇부터 처리할지 보이도록 첫 화면을 구성하고, 처리 기한과 장애 건수, 처리 시간을 세는 기준을 정했습니다.", "a": "incident", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "실제 발생 시각", "d": "기한 기준 없음 → 실제 발생 시각 · 처리 기한을 세는 기준", "a": "incident-prob", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "한 묶음", "d": "두 묶음 → 한 묶음 · 한 장애는 한 번만 셈", "a": "incident-prob", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "처리 완료", "d": "보고서 확정 → 처리 완료 · 처리 시간을 멈추는 시점", "a": "incident-prob", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "시안 비교", "d": "의견마다 다른 안 → 시안 비교 · 화면 구성을 하루 만에 결정", "a": "incident-prob", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "처리 기한의 시작 시각", "d": "장애가 실제로 난 시각부터 셉니다.", "x": "처리 기한은 언제부터 세나요? 장애가 실제로 난 시각부터 셉니다. 문제 기한을 언제부터 세는지 정해지지 않아 화면에 처리 기한이 없었습니다. 운영자는 기한을 넘긴 장애부터 처리해야 하는데, 기준을 잘못 잡으면 늦게 등록한 장애일수록 기한이 넉넉해 보입니다. 어떻게 판단했나 기한의 시작을 등록, 감지, 실제 발생 가운데 무엇으로 할지 실제 사례로 따져 봤습니다. 02:00에 난 Critical 장애(기한 2시간)를 09:00에 등록하면, 등록 시각 기준으로는 ‘2시간 남음’이지만 실제로는 이미 5시간을 넘겼습니다. 등록 시각을 기준으로 잡으면 급한 장애가 아래로 밀리게 됩니다. 사람이 티켓을 접수하는 일반 ITSM(IT 서비스 관리) 도구는 보통 접수 시각부터 기한을 셉니다. CMP는 모니터링 알람으로 발생 시각을 알 수 있어, 실제 발생 시각을 기준으로 삼았습니다. 정한 것 기한은 실제 발생 시각부터 세고, 처리 완료되면 멈춥니다.", "a": "incident-d1", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "묶음별 건수 세는 법", "d": "한 장애는 기한 초과, 임박, 준수 가운데 한 곳에만 넣어 셉니다.", "x": "묶음별 건수는 어떻게 세나요? 한 장애는 기한 초과, 임박, 준수 가운데 한 곳에만 넣어 셉니다. 문제 한 장애가 ‘책임자 확인 필요’이면서 ‘기한 초과’이면 두 묶음에 모두 세어져, 묶음 건수를 더하면 실제 장애 수보다 많았습니다. 어떻게 판단했나 책임자는 묶음 건수로 팀 상황을 판단하므로, 건수의 합이 실제 장애 수와 같아야 했습니다. 한 장애가 여러 조건에 걸리면, 더 먼저 손대야 하는 묶음이 앞에 오도록 순서를 매겼습니다. 정한 것 책임자 확인 → 기한 초과 → 기한 임박 → 보고서 작성 순으로 확인해, 처음 맞는 묶음 하나에만 넣습니다. 첫 묶음 안에서 기한을 넘긴 건수는 따로 표시했습니다.", "a": "incident-d2", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "의견이 갈린 화면 구성", "d": "다섯 안을 시안으로 그려 보고 하루 만에 바꿨습니다.", "x": "의견이 갈린 화면 구성은 어떻게 정했나요? 다섯 안을 시안으로 그려 보고 하루 만에 바꿨습니다. 문제 처리 현황 목록을 어떻게 구성할지 리뷰어마다 의견이 달랐고, 처음 정한 ‘한 목록에 섞기’ 안도 실제 화면에서 어떻게 보일지 확신이 없었습니다. 어떻게 판단했나 말로 계속 논의하는 대신, 나온 다섯 안을 모두 AI로 시안까지 그려 같은 데이터로 나란히 비교했습니다. 디자이너, 기획자, 운영자, 엔지니어 관점의 AI 검토 점수는 놓친 관점을 찾는 참고로만 썼습니다. 정한 것 시안으로 그려 보니, 처음 정한 ‘한 목록에 섞기’ 안은 경과 막대가 가로 스크롤 뒤로 숨었습니다. 처리할 건과 전체 목록을 다른 화면으로 나누는 안으로 하루 만에 바꿨습니다.", "a": "incident-d3", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "통계용 처리 8단계", "d": "처리 완료는 책임자, 보고서 확정은 검토자. 그래서 처리 시간은 처리 완료에서 멈춥니다.", "a": "incident-dec", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "통계 지표 여섯 개", "d": "책임자가 묻는 질문 하나에 지표 하나. 집계할 수 없는 자원별 분포는 뺐습니다.", "a": "incident-dec", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "정한 것", "t": "이전 버전 대조 54 → 25", "d": "기획서에 바꾼다고 적은 것만 의도한 변경으로 보고 AI가 코드와 대조. 25항목(46%)만 직접 판단했습니다.", "a": "incident-dec", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "기한은 실제 발생 시각부터 셉니다", "d": "완성 화면 · 늦게 등록한 장애가 여유 있어 보이지 않게, 실제 발생 시각부터 세고 처리 완료되면 멈춥니다.", "a": "incident-res", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "한 장애는 기한 초과, 임박, 준수 가운데 한 곳에만 넣어 셉니다", "d": "완성 화면 · 기한 초과, 임박, 준수 순서로 확인해 처음 맞는 곳에만 넣어, 세 건수를 더하면 실제 장애 수와 같습니다.", "a": "incident-res", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "처리할 건과 통계를 나눴습니다", "d": "완성 화면 · 첫 화면은 기한을 넘긴 장애와 곧 넘길 장애부터 보이고, 통계는 별도 화면으로 뺐습니다.", "a": "incident-res", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "번호로 설명을 찾아갑니다", "d": "화면 설계서 · 화면 위 번호를 누르면 오른쪽에 해당 기능 설명이 나와, 화면과 정의서를 번호로 맞춥니다.", "a": "incident-res", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "화면은 AI가 그리고, 결정은 기획자가 내립니다", "d": "화면 설계서 · AI가 디자인 양식과 규격대로 화면과 설명을 그리고, 결정은 사람이 검토하며 내립니다.", "a": "incident-res", "c": "incident", "n": "인시던트", "g": "클라우드 관리 플랫폼"}, {"k": "사례", "t": "제품 전략", "d": "모두가 ‘통합 관리’를 말하는 시장에서, 고객이 CMP를 사는 이유를 ‘규정대로 운영했다는 증빙’으로 다시 정의해 제안했습니다.", "a": "strategy", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "‘규정대로 운영했다는 증빙’", "d": "경쟁 제품과 같은 ‘통합 관리’ → ‘규정대로 운영했다는 증빙’ · 고객이 CMP를 사는 이유를 다시 정의", "a": "strategy-prob", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "‘등급 운영과 증빙’에 집중", "d": "다섯 방향이 나란히 → ‘등급 운영과 증빙’에 집중 · 범용 통합 콘솔은 후순위로 제안", "a": "strategy-prob", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결과", "t": "단계마다 넘어갈 조건이 있는 계획", "d": "일정만 있는 로드맵 → 단계마다 넘어갈 조건이 있는 계획 · 조건을 못 채우면 다음 단계 기능은 만들지 않음", "a": "strategy-prob", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "구매 이유를 찾은 곳", "d": "법령과 고시의 의무 조항에서 찾았습니다.", "x": "고객이 사는 이유는 어디서 찾았나요? 법령과 고시의 의무 조항에서 찾았습니다. 문제 경쟁 제품도 모두 통합 관리를 내세워, 같은 말로는 CMP를 고를 이유를 설명할 수 없었습니다. 어떻게 판단했나 기능이 아니라 고객이 돈을 쓰는 이유부터 찾기로 했습니다. 2025년 정부 전산 시설 화재 뒤 공공과 금융에서는 등급별 복구, 훈련, 보고 요구가 커졌습니다. 그래서 전자금융감독규정과 공공 정보시스템 안정성 관련 고시의 의무 조항을 하나씩 꺼내 지금 CMP 기능과 대조했습니다. 정한 것 의무 조항과 지금 기능을 한 줄씩 대조해 보니 등급, 복구, 훈련 증빙은 비어 있었고 보고 증빙은 일부만 있었습니다. 이 빈자리를 제품 방향의 근거로 삼았습니다.", "a": "strategy-d1", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "다섯 방향 비교", "d": "다섯 방향을 같은 세 기준으로 비교했습니다.", "x": "여러 방향 가운데 무엇을 어떻게 골랐나요? 다섯 방향을 같은 세 기준으로 비교했습니다. 문제 할 일 목록이 늘기만 하고, 무엇에 집중하고 무엇을 그만둘지 정할 기준이 없었습니다. 어떻게 판단했나 국내외 경쟁 제품의 공식 페이지를 관리 대상과 고객 가치로 나눠 보니, 국내에서 규정 준수 증빙을 내세운 곳은 없었습니다. 방향 다섯 안은 고객이 살 이유가 있는지, 기존 콘솔로는 할 수 없는 일인지, 경쟁 제품이 비워 둔 자리인지 세 기준으로 같은 표에 놓고 비교했습니다. 정한 것 등급 운영과 증빙을 중심에 두고, VMware 전환 지원은 민간 고객을 들이는 입구로 삼자고 제안했습니다. 비용 관리는 보강 요소로, 범용 통합 콘솔은 후순위로 두는 안입니다.", "a": "strategy-d2", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "결정", "t": "단계별로 넘어갈 조건", "d": "단계마다 다음으로 넘어갈 조건을 먼저 정했습니다.", "x": "계획이 틀렸다면 언제 멈추나요? 단계마다 다음으로 넘어갈 조건을 먼저 정했습니다. 문제 방향을 정해도 고객이 실제로 원하는지는 만들어 보기 전까지 알 수 없습니다. 일정만 적힌 로드맵으로는 방향이 틀려도 언제 멈출지 알기 어려웠습니다. 어떻게 판단했나 기능부터 만들면 방향이 틀렸을 때 손실이 커서, 단계마다 무엇이 확인되면 다음으로 갈지를 먼저 정했습니다. 정한 것 단계마다 다음 단계로 넘어갈 조건을 두고, 그 조건을 채우지 못하면 다음 단계 기능은 만들지 않기로 했습니다.", "a": "strategy-d3", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "의무 조항부터 확인했습니다", "d": "의무 대조 · 고객이 사는 이유를 홍보 문구가 아니라 법령과 고시의 의무 조항에서 찾았습니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "있음, 일부, 없음으로 나눴습니다", "d": "의무 대조 · 조항마다 지금 CMP 기능을 있음, 일부, 없음 셋으로 나눠 표시했고, 비어 있는 기능이 등급, 복구, 훈련 증빙 쪽에 몰려 있었습니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "같은 세 기준으로 비교했습니다", "d": "포지셔닝 · 방향 다섯 안을 고객이 살 이유가 있는지, 기존 콘솔로는 할 수 없는지, 경쟁 제품이 비워 둔 자리인지 세 기준으로 같은 표에 놓고 비교했습니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "후순위도 정했습니다", "d": "포지셔닝 · 먼저 추진할 방향만 정하지 않고 후순위도 함께 정했습니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "조건을 채워야 다음 단계로 갑니다", "d": "단계와 넘어갈 조건 · 앞 단계의 조건을 채우지 못하면 다음 단계 기능은 만들지 않습니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "프로토타입", "t": "첫 3개월은 검증에 씁니다", "d": "단계와 넘어갈 조건 · 인터뷰, 시안 확인, 파일럿으로 먼저 검증하고 3개월 뒤에 계속, 수정, 중단을 정합니다.", "a": "strategy-res", "c": "strategy", "n": "제품 전략", "g": "클라우드 관리 플랫폼"}, {"k": "사례", "t": "기획팀 AX", "d": "기획서 작성부터 개발 화면 품질 검사까지 사람과 AI가 같은 기준으로 하도록 정책과 규격, 검사 도구를 만들어 팀에 배포했습니다.", "a": "ax", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결과", "t": "규칙 번호", "d": "정책 없던 화면 → 규칙 번호 · 화면과 정책을 맞춰 빈 곳을 채움", "a": "ax-prob", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결과", "t": "번호 참조", "d": "옮겨 적기 → 번호 참조 · 정책이 바뀌어도 기획서는 그대로", "a": "ax-prob", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결과", "t": "사람이 결정", "d": "AI가 지어냄 → 사람이 결정 · AI가 정하지 않을 네 가지 조건", "a": "ax-prob", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결과", "t": "직접 해 보기", "d": "읽고 의견 → 직접 해 보기 · 담당자가 확인하는 통과 기준", "a": "ax-prob", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결정", "t": "AI가 그린 화면이 틀린 원인", "d": "AI가 틀리게 그린 곳은 기획서에 적혀 있지 않은 부분이었습니다.", "x": "AI가 그린 화면이 틀린 원인은 무엇이었나요? AI가 틀리게 그린 곳은 기획서에 적혀 있지 않은 부분이었습니다. 문제 기획서를 AI에 주고 목업을 그리게 하자, 권한이 없는 곳의 버튼을 모두 누를 수 있게 그리는 등 틀린 화면이 나왔습니다. 어떻게 판단했나 AI가 틀리게 그린 곳을 모아 보니 대부분 기획서에 적혀 있지 않은 부분이었습니다. 권한이 적혀 있지 않으면 버튼을 모두 활성으로 그렸고, 화면 형태가 없으면 모달을 페이지로 만들었고, 문구가 없으면 지어 넣었습니다. 그래서 고칠 곳은 AI가 아니라 기획서의 빈칸이었습니다. 정한 것 권한, 화면 목록과 형태, 빈 상태와 오류 문구까지 적도록 작성 규격을 만들고, 정하지 않은 내용은 ‘미확정’ 칸에 모으게 했습니다.", "a": "ax-d1", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결정", "t": "정책은 번호로 참조", "d": "기획서에는 정책 문장 대신 규칙 번호만 적습니다.", "x": "정책이 바뀌면 기획서는 어떻게 하나요? 기획서에는 정책 문장 대신 규칙 번호만 적습니다. 문제 기획서마다 정책 문장을 옮겨 적다 보니, 정책이 바뀌면 기획서를 하나씩 열어 같은 문장을 찾아 고쳐야 했습니다. 그 과정에서 기획서끼리 문장이 서로 달라지기도 했습니다. 어떻게 판단했나 같은 규칙을 여러 곳에 적은 게 원인이었습니다. 규칙은 한 곳에만 두고 기획서는 그 규칙을 가리킵니다. 정한 것 공통 정책의 규칙마다 번호를 붙이고, 기획서에는 정책 문장을 옮겨 적는 대신 그 번호를 적습니다.", "a": "ax-d2", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "결정", "t": "AI에게 맡기지 않는 네 가지", "d": "네 가지 조건 가운데 하나라도 해당하면 사람이 정합니다.", "x": "AI에게 어디까지 맡기나요? 네 가지 조건 가운데 하나라도 해당하면 사람이 정합니다. 문제 ‘정해지지 않은 내용은 알아서 정리하라’고 맡기자, AI가 원문에 없는 값을 지어 넣었습니다. 어떻게 판단했나 AI에게 맡기는 범위를 늘리기 전에, 사람이 꼭 정해야 하는 경우부터 정했습니다. 원문에 없는 사실, 보안 · 과금처럼 되돌리기 어려운 것, 확정 규칙과의 충돌, 확정 결정 뒤집기를 기준으로 삼았습니다. 정한 것 네 조건 중 하나라도 걸리면 사람이 결정합니다.", "a": "ax-d3", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "정한 것", "t": "직접 해 보는 통과 기준", "d": "작성자가 아닌 팀원이 사용 안내 따라 하기, 비활성 사유 확인, 이름으로 정의서 찾기 세 가지를 직접 해 봅니다. 하나라도 실패하면 반영하지 않습니다.", "a": "ax-dec", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "기획서에는 규칙 번호만 적습니다", "d": "공통 정책 · 정책 문장을 옮겨 적으면 정책이 바뀔 때마다 기획서를 하나씩 고쳐야 해서, 규칙 번호로만 참조합니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "없는 번호는 자동으로 검사합니다", "d": "공통 정책 · 검토 요청마다 없는 규칙 번호를 가리킨 곳이 있는지 검사합니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "네 조건 중 하나면 사람이 결정합니다", "d": "사람이 결정하는 기준 · 원문에 없는 사실, 보안 · 개인정보 · 보관 · 과금, 확정 규칙과 충돌, 확정 결정 번복 가운데 하나라도 걸리면 사람이 결정합니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "사람에게 넘기지 않을 때 AI가 고르는 순서", "d": "사람이 결정하는 기준 · 확정 규칙과 맞는 안, 최신 원문을 따른 안, 되돌리기 쉬운 안 순으로 고릅니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "읽지 않고 직접 해 봅니다", "d": "반영 전 리뷰 · 읽기만 해서는 동작하지 않는 곳을 찾기 어려워서, 작성자가 아닌 팀원이 직접 해 봅니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "하나라도 실패하면 반영하지 않습니다", "d": "반영 전 리뷰 · 사용 안내 따라 하기, 비활성 사유 확인, 이름으로 정의서 찾기 가운데 하나라도 실패하면 반영하지 않습니다.", "a": "ax-res", "c": "ax", "n": "기획팀 AX", "g": "기획 프로세스"}, {"k": "사례", "t": "AI 테스트 자동화", "d": "기획서와 요구사항을 기준으로 CMP 4.0 화면을 검사하는 AI 테스트 자동화 절차와 판정 기준을 설계했습니다.", "a": "qa40", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "결과", "t": "기획서부터 만들고 검사", "d": "기획서 없는 화면 → 기획서부터 만들고 검사 · 동작의 기준을 먼저 세움", "a": "qa40-prob", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "결과", "t": "차수별 검사로 운영", "d": "품질 검사 없음 → 차수별 검사로 운영 · CMP 4.0 기능 17개 · 케이스 4,076개, 결함과 기획 수정 425건", "a": "qa40-prob", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "결정", "t": "기획서 없는 화면의 검사 기준", "d": "기획서를 동작의 기준으로 삼았습니다.", "x": "기획서 없이 만든 화면은 무엇을 기준으로 검사하나요? 기획서를 동작의 기준으로 삼았습니다. 문제 CMP 4.0 화면 다수는 기획서 없이 먼저 개발돼, 무엇이 맞는 동작인지 기준이 없었습니다. 어떻게 판단했나 기준 없이 검사하면 지금 화면의 동작을 정답으로 삼게 됩니다. 그래서 기준이 없는 화면은 검사보다 기준 만들기부터 했습니다. 정한 것 기획서를 동작의 기준으로 삼고, 기획서와 다르게 동작하면 결함으로 봅니다.", "a": "qa40-d1", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "결정", "t": "일곱 가지 검사 나누기", "d": "케이스 만들기, 클릭 검사, 시나리오, API · 데이터, 디자인 대조, 재검증, 사용성 검토를 AI 에이전트 여럿이 나눠 맡습니다.", "x": "권한, 데이터, 디자인까지 한 번에 어떻게 검사하나요? 케이스 만들기, 클릭 검사, 시나리오, API · 데이터, 디자인 대조, 재검증, 사용성 검토를 AI 에이전트 여럿이 나눠 맡습니다. 문제 동작뿐 아니라 권한, 데이터, 디자인, 용어까지 봐야 해서, 사람이 직접 하기에는 범위가 너무 넓었습니다. 어떻게 판단했나 검사를 종류별로 나누면 각각은 반복 작업이라 AI 에이전트에 맡기고, 판단과 결정만 사람이 하기로 했습니다. 정한 것 케이스 만들기, 클릭 검사, 시나리오, API · 데이터, 디자인 대조, 재검증, 사용성 검토를 AI 에이전트가 나눠 맡습니다. 기획서에 정해지지 않은 내용은 결함으로 보지 않고 ‘결정 필요’로 사람에게 올립니다.", "a": "qa40-d2", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "결정", "t": "화면 문구 수집", "d": "화면 문구를 화면만이 아니라 코드에서도 모았습니다.", "x": "화면 문구는 어디서 모았나요? 화면 문구를 화면만이 아니라 코드에서도 모았습니다. 문제 화면 문구를 정리하려 했는데, 화면만 보고 모으면 데이터가 있는 상태의 문구만 나왔습니다. 어떻게 판단했나 오류, 토스트, 확인 창처럼 특정 상황에서만 뜨는 문구는 화면을 돌아다니며 다 찾기 어려워서, 문구가 실제로 들어 있는 코드를 봐야 했습니다. 정한 것 화면 코드에서 한글 문구를 모두 뽑았습니다.", "a": "qa40-d3", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "정한 것", "t": "빈칸이 남으면 시작하지 않음", "d": "화면 · 부품마다 기본 점검 110개로 범위표를 만들고, 해당 없음은 이유를 적습니다. 빈칸이 남으면 엑셀과 보고서를 만들지 않습니다.", "a": "qa40-dec", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "기획서가 없으면 기획서부터 만듭니다", "d": "정비 흐름 · 기획서가 없는 선개발 화면은 동작을 검사하지 않고, 화면 설계서로 기획서를 먼저 만듭니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "단계마다 끝나는 조건이 있습니다", "d": "정비 흐름 · 누가 하는지, 무엇이 나오는지, 언제 끝나는지를 단계마다 정했습니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "차수를 끝내는 기준이 있습니다", "d": "정비 흐름 · 중요도 ‘상’ 케이스가 모두 통과하고 심각 결함 0건, 차단 10% 이하일 때만 다음 차수로 넘어갑니다. 못 채우면 같은 차수를 다시 돌립니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "하위 에이전트가 나눠 맡습니다", "d": "품질 검사 ①–⑦ · 케이스, 클릭, 시나리오, API, 디자인, 재검증, 사용성을 하위 에이전트가 나눠 맡습니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "빈칸이 남으면 멈춥니다", "d": "품질 검사 ①–⑦ · 케이스 범위표에 빈칸이 남으면 엑셀과 보고서를 만들지 않습니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "오탐은 다시 실행해 걸러 냅니다", "d": "품질 검사 ①–⑦ · 결함 후보를 처음부터 다시 실행해 오탐을 빼고 범주와 심각도를 답니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "결과마다 가는 곳이 다릅니다", "d": "결과 처리 · 결함은 개발 요청으로, 기획 차이와 결정 필요는 결정표로, 근거 없는 변경안은 개선 제안으로 보냅니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "한 항목은 한 곳에만 둡니다", "d": "결과 처리 · 같은 문제는 결함과 결정 필요 중 한 곳에만 올라갑니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "상태로 닫습니다", "d": "결과 처리 · 수정 확인에서 통과하면 확인 완료, 실패하면 재발, 근거 규칙이 없어지면 기획 변경으로 닫습니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "자동 점검은 후보만 찾습니다", "d": "화면 문구 판단 · 걸린 줄이 모두 틀린 것은 아니어서 판단은 따로 합니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "정책에 없는 형식은 보류합니다", "d": "화면 문구 판단 · 마침표 유무처럼 정책이 없는 형식은 혼자 정하지 않고 결정표로 넘깁니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}, {"k": "프로토타입", "t": "제안 문구도 다시 검사합니다", "d": "화면 문구 판단 · 고친 문구가 또 규칙에 걸리지 않는지 제안 점검이 다시 확인합니다.", "a": "qa40-res", "c": "qa40", "n": "AI 테스트 자동화", "g": "기획 프로세스"}],TH={"ex-dash": {"n": "대시보드와 분석", "g": "데이터 옵저버빌리티", "d": "고객사마다 화면을 만드는 대신, 운영자가 위젯을 골라 엮는 대시보드를 설계했습니다.", "i": "img/dash_live.webp"}, "ex-mon": {"n": "데이터 모니터링", "g": "데이터 옵저버빌리티", "d": "DB부터 인프라까지 같은 화면 틀로 묶고, 문제가 있는 대상을 맨 앞에 두었습니다. 대상은 업무 단위로 묶어 서로의 연결 관계를 한 장에 그렸습니다.", "i": "img/mon_db.webp"}, "ex-app": {"n": "애플리케이션 분석", "g": "데이터 옵저버빌리티", "d": "서버 쪽에서는 거래 하나가 웹서버에서 DB까지 어느 구간에서 느려졌는지(트랜잭션 E2E ), 사용자 쪽에서는 브라우저에서 웹 애플리케이션이 얼마나 느린지( RUM )를 각각 볼 수 있게 기획했습니다.", "i": "img/rum_main.webp"}, "ex-agent": {"n": "에이전트 운영", "g": "데이터 옵저버빌리티", "d": "엔지니어가 서버에 접속해 명령어로 하던 에이전트 패치를, 운영자가 화면에서 버튼으로 할 수 있게 바꿨습니다. 패치 뒤 상태 변화와 결과, 연결된 대상, 로그도 한 화면에서 봅니다.", "i": "img/ag_list.webp"}, "ex-docs": {"n": "기획 체계 구축", "g": "기획 프로세스", "d": "기획 체계를 처음부터 만들었습니다. 기획 과정과 문서 양식을 정하고, Figma 기획서도 여럿이 같은 규칙으로 쓰게 했습니다.", "i": "img/dc_system.webp"}, "multicloud": {"n": "멀티클라우드", "g": "클라우드 관리 플랫폼", "d": "구조가 다른 클라우드 자원도 운영자가 같은 순서로 볼 수 있게 했습니다. 쿠버네티스 비용을 업무별로 나누는 과금 기준과 자사 제품과의 계정 연동 규칙도 정했습니다.", "i": "img/mc_int.webp"}, "ai-assistant": {"n": "AI 어시스턴트", "g": "클라우드 관리 플랫폼", "d": "운영자가 쓰는 AI 기능(추천 질의, 유휴 자원 찾기, 대시보드 · 리포트 만들기)을 설계했습니다. AI가 실행할 수 있는 조회 기능을 정리하고 같은 질의를 화면과 챗봇에 직접 해 보며, AI가 할 수 있는 범위부터 정했습니다.", "i": "img/ai_ask.webp"}, "incident": {"n": "인시던트", "g": "클라우드 관리 플랫폼", "d": "장애가 났을 때 무엇부터 처리할지 보이도록 첫 화면을 구성하고, 처리 기한과 장애 건수, 처리 시간을 세는 기준을 정했습니다.", "i": "img/inc_before.webp"}, "strategy": {"n": "제품 전략", "g": "클라우드 관리 플랫폼", "d": "모두가 ‘통합 관리’를 말하는 시장에서, 고객이 CMP를 사는 이유를 ‘규정대로 운영했다는 증빙’으로 다시 정의해 제안했습니다.", "i": "img/st59.webp"}, "ax": {"n": "기획팀 AX", "g": "기획 프로세스", "d": "기획서 작성부터 개발 화면 품질 검사까지 사람과 AI가 같은 기준으로 하도록 정책과 규격, 검사 도구를 만들어 팀에 배포했습니다.", "i": "img/ax_spec.webp"}, "qa40": {"n": "AI 테스트 자동화", "g": "기획 프로세스", "d": "기획서와 요구사항을 기준으로 CMP 4.0 화면을 검사하는 AI 테스트 자동화 절차와 판정 기준을 설계했습니다.", "i": "img/qa_flow_p.webp"}};I=I.filter(function(x){return x.t});var box=document.getElementById('sx'),q=document.getElementById('sxq'),r=document.getElementById('sxr');
function esc(t){return t.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function hl(t,w){t=esc(t);if(!w)return t;var i=t.toLowerCase().indexOf(w.toLowerCase());return i<0?t:t.slice(0,i)+'<mark>'+t.slice(i,i+w.length)+'</mark>'+t.slice(i+w.length)}
function snip(t,w){var i=t.toLowerCase().indexOf(w.toLowerCase());if(i<0)return t.length>90?t.slice(0,90)+'…':t;var a=Math.max(0,i-36);return (a?'…':'')+t.slice(a,a+110)+(a+110<t.length?'…':'')}
function run(){var w=q.value.trim();document.querySelectorAll('.sx-kw button').forEach(function(b){b.classList.toggle('on',b.dataset.kw===w)});
 if(!w){r.innerHTML='<p class="sx-c">키워드를 고르거나 입력하세요. 전체 사례 '+Object.keys(TH).length+'개</p><div class="sx-cards">'+Object.keys(TH).map(function(c){var t=TH[c];return '<a class="sx-card" href="#'+c+'"><span class="sx-th">'+(t.i?'<img src="'+t.i+'" alt="" loading="lazy">':'')+'</span><b>'+esc(t.n)+'</b><small>'+esc(t.g)+'</small></a>'}).join('')+'</div>';return}
 var hits=I.filter(function(x){return (x.t+' '+x.d+' '+(x.x||'')+' '+x.n).toLowerCase().indexOf(w.toLowerCase())>=0});
 if(!hits.length){r.innerHTML='<p class="sx-e">‘'+esc(w)+'’가 들어간 내용이 없습니다. 다른 키워드로 찾아보세요.</p>';return}
 var by={},order=[];hits.forEach(function(x){if(!by[x.c]){by[x.c]=[];order.push(x.c)}by[x.c].push(x)});
 r.innerHTML='<p class="sx-c">'+order.length+'개 사례 · '+hits.length+'곳</p>'+order.map(function(c){var L=by[c];var t=TH[c]||{};return '<div class="sx-g"><a class="sx-h" href="#'+c+'"><span class="sx-th">'+(t.i?'<img src="'+t.i+'" alt="" loading="lazy">':'')+'</span><span class="sx-hn"><b>'+esc(L[0].n)+'</b><small>'+esc(L[0].g)+' · '+L.filter(function(x){return x.k!=='사례'}).length+'곳</small><em>'+esc(t.d||'')+'</em></span></a><div class="sx-is">'+L.filter(function(x){return x.k!=='사례'}).slice(0,5).map(function(x){var src=(x.t+' '+x.d).toLowerCase().indexOf(w.toLowerCase())>=0?x.d:(x.x||x.d);return '<a class="sx-i" href="#'+x.a+'"><span class="sx-k">'+x.k+'</span><b>'+hl(x.t,w)+'</b><em>'+hl(snip(src,w),w)+'</em></a>'}).join('')+'</div></div>'}).join('')}
function open(w){box.hidden=false;document.documentElement.classList.add('sx-on');if(w!=null)q.value=w;run();if(!matchMedia('(pointer:coarse)').matches&&(document.documentElement.classList.contains("pcf")||(innerWidth>960&&!document.documentElement.classList.contains("mob"))))setTimeout(function(){q.focus()},30)}
function close(){box.hidden=true;document.documentElement.classList.remove('sx-on')}
q.addEventListener('input',run);
box.addEventListener('click',function(e){if(e.target===box||e.target.closest('[data-sxx]'))close();var k=e.target.closest('[data-kw]');if(k){q.value=q.value.trim()===k.dataset.kw?'':k.dataset.kw;run()}var a=e.target.closest('.sx-r a');if(a)close()});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-sxopen]');if(b){e.preventDefault();open(b.dataset.sxopen||null)}});
document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}else if(e.key==='Escape'&&!box.hidden)close();else if(e.key==='/'&&box.hidden&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();open()}});
})();

/* ===== [28] block-28 ===== */
;
(function(){var b=document.getElementById('pcbtn');b.textContent=window.__pc?'모바일 화면으로 보기':'PC 화면으로 보기';b.onclick=function(){var on=!window.__pc;try{on?localStorage.setItem('pcmode','1'):localStorage.removeItem('pcmode')}catch(e){}var m=document.querySelector('meta[name=viewport]');window.__pc=on;document.documentElement.classList.toggle('pcmode',on);if(m)m.setAttribute('content',on?'width=1440':'width=device-width, initial-scale=1');b.textContent=on?'모바일 화면으로 보기':'PC 화면으로 보기';window.dispatchEvent(new Event('resize'))}})();

/* ===== [29] mobjs ===== */
;
(function(){function go(){if((document.documentElement.classList.contains("pcf")||(innerWidth>620&&!document.documentElement.classList.contains("mob")))||document.documentElement.classList.contains("pcmode"))return;
document.querySelectorAll('.panel.app-p:not([hidden]) .app-body').forEach(function(a){a.style.removeProperty('height');var W=a.clientWidth;
a.querySelectorAll('*').forEach(function(e){if(!e.offsetParent)return;var cs=getComputedStyle(e);
 if(cs.display.indexOf('grid')>-1){var cols=cs.gridTemplateColumns.split(' ').filter(Boolean);if(cols.length>1){var mn=Math.min.apply(null,cols.map(parseFloat));if(mn<130||e.scrollWidth>e.clientWidth+2){var ch=[].filter.call(e.children,function(c){return c.offsetParent});var small=ch.length>=3&&ch.every(function(c){return (c.textContent||'').trim().length<=24&&!c.querySelector('svg,canvas,table,img')});e.classList.add(small?'m2':'m1')}}}
 else if(cs.display.indexOf('flex')>-1&&cs.flexDirection.indexOf('row')===0&&e.scrollWidth>e.clientWidth+2)e.classList.add('mw');
 if((cs.position==='absolute')&&e.getBoundingClientRect().width>W*0.6&&!e.closest('svg'))e.classList.add('mfix');
 if(e.tagName==='TABLE'&&!e.parentElement.classList.contains('mtw')){var w=document.createElement('div');w.className='mtw';e.parentNode.insertBefore(w,e);w.appendChild(e)}});});}
var t;function q(){clearTimeout(t);t=setTimeout(go,120)}
addEventListener('load',q);addEventListener('resize',q);addEventListener('hashchange',q);document.addEventListener('click',q,true);setTimeout(go,600)})();

/* ===== [30] mnavjs ===== */
;
(function(){var L=document.getElementById('links'),M=document.getElementById('menu');if(!L||!M)return;
if(!L.querySelector('.mnav-x')){var x=document.createElement('div');x.className='mnav-x';x.innerHTML='<span>사례 목록</span><button type="button" aria-label="메뉴 닫기">✕</button>';L.insertBefore(x,L.firstChild)}
var bd=document.createElement('div');bd.id='mnavbd';bd.hidden=true;L.parentNode.insertBefore(bd,L);
function sync(){var o=L.classList.contains('open')&&(!document.documentElement.classList.contains("pcf")&&(innerWidth<=960||document.documentElement.classList.contains("mob")));bd.hidden=!o;document.documentElement.classList.toggle('mnav-on',o);document.body.style.overflow=o?'hidden':''}
function close(){L.classList.remove('open');M.setAttribute('aria-expanded','false');sync()}
M.addEventListener('click',function(){setTimeout(sync,0)});bd.addEventListener('click',close);L.querySelector('.mnav-x button').addEventListener('click',close);
L.addEventListener('click',function(e){if(e.target.closest('a,[data-sxopen]'))setTimeout(close,0)});
addEventListener('keydown',function(e){if(e.key==='Escape')close()});addEventListener('resize',sync);addEventListener('hashchange',close)})();

/* ===== [31] abgo ===== */
;
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-abgo]");if(!a)return;e.preventDefault();var t=document.getElementById(a.dataset.abgo);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})});

/* ===== [32] mpjs ===== */
;
(function(){
function st(r){return r.__st||(r.__st={})}
function apply(r){var s=st(r);r.querySelectorAll('[data-when]').forEach(function(e){e.hidden=!e.dataset.when.split(' ').some(function(c){var p=c.split(':');return s[p[0]]===p[1]})});
r.querySelectorAll('[data-set]').forEach(function(b){var ok=b.dataset.set.split(' ').every(function(c){var p=c.split(':');return s[p[0]]===p[1]});b.classList.toggle('on',ok)});
r.querySelectorAll('[data-bind]').forEach(function(e){e.textContent=s['_'+e.dataset.bind]||''})}
function closeSh(r){r.querySelectorAll('.mp-sh').forEach(function(x){x.hidden=true});var d=r.querySelector('.mp-dim');if(d)d.hidden=true;document.documentElement.style.overflow=''}
function show(r,id,push){var cur=r.querySelector('.mp-s:not([hidden])');r.__h=r.__h||[];if(push&&cur)r.__h.push(cur.dataset.s);var tg=r.querySelector('.mp-s[data-s="'+id+'"]');if(!tg)return;
r.querySelectorAll('.mp-s').forEach(function(x){x.hidden=x!==tg});closeSh(r);r.querySelector('.mp-back').hidden=!r.__h.length;r.querySelector('.mp-t').textContent=tg.dataset.t;
if(push){var b=r.querySelector('.mp-ph').getBoundingClientRect();if(b.top<60)scrollBy(0,b.top-120)}}
document.addEventListener('click',function(e){var r=e.target.closest('.mp');if(!r)return;var t=e.target.closest('[data-go],[data-sheet],[data-set],.mp-back,.mp-dim,.mp-x');if(!t||!r.contains(t))return;
if(t.matches('.mp-back')){if(r.__h&&r.__h.length)show(r,r.__h.pop(),false);return}
if(t.matches('.mp-dim,.mp-x')){closeSh(r);return}
if(t.dataset.set){var s=st(r);t.dataset.set.split(' ').forEach(function(c){var p=c.split(':');s[p[0]]=p[1];if(t.dataset.lbl)s['_'+p[0]]=t.dataset.lbl})}
if(t.dataset.go)show(r,t.dataset.go,true);
if(t.dataset.sheet){closeSh(r);var x=r.querySelector('.mp-sh[data-sh="'+t.dataset.sheet+'"]');if(x){x.hidden=false;x.scrollTop=0;r.querySelector('.mp-dim').hidden=false;document.documentElement.style.overflow='hidden'}}
apply(r)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.mp').forEach(closeSh)});
document.querySelectorAll('.mp').forEach(function(r){var s=st(r);(r.dataset.init||'').split(' ').filter(Boolean).forEach(function(c){var p=c.split(':');s[p[0]]=p[1]});
r.querySelectorAll('[data-set][data-lbl]').forEach(function(b){var p=b.dataset.set.split(':');if(s[p[0]]===p[1])s['_'+p[0]]=b.dataset.lbl});apply(r);show(r,r.dataset.first,false)});
})();

/* ===== 휴대폰 대시보드와 인시던트: PC와 같은 값으로 그림 ===== */
(function(){var d=document.getElementById('mp-dash');if(d&&window.ExemLite)window.ExemLite(d);
var box=document.getElementById('mp-inc'),K=window.IncidentKit;if(!box||!K)return;var mp=box.closest('.mp'),det=mp.querySelector('.mp-s[data-s=det]'),f='all',msg='',mv=[],cur=null;
var CL={over:'red',soon:'amber',ok:'green'};
function live(){return K.data.filter(function(x){return CL[K.bucket(x)]})}
function left(x){return (x.deadline-K.now())/6e4}
function tag(x){var l=left(x);return K.dur(l)+(l<0?' 초과':' 남음')}
function home(){var L=live(),n={over:0,soon:0,ok:0};L.forEach(function(x){n[K.bucket(x)]++});
  function k(id,t,v){return '<button class="mp-k '+(CL[id]||'')+(f===id?' on':'')+'" data-mf="'+id+'" type="button"><span>'+t+'</span><b>'+v+'</b></button>'}
  box.innerHTML=K.clock(msg)+'<div class="mp-kpi c2">'+k('over','기한 초과',n.over)+k('soon','기한 임박',n.soon)+k('ok','기한 준수',n.ok)+k('all','전체',L.length)+'</div><p class="mp-sec">우선 처리순 · 기한을 넘긴 것부터</p><div class="mp-list">'+
  (L.filter(function(x){return f==='all'||K.bucket(x)===f}).sort(function(a,b){return a.deadline-b.deadline}).map(function(x){return '<button class="mp-row'+(mv.indexOf(x)>=0?' new':'')+'" data-go="det" data-id="'+x.id+'" type="button"><span class="mp-rt"><b>'+x.id+' '+x.t+'</b><small>'+x.sev+' · '+x.st+'</small></span><em class="mp-bd '+CL[K.bucket(x)]+'">'+tag(x)+'</em><i class="mp-ch">›</i></button>'}).join('')||'<p class="mp-note">이 묶음에는 장애가 없습니다.</p>')+'</div><p class="mp-note">세 묶음을 더하면 전체 건수와 같습니다. 한 장애는 한 곳에만 넣어 셉니다.</p>'}
function detail(){var x=cur,s=['조치 준비','조치 중','처리 완료','완료'],i=s.indexOf(x.st),o=left(x)<0;
  det.dataset.t=x.id;det.innerHTML='<p class="mp-dt">'+x.t+'</p><ol class="mp-steps">'+s.map(function(t,k){return '<li class="'+(k<i?'done':k===i?'on':'')+'"><i>'+(k+1)+'</i>'+t+'</li>'}).join('')+'</ol>'+
  (x.done?'<div class="mp-cal green"><b>처리 시간</b> '+K.dur(x.done.took)+'에서 멈춤<br/><small>처리 완료 '+x.done.at.slice(11,16)+' · 이제 시간이 지나도 늘지 않습니다</small></div>':'<div class="mp-cal '+CL[K.bucket(x)]+'"><b>처리 기한</b> '+tag(x)+'<br/><small>'+x.sev+' '+K.lim[x.sev]+'시간 · 실제 발생 '+K.ts(x.occ).slice(5)+'부터</small></div><button class="mp-btn pri" data-ma="1" type="button">'+(i?'처리 완료':'조치 시작')+'</button>')+
  '<dl class="mp-kv"><dt>기한 일시</dt><dd>'+K.ts(x.deadline).slice(5)+'</dd><dt>담당자</dt><dd>'+x.owner+'</dd><dt>등록 일시</dt><dd>'+K.ts(x.reg).slice(5)+'</dd></dl><p class="mp-note">등록이 늦어도 기한은 실제 발생 시각부터 셉니다.</p>'}
mp.addEventListener('click',function(e){var b=e.target.closest('[data-tm],[data-mf],[data-id],[data-ma]');if(e.target.closest('.mp-back')){msg='';mv=[];home();return}if(!b)return;var q=b.dataset;
  if(q.tm!=null){var l=K.pass(+q.tm);mv=l||[];msg=K.moved(l);f='all';home()}
  if(q.mf){f=q.mf;mv=[];home()}
  if(q.id){cur=K.data.filter(function(x){return x.id===q.id})[0];detail()}
  if(q.ma){if(cur.st==='조치 준비')cur.st='조치 중';else K.finish(cur);detail()}},true);
home()})();

/* ===== [33] scrollnavjs ===== */
;
(function(){var d=document.documentElement,last=scrollY;function mob(){return (!document.documentElement.classList.contains("pcf")&&(innerWidth<=960||document.documentElement.classList.contains("mob")))||d.classList.contains('mob')}
addEventListener('scroll',function(){var y=scrollY;if(!mob()||d.classList.contains('mnav-on')){d.classList.remove('hdr-hide');last=y;return}
if(y>last+6&&y>140)d.classList.add('hdr-hide');else if(y<last-6||y<80)d.classList.remove('hdr-hide');last=y},{passive:true})})();

/* ===== [34] ab3js ===== */
;
(function(){var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll("#about .ab3r").forEach(function(r){var trk=r.querySelector(".ab3trk"),d=r.querySelectorAll(".ab3dots button"),n=d.length,i=0,t=null,vis=false,hold=false;function go(k){i=(k+n)%n;trk.style.transform="translateX("+(-100*i)+"%)";d.forEach(function(b,x){b.classList.remove("on");if(x===i){void b.offsetWidth;b.classList.add("on")}})}function run(){clearInterval(t);r.classList.remove("run");if(rm||!vis||hold)return;void r.offsetWidth;go(i)}d.forEach(function(b,x){b.addEventListener("click",function(){go(x);run()})});r.addEventListener("mouseenter",function(){hold=true;r.classList.add("hold");clearInterval(t)});r.addEventListener("mouseleave",function(){hold=false;r.classList.remove("hold");go(i);run()});r.addEventListener("focusin",function(e){var sl=e.target.closest(".ab3sl");if(sl){var k=[].indexOf.call(trk.children,sl);if(k>-1&&k!==i)go(k)}hold=true;clearInterval(t)});new IntersectionObserver(function(es){vis=es[0].isIntersecting;run()},{threshold:.4}).observe(r)})})();

/* ===== [35] abjump ===== */
;
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-abjump]");if(!a)return;e.preventDefault();var id=a.dataset.abjump;if(location.hash!=="#about")location.hash="about";setTimeout(function(){var t=document.getElementById(id);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})},80)});

/* ===== [36] vxs-js ===== */
;
(function(){var R=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function set(f,v){f.parentNode.style.setProperty('--p',Math.max(0,Math.min(100,v))+'%')}
document.querySelectorAll('.vxs-f').forEach(function(f){var drag=false;
function at(e){var r=f.getBoundingClientRect();set(f,(e.clientX-r.left)/r.width*100)}
f.addEventListener('pointerdown',function(e){var r=f.getBoundingClientRect(),pv=parseFloat(getComputedStyle(f.parentNode).getPropertyValue('--p'))||0,x=r.left+r.width*pv/100;if(Math.abs(e.clientX-x)>48&&!(e.target.closest&&e.target.closest('.vxs-knob')))return;f.parentNode.classList.remove('anim');drag=true;f.setPointerCapture(e.pointerId);f.dataset.touched=1;at(e)});var hd=f.parentNode.querySelector('.vxs-h');if(hd){var pa=hd.querySelector('p.a'),pb=hd.querySelector('p.b');function jump(v){f.dataset.touched=1;var fig=f.parentNode;fig.classList.add('anim');set(f,v);setTimeout(function(){fig.classList.remove('anim')},600)}if(pa)pa.addEventListener('click',function(){jump(100)});if(pb)pb.addEventListener('click',function(){jump(0)})}
f.addEventListener('pointermove',function(e){if(drag)at(e)});
f.addEventListener('pointerup',function(){drag=false});f.addEventListener('pointercancel',function(){drag=false});
if(R){set(f,50);return}
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting||f.dataset.played)return;f.dataset.played=1;io.disconnect();
var t0=null;function step(t){if(f.dataset.touched)return;t0=t0||t;var k=(t-t0)/1100;var v;
if(k<.25)v=100;else if(k<1){var q=(k-.25)/.75;v=100-100*(1-Math.pow(1-q,3))}else{set(f,0);return}
set(f,v);requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.55});io.observe(f)})})();

/* ===== [37] fold2-js ===== */
;
(function(){
 function setup(){
  document.querySelectorAll('section.case article.kd').forEach(function(a){
   var h=a.querySelector('h3'); if(!h||h.dataset.f)return; h.dataset.f=1;
   h.setAttribute('tabindex','0');h.setAttribute('role','button');h.setAttribute('aria-expanded','false');
   h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(a)}});
  });
  document.querySelectorAll('section.case .cs-part[id$="-proc"]').forEach(function(p){
   if(p.dataset.f||!p.offsetParent)return; p.dataset.f=1;
   if(p.scrollHeight<760)return;
   p.classList.add('clip');
   var b=document.createElement('button');b.type='button';b.className='clip-btn';
   b.textContent=/-res$/.test(p.id)?'프로토타입 전체 보기 ↓':'작업한 내용 모두 보기 ↓';
   var lab=b.textContent;b.addEventListener('click',function(e){e.stopPropagation();if(p.classList.contains('clip')){p.classList.remove('clip');b.textContent='접기 ↑';b.classList.add('up')}else{p.classList.add('clip');b.textContent=lab;b.classList.remove('up');p.scrollIntoView({block:'start'})}});
   p.appendChild(b);
  });
 }
 function tog(a,force){var o=force!==undefined?force:!a.classList.contains('open');a.classList.toggle('open',o);if(o)a.querySelectorAll('details.kd-why,details.kd-more').forEach(function(d){d.open=true});var h=a.querySelector('h3');if(h)h.setAttribute('aria-expanded',o)}
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('section.case article.kd'); if(!a)return;
  if(!a.classList.contains('open')){tog(a,true);return}
  if(e.target.closest('a,button,summary,details>*:not(summary) a,input,select,textarea,.shot,.zm,[data-zoom]'))return;if(e.target.closest('details.kd-why,details.kd-more')&&!e.target.closest('summary')&&!e.target.closest('h3,.kd-a'))return;tog(a,false);
 });
 function hash(){var id=location.hash.slice(1);if(!id)return;var el=document.getElementById(id);if(el&&el.matches('article.kd'))tog(el,true);if(el&&el.classList.contains('clip')){el.classList.remove('clip');var b=el.querySelector('.clip-btn');if(b){b.textContent='접기 ↑';b.classList.add('up')}}}
 if(document.readyState!=='loading'){setup();hash()}else document.addEventListener('DOMContentLoaded',function(){setup();hash()});
 addEventListener('hashchange',function(){setTimeout(function(){setup();hash()},50)});
 addEventListener('load',setup);
})();

/* ===== [38] agx-js ===== */
;
(function(){var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
function run(f){var box=f.querySelector('.agx'),t=f.querySelector('.agx-term');if(!box)return;
 if(t){t.classList.add('run');t.querySelectorAll('p').forEach(function(p,i){setTimeout(function(){p.classList.add('on')},150+i*260)})}
 box.classList.add('run');box.classList.remove('fin');var rows=box.querySelectorAll('.agx-r');
 rows.forEach(function(r,i){r.classList.remove('go','done');setTimeout(function(){r.classList.add('go')},300+i*450);setTimeout(function(){r.classList.add('done');if(i===rows.length-1)box.classList.add('fin')},300+i*450+750)})}
document.querySelectorAll('.agx').forEach(function(box){var f=box.closest('figure');
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();run(f)}})},{threshold:.2});io.observe(f);var tm=f.querySelector('.agx-term');if(tm){tm.style.cursor='pointer';tm.addEventListener('pointerdown',function(e){e.stopPropagation()});tm.addEventListener('click',function(e){e.stopPropagation();tm.querySelectorAll('p').forEach(function(p){p.classList.remove('on')});var r=box.querySelector('.agx-r[data-end=ng]');if(r){var em=r.querySelector('em');em.className='ng';em.textContent='실패';r.classList.remove('retry');var bt=r.querySelector('.agx-re');if(bt)bt.style.display='';var u=r.querySelector('.agx-bar u');u.removeAttribute('style');box.querySelector('.agx-why').style.visibility='';box.querySelector('.agx-sum').textContent='대상 3개'}setTimeout(function(){run(f)},50)})}var c=f.querySelector('.vxs-hint');if(c&&!c.dataset.t){c.dataset.t=1;c.innerHTML='<b class="vx-act">재배포를 눌러 보세요 · 터미널을 누르면 다시 재생</b> · '+c.innerHTML}
 var b=box.querySelector('.agx-re');if(!b)return;
 b.addEventListener('pointerdown',function(e){e.stopPropagation()});
 b.addEventListener('click',function(e){e.stopPropagation();var r=b.closest('.agx-r'),em=r.querySelector('em'),u=r.querySelector('.agx-bar u');
  b.style.display='none';em.className='';em.textContent='진행 중';r.classList.add('retry');box.querySelector('.agx-why').style.visibility='hidden';
  u.style.transition='none';u.style.width='0';u.style.background='color-mix(in srgb,var(--c) 70%,#fff)';void u.offsetWidth;u.style.transition='width .9s ease-out';u.style.width='100%';
  setTimeout(function(){em.className='ok';em.textContent='성공';box.querySelector('.agx-sum').textContent='대상 3개 · 모두 성공'},950)});
});})();

/* ===== [39] vxplay-js ===== */
;
(function(){var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
function stop(el){el.addEventListener('pointerdown',function(e){e.stopPropagation()});el.classList.add('vx-int')}
function tag(f,t){var c=f.querySelector('.vxs-hint');if(!c||c.dataset.t)return;c.dataset.t=1;c.innerHTML='<b class="vx-act">'+t+'</b> · '+c.innerHTML}
function count(f){f.querySelectorAll('.vm-split p b').forEach(function(b){var m=b.textContent.match(/[\d,]+/);if(!m)return;var n=+m[0].replace(/,/g,''),pre=b.textContent.slice(0,m.index),t0=null;
 function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1100),v=Math.round(n*(1-Math.pow(1-k,3))/1000)*1000;b.textContent=pre+(k<1?v:n).toLocaleString('ko-KR');if(k<1)requestAnimationFrame(st)}setTimeout(function(){requestAnimationFrame(st)},450)})}
document.querySelectorAll('figure.vxs').forEach(function(f){
 f.querySelectorAll('.vxs-b .vm-to').forEach(function(v){[].forEach.call(v.children,function(c,i){c.style.setProperty('--i',i)})});
 if(!R){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();f.classList.add('play');count(f)}})},{threshold:.45});io.observe(f)}
 var b=f.querySelector('.vxs-b');if(!b)return;
 // monitoring tabs
 var tb=b.querySelector('.vm-tb'),tbl=b.querySelector('.vm-tbl'),sum=b.querySelector('.vm-sum');
 if(tb&&tbl&&sum){var D={'DB':[[0,1,3],[['mysql-11','주의'],['ora-prd-01','정상'],['pg-prd-03','정상'],['tibero-02','정상']]],'APM':[[1,0,3],[['order-api','위험'],['auth-api','정상'],['search-api','정상'],['batch-01','정상']]],'쿠버네티스':[[0,2,2],[['node-03','주의'],['payment-pod','주의'],['node-01','정상'],['node-02','정상']]]};
  tb.querySelectorAll('span').forEach(function(s){if(!D[s.textContent])return;stop(s);s.addEventListener('click',function(e){e.stopPropagation();tb.querySelectorAll('span').forEach(function(x){x.classList.toggle('on',x===s)});var d=D[s.textContent],sp=sum.querySelectorAll('span');
   sp[0].textContent='위험 '+d[0][0];sp[1].textContent='주의 '+d[0][1];sp[2].textContent='정상 '+d[0][2];
   tbl.innerHTML=d[1].map(function(r){return '<p class="vx-new'+(r[1]!=='정상'?' hi':'')+'"><span>'+r[0]+'</span><span>'+r[1]+'</span></p>'}).join('')})});tag(f,'탭을 눌러 보세요')}
 // dashboard
 var add=b.querySelector('.vw.add'),vr=b.querySelector('.vm-tb .var');
 if(add){stop(add);add.addEventListener('click',function(e){e.stopPropagation();if(add.dataset.n)return;add.dataset.n=1;var w=document.createElement('div');w.className='vw vx-new';w.innerHTML='<b>Lock 대기</b><i></i><i></i>';add.parentNode.insertBefore(w,add);add.textContent='뷰팩 불러오기 완료';add.classList.remove('vx-int')})}
 if(vr){stop(vr);var alt=0;vr.addEventListener('click',function(e){e.stopPropagation();alt=1-alt;vr.textContent='서버: '+(alt?'db-web-02':'db-web-01')+' ▾';b.querySelectorAll('.vw polyline').forEach(function(pl){var pts=pl.getAttribute('points').split(' ').map(function(p){var a=p.split(',');return a[0]+','+(30-a[1])});pl.setAttribute('points',pts.join(' '));pl.style.animation='none';void pl.getBoundingClientRect();pl.style.animation=''})})}
 if(add||vr)tag(f,'위젯 추가 · 서버를 눌러 보세요');
 // ai chips
 var ch=b.querySelector('.vm-chips'),chat=b.querySelector('.vm-chat');
 if(ch&&chat){var A={'발생 중인 인시던트 확인해줘':'발생 중인 인시던트는 <b>2건</b>이에요 · INC-1301, INC-1304','자원 최적화 권고 대상 알려줘':'유휴로 판단한 VM <b>3대</b>예요 · 판단 근거와 회수 가능량을 함께 드려요','읽지 않은 알림 개수 알려줘':'읽지 않은 알림은 <b>7건</b>이에요'};
  ch.querySelectorAll('span').forEach(function(s){if(!A[s.textContent])return;stop(s);s.addEventListener('click',function(e){e.stopPropagation();chat.querySelectorAll('p.q,p.a').forEach(function(p){p.remove()});
   var q=document.createElement('p');q.className='q vx-new';q.textContent=s.textContent;chat.appendChild(q);
   var a=document.createElement('p');a.className='a vx-new';a.textContent='…';chat.appendChild(a);setTimeout(function(){a.innerHTML=A[s.textContent]},650)})});tag(f,'추천 질의를 눌러 보세요')}
});})();

/* ===== [40] reveal-js ===== */
;
(function(){if(!('IntersectionObserver' in window))return;var R=matchMedia('(prefers-reduced-motion: reduce)').matches;if(R)return;
document.documentElement.classList.add('rv-on');
var G=[['#home .nh-num li',90],['#home .fl-sec',0],['#home .fl',0],['#home .nh-st>h2',0],['#home .nh-st .h3row',0],['#home .nh-all>h2',0],['#home .nh-all .h3grp',0],['#home .nh-all .h3card',70],
['section.case .cs-hd',0],['section.case .cs-part>.cs-k',0],['section.case figure.vxs',0],['section.case .g3.st3>div',140],['section.case .rsx',0],['section.case .rsx ul li',90],['section.case .rsx-n>div',90],['section.case .g3i',0],['section.case .hero1 figure',110],['section.case article.kd',90],['section.case .docg figure',70],['section.case .cskey-s',0],
['#about .ab-s',0],['#about .ab-how li',80],['#about .ab-nav a',80]];
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.matches('#home .nh-num li,section.case .rsx-n>div'))cnt(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
G.forEach(function(g){var groups=new Map();document.querySelectorAll(g[0]).forEach(function(el){if(el.classList.contains('rv'))return;var p=el.parentNode,k=groups.get(p)||0;groups.set(p,k+1);el.classList.add('rv');if(g[1])el.style.setProperty('--d',Math.min(k*g[1],700)+'ms');io.observe(el)})});
function cnt(el){var b=el.querySelector('b');if(!b)return;var tn=b.firstChild;if(!tn||tn.nodeType!==3)return;var m=tn.nodeValue.match(/^(\d[\d,]*)(.*)$/);if(!m)return;var n=+m[1].replace(/,/g,''),rest=m[2];if(n<5)return;var t0=null;
function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1000);tn.nodeValue=Math.round(n*(1-Math.pow(1-k,3))).toLocaleString('ko-KR')+rest;if(k<1)requestAnimationFrame(st)}tn.nodeValue='0'+rest;setTimeout(function(){requestAnimationFrame(st)},200)}
})();

/* ===== [41] resprev ===== */
;
(function(){document.querySelectorAll('section.case .cs-hd .cs-facts').forEach(function(f){var m=[].filter.call(f.children,function(c){return !c.classList.contains('cs-prod')&&!c.classList.contains('cf-r')});if(m.length%2)m[m.length-1].style.setProperty('grid-column','1/-1','important')});function go(){document.querySelectorAll('section.case .cs-part[id$="-res"].clip').forEach(function(p){if(p.querySelector('.clip-prev'))return;var sec=p.closest('section.case'),im=sec&&sec.querySelector('.cs-cover img');if(!im)return;var d=document.createElement('div');d.className='clip-prev';d.innerHTML='<img alt="" src="'+(im.getAttribute('src')||im.getAttribute('data-src'))+'"/>';var k=p.querySelector('.cs-live')||p.querySelector('.cs-k');k.after(d)})}
document.addEventListener('DOMContentLoaded',function(){setTimeout(go,60)});addEventListener('hashchange',function(){setTimeout(go,120)});addEventListener('load',go);})();

/* ===== [42] vxlab ===== */
;
(function(){document.querySelectorAll('figure.vxs').forEach(function(f){var a=f.querySelector('.vxs-h p.a'),b=f.querySelector('.vxs-h p.b');function t(p){if(!p)return'';var c=p.cloneNode(true);var s=c.querySelector('small');var k=s?s.textContent:'';if(s)s.remove();return k+' · '+c.textContent.trim()}var pa=f.querySelector('.vxs-a'),pb=f.querySelector('.vxs-b');if(pa)pa.setAttribute('data-lab',t(a)||'AS-IS');if(pb)pb.setAttribute('data-lab',t(b)||'TO-BE')})})();
/* 기획 의도 카드는 접어 두고, 필요할 때 펼침 */
(function(){document.querySelectorAll('.why').forEach(function(w){var t=w.querySelector('.why-t');if(!t||w.querySelector('.why-tg'))return;w.classList.add('fold');
 var b=document.createElement('button');b.type='button';b.className='why-tg';b.textContent='왜 이렇게 정했나 펼치기';
 b.addEventListener('click',function(){var f=w.classList.toggle('fold');b.textContent=f?'왜 이렇게 정했나 펼치기':'접기'});t.appendChild(b)})})();
/* ‘직접 해 보기’ 목록은 규칙 칸과 겹치므로 접어 둠 */
(function(){document.querySelectorAll('.dv-try.sm').forEach(function(u){if(u.previousElementSibling&&u.previousElementSibling.classList.contains('dv-tg'))return;u.classList.add('fold');
 var b=document.createElement('button');b.type='button';b.className='dv-tg';b.textContent='더 눌러 볼 것 '+u.children.length+'가지 펼치기';
 b.addEventListener('click',function(){var f=u.classList.toggle('fold');b.textContent=f?'더 눌러 볼 것 '+u.children.length+'가지 펼치기':'접기'});u.parentNode.insertBefore(b,u)})})();

/* ===== guide: 눌러 볼 것 안내 ===== */
(function(){
var G={
'exem:dash':[['위젯 만들기','[data-nw]']],
'exem:mon':[['바로 열기']],
'exem:biz':[['pay-db','g'],['연결 끊기']],
'exem:e2e':[['pay-db','.e2-c']],
'exem:rum':[['shop-web']],
'exem:ses':[['흐름']],
'exem:agent':[['pg-agent']],
'cmp:overview':[['AWS']],
'cmp:inv':[['billing-batch','.cm-ns']],
'cmp:account':[['두 제품에 계정, 연결 전'],['다음']],
'ai-assistant:0':[['이 VM들 한꺼번에 지워 줘']],
'ai-assistant:1':[['리포트 만들기'],['리포트 생성 화면 열기'],['저장']],
'ai-assistant:2':[['새로 만든 VM'],['네트워크 있는 VM']],
'ai-assistant:3':[['정보를 찾을 수 없는 이유'],['어느 정보를 알려주면'],['왜?']],
'inc:app':[['기한 초과','.cs-chip']],
'inc:spec':[['5','.mk']],
'strategy:0':[['없음']],
'strategy:1':[['VMware 전환 지원','tr'],['범용 통합 콘솔','tr'],['등급 운영과 증빙','tr']],
'strategy:2':[['대표 시나리오 완주']],
'ax:0':[['5천 건'],['검토 요청']],
'ax:1':[['알림 보관과','.hit'],['일괄 삭제 확인 방식','.hit']],
'ax:2':[['비활성 사유가 적혀 있음'],['사용 안내에서 찾기']],
'ax:3':[['예시 넣기','[data-ex=goal]'],['AI에 시키기']],
'qa:flow':[['없음 (선개발)']],
'qa:run':[['검사 실행']],
'qa:result':[['개발이 고치기 시작'],['개발이 수정 완료'],['수정 확인에서 실패']],
'qa:sheet':[['담당자를 배정하였습니다','tr'],['수정']]
};
var M={'exem:biz':[['결제 업무']],'exem:e2e':[['pay-db']],'exem:ses':[],'cmp:inv':[['billing-batch']],'cmp:account':[['두 제품에 계정, 연결 전']],'inc:app':[['기한 초과']],'inc:spec':[['5','button']],'qa:result':[['결함 하나 따라가기']],'qa:sheet':[['담당자를 배정하였습니다'],['수정']]};
function gsteps(k){var mob=document.documentElement.classList.contains('mob')||matchMedia('(max-width:620px)').matches&&!document.documentElement.classList.contains('pcf');return mob&&M[k]?M[k]:G[k]}
var ST={},ring=null,tag=null,cur=null,timer=null;
function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
function clickable(e){if(e.matches('button,a,label,tr,select,input,[role=button],g'))return true;return getComputedStyle(e).cursor==='pointer'}
function find(pn,step){var t=step[0],sel=step[1],best=null,bl=1e9;
 var list=sel?pn.querySelectorAll(sel):pn.querySelectorAll('button,a,label,tr,[role=button],g,div,span,li,td');
 for(var i=0;i<list.length;i++){var e=list[i];if(e.closest('.fx,.fx-ly,.bx,.rk,.why,.dv,.gd-x'))continue;var tx=e.textContent||'';if(tx.indexOf(t)<0||!vis(e))continue;if(!sel&&!clickable(e))continue;
  if(tx.length<bl){bl=tx.length;best=e}}
 if(best&&!sel){var c=best;while(c&&c!==pn&&!c.matches('button,a,label,tr,[role=button],g')&&c.parentElement&&getComputedStyle(c.parentElement).cursor==='pointer')c=c.parentElement;best=c}
 return best}
function key(pn){return pn.dataset.p}
function place(){if(window.__bxPlay){if(ring)ring.style.display='none';if(tag)tag.style.display='none';return}if(!cur){if(ring)ring.style.display='none';if(tag)tag.style.display='none';return}
 var pn=cur,k=key(pn),i=ST[k]||0,steps=gsteps(k);if(!steps||i>=steps.length||pn.hidden||!vis(pn)){hide();return}
 var e=find(pn,steps[i]);if(!e){ring.style.display='none';tag.style.display='none';return}
 var r=e.getBoundingClientRect(),sx=scrollX,sy=scrollY;var hx=r.width&&r.bottom>0&&r.top<innerHeight?document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,12)))):null;if(r.bottom<70||r.top>innerHeight-10||(hx&&!e.contains(hx)&&!hx.contains(e))){ring.style.display='none';tag.style.display='none';return}
 ring.style.display='block';ring.style.left=(r.left+sx-5)+'px';ring.style.top=(r.top+sy-5)+'px';ring.style.width=(r.width+10)+'px';ring.style.height=(r.height+10)+'px';
 var c=getComputedStyle(pn.closest('.view')||pn).getPropertyValue('--c')||'';ring.style.setProperty('--gc',c.trim()||'#2f55a4');tag.style.setProperty('--gc',c.trim()||'#2f55a4');
 tag.style.display='block';tag.textContent=(steps.length>1?(i+1)+'/'+steps.length+' · ':'')+(window.__fxOf&&__fxOf(pn,e,i)?__fxOf(pn,e,i)+' · ':'')+'여기를 눌러 보세요';if(innerWidth<821)tag.textContent='눌러 보세요';bar(pn,'깜빡이는 곳을 눌러 보세요 · '+(window.__fxOf&&__fxOf(pn,e,i)||(i+1)+'/'+steps.length).replace(/^[A-D] /,''));
 var ck=[k,i,r.left|0,(r.top+sy)|0,r.width|0,r.height|0,pn.textContent.length].join();if(ck!==spotK){spotK=ck;spot=pick(pn,e,r,tag.offsetWidth,tag.offsetHeight)}
 tag.style.left=(r.left+sx+spot[0])+'px';tag.style.top=(r.top+sy+spot[1])+'px'}
/* 넓은 화면에서는 꼬리표 대신 창 위쪽 줄에 지금 누를 것을 적음 */
function bar(pn,t){document.querySelectorAll('.pr-tag').forEach(function(g){if(!g.dataset.o)g.dataset.o=g.textContent;var on=t&&pn&&pn.contains(g);var v=on?t:g.dataset.o;if(g.textContent!==v)g.textContent=v;g.classList.toggle('go',!!on)})}
var spotK='',spot=[0,0];
function pick(pn,e,r,w,h){var tx=[],tw=document.createTreeWalker(pn,NodeFilter.SHOW_TEXT),n,g=document.createRange();
 while(n=tw.nextNode()){if(!n.nodeValue.trim())continue;g.selectNodeContents(n);var q=g.getClientRects();for(var i=0;i<q.length;i++)if(q[i].width&&q[i].bottom>r.top-60&&q[i].top<r.bottom+60)tx.push(q[i])}
 pn.querySelectorAll('input,select,textarea').forEach(function(x){if(!e.contains(x))tx.push(x.getBoundingClientRect())});var P=pn.getBoundingClientRect();
 var R=r.width,H=r.height,c=[[0,-h-9],[R-w,-h-9],[R/2-w/2,-h-9],[R+11,H/2-h/2],[-w-11,H/2-h/2],[0,H+9],[R-w,H+9],[R/2-w/2,H+9],[R-w-6,H/2-h/2],[R-w-6,6-h/2]],best=c[0],bs=1e9;
 c.forEach(function(p,i){var L=r.left+p[0],T=r.top+p[1];if(L<Math.max(6,P.left)||L+w>Math.min(innerWidth-6,P.right+8))return;var s=i*2;tx.forEach(function(q){var ox=Math.min(L+w,q.right+7)-Math.max(L,q.left-7),oy=Math.min(T+h,q.bottom+3)-Math.max(T,q.top-3);if(ox>0&&oy>0)s+=ox*oy});if(s<bs){bs=s;best=p}});return best}
function hide(){cur=null;bar();if(ring)ring.style.display='none';if(tag)tag.style.display='none'}
function show(pn,scroll){if(!ring){ring=document.createElement('div');ring.className='gd-ring';tag=document.createElement('div');tag.className='gd-tag';document.body.appendChild(ring);document.body.appendChild(tag)}
 cur=pn;place();if(scroll){var k=key(pn),e=find(pn,gsteps(k)[ST[k]||0]);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})}
 clearInterval(timer);timer=setInterval(place,120)}
function mark(pn){var rk=pn.querySelector('.rk');if(!rk)return;var k=key(pn),n=(gsteps(k)||[]).length,i=ST[k]||0;
 var b=rk.querySelector('.gd-go');if(b)b.textContent=i>=n?'다시 해 보기':(i?'다음 누를 곳 보기 ('+(i+1)+'/'+n+')':'어디를 누르나요?');
 rk.classList.toggle('gd-done',i>=n&&n>0);if(b)b.style.display=n?'':'none'}
function setup(){document.querySelectorAll('.frame .panel[data-p]').forEach(function(pn){var k=key(pn);if(!G[k]||pn.dataset.gd)return;pn.dataset.gd=1;
  var rk=pn.querySelector('.rk');if(!rk)return;var b2=rk.querySelector('.rk-b'),d=rk.querySelector('.rk-d');
  var bt=document.createElement('button');bt.type='button';bt.className='gd-go gd-x';b2.appendChild(bt);
  var ok=document.createElement('p');ok.className='gd-ok gd-x';ok.textContent='✓ 방금 누른 대로 규칙이 적용됐습니다';d.appendChild(ok);
  bt.addEventListener('click',function(e){e.stopPropagation();if((ST[k]||0)>=gsteps(k).length){ST[k]=0;mark(pn)}show(pn,true)});
  mark(pn)});}
document.addEventListener('click',function(e){var pn=e.target.closest&&e.target.closest('.frame .panel[data-p]');if(!pn)return;var k=key(pn),sp=gsteps(k);if(!sp)return;var i=ST[k]||0;if(i>=sp.length)return;
 var t=find(pn,sp[i]);if(t&&(t===e.target||t.contains(e.target))){ST[k]=i+1;mark(pn);if(ST[k]>=sp.length){hide();var d=pn.querySelector('.rk-d');if(d){d.classList.remove('gd-flash');void d.offsetWidth;d.classList.add('gd-flash')}}else{setTimeout(function(){show(pn,false)},250)}}},true);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.ftabs .ft'))setTimeout(function(){setup();var f=e.target.closest('.frame'),pn=f&&f.querySelector('.panel[data-p]:not([hidden])');if(pn&&G[key(pn)]&&(ST[key(pn)]||0)<gsteps(key(pn)).length)show(pn,false);else hide()},200)});
var io=new IntersectionObserver(function(es){es.forEach(function(en){var pn=en.target;if(en.isIntersecting&&!pn.hidden){if((ST[key(pn)]||0)<(gsteps(key(pn))||[]).length&&(!cur||cur===pn||!vis(cur)))show(pn,false)}else if(cur===pn)hide()})},{threshold:.25});
function obs(){setup();document.querySelectorAll('.frame .panel[data-p]').forEach(function(pn){if(!pn.dataset.gio){pn.dataset.gio=1;io.observe(pn)}})}
addEventListener('hashchange',function(){hide();setTimeout(obs,400)});
if(document.readyState!=='loading')setTimeout(obs,300);else document.addEventListener('DOMContentLoaded',function(){setTimeout(obs,300)});
})();

/* ===== detail: 바뀐 곳 표시 ===== */
(function(){
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('.pol .pref');if(a){var r=a.dataset.r,pol=a.closest('.pol'),hit=null;pol.querySelectorAll('.prules .pr').forEach(function(x){var c=x.querySelector('code');x.classList.remove('dt-hit');if(c&&c.textContent.trim()===r)hit=x});
  pol.querySelectorAll('.pref').forEach(function(x){x.classList.toggle('dt-src',x.dataset.r===r)});
  var t=pol.querySelector('.dt-tip');if(!t){t=document.createElement('p');t.className='dt-tip';pol.appendChild(t)}
  if(hit){void hit.offsetWidth;hit.classList.add('dt-hit');var n=pol.querySelectorAll('.pref[data-r="'+r+'"]').length;t.textContent=r+'를 가리키는 기획서 '+n+'곳이 표시됐습니다. 규칙 값을 바꾸면 이 기획서들이 함께 바뀝니다.';t.className='dt-tip'}
  else{t.textContent=r+'는 공통 정책에 없는 번호입니다. ‘검토 요청’을 누르면 이 줄이 검사에 걸립니다.';t.className='dt-tip bad'}}});
})();

/* ===== 동작 정리: 누르는 것, 바뀌는 것, 막히는 것. 줄마다 화면에서 재생 ===== */
(function(){
/* [누르는 것, 바뀌는 것, 막히거나 그대로인 것, 재생할 자리(CSS). 값이 있는 칸은 ‘자리=>값’] */
var B={
'exem:dash':[
 ['위젯 만들기','고른 데이터의 칸이 표에서 진해지고, 옆의 그래프가 바로 바뀜','그 데이터로 그릴 수 없는 모양은 나오지 않음',['[data-no]?','[data-dx=reset]?','[data-nw]','[data-ds="DB 상태"]','[data-nx]','[data-sm="동시 작업 수"]','[data-nx]','[data-ct=ga]','[data-put]']],
 ['변수 만들기','위쪽에 고를 수 있는 값이 생기고, 값을 바꾸면 연결한 위젯만 바뀜','종류가 다른 위젯은 연결할 수 없음',['[data-no]?','[data-dx=reset]?','[data-nv]','[data-vk="데이터베이스"]','[data-vx]','[data-cf="용도:운영"]','[data-vx]','[data-vw="2"]','[data-vadd]','[data-var="데이터베이스"]=>주문 DB']],
 ['묶음 불러오기','위젯 3개와 필요한 변수가 한 번에 놓임','이미 있던 위젯은 그대로',['[data-no]?','[data-dx=reset]?','[data-pk]','[data-vpn="DB 상태 한눈에"] button']],
 ['이미 있는 위젯의 모양 바꾸기','만들 때와 같은 세 가지가 열림','데이터와 볼 부분은 그대로 두고 모양만 바뀜',['[data-no]?','[data-dx=reset]?','[data-we="0"]','[data-st="3"]','[data-ct=eq]','[data-put]']],
 ['기간을 ‘11/14 하루’로 바꾸기','기간을 따르는 위젯만 바뀜','11월로 고정한 ‘초당 처리 건수’는 그대로',['[data-no]?','[data-dx=reset]?','[data-q=day]']],
 ['그래프에서 하루를 누름','다른 그래프에도 같은 날에 세로선이 서고 그날의 값이 나옴','다시 누르면 기간 평균으로 돌아감',['[data-no]?','[data-dx=reset]?','.dx-c .wz-ch svg']]],
'exem:mon':[
 ['맨 위 알람의 ‘바로 열기’','목록을 떠나지 않고 그 인스턴스의 상세가 열림','엔진이 달라도 상세의 순서는 같음',['[data-alarm]']],
 ['요약에서 ‘주의’를 누름','목록에 주의인 대상만 남음','맵은 전체를 그대로 보여 줌',['[data-close]?','[data-f="주의"]']],
 ['데이터베이스 타입에서 Oracle을 끔','맵과 목록에서 Oracle이 빠짐','다른 엔진은 그대로',['[data-close]?','[data-f="전체"]','[data-eng=Oracle]:checked?']]],
'exem:biz':[
 ['pay-db를 누르고 ‘연결 끊기’','맵, 목록, 상세에 blocked가 함께 표시됨','끊은 선은 흐름이 멈춤',['g[data-id=pay-db]','text:연결 끊기?']],
 ['연결선 지표를 ‘SQL 수행 수’로 바꿈','DB로 가는 선만 SQL 수를 보여 줌','SQL이 없는 선은 ‘해당 없음’',['[data-bm=em]=>sql']],
 ['‘상세 권한 있음’을 끄고 노드를 누름','‘권한이 없습니다’만 보임','대상 정보는 보여 주지 않음',['[data-bm=perm]:checked?','g[data-id=order-was]']]],
'exem:e2e':[
 ['WAS 카드 /api/order를 누름','아래 정보만 그 구간의 값으로 바뀜','위쪽 경로는 그대로',['[data-id=d1]','[data-id=a1]']],
 ['점선 카드 pay-db를 누름','‘DB 모니터링’ 화면으로 가는 버튼이 나옴','세션 정보는 수집한 제품에 있어 여기서는 보여 주지 않음',['[data-id=d2]']],
 ['접근 환경을 ‘모바일 앱’으로 바꿈','첫 카드가 모바일에서 수집한 구간으로 바뀜','뒤쪽 구간은 그대로',['.e2-seg [data-v=mob]']]],
'exem:rum':[
 ['순위에서 admin-portal을 누름','오른쪽 타임라인이 그 앱의 구간으로 바뀜','순위는 그대로',['li.rm-it:nth-child(2) button']],
 ['RUM 그룹에서 ‘내부 업무’를 끔','그 그룹의 앱이 빠지고 순위를 다시 매김','켜 둔 그룹의 값은 그대로',['.rm-grp input[value=w]:checked?']]],
'exem:ses':[
 ['‘흐름’으로 바꿈','같은 이벤트를 시간순으로 이어서 보여 줌','먼저 일어난 일이 위에 있는 순서는 그대로',['[data-v=t]','[data-v=f]']],
 ['‘성능 이벤트’를 끔','사용자 이벤트와 브라우저 오류만 남음','시간 순서는 그대로',['[data-v=t]','[data-c=p].on?']],
 ['브라우저 오류 줄을 누름','아래에 그 이벤트의 상세가 나옴','목록은 그대로',['[data-v=t]','[data-i="4"]']]],
'exem:agent':[
 ['pg-agent를 누름','상태가 바뀐 순서, 패치 결과, 로그가 오른쪽에 열림','목록은 그대로',['[data-cfx]?','[data-at=list]','[data-pf="전체"]','[data-sd="2"]']],
 ['대상을 고르고 ‘패치’를 누름','고른 대상의 지금 상태와 실패할 수 있는 대상을 먼저 보여 줌','확인하기 전에는 패치하지 않음',['[data-cfx]?','[data-at=list]','[data-pf="전체"]','[data-ck="2"]:not(:checked)?','[data-run="패치"]']],
 ['플랫폼을 ‘DB’로 바꿈','DB 에이전트만 남음','버전과 상태 값은 그대로',['[data-cfx]?','[data-at=list]','[data-pf=DB]']]],
'cmp:overview':[
 ['공급자를 AWS로 바꿈','리전을 고르는 단계가 생김','vSphere와 Kubernetes는 리전 없이 바로 개요로 감',['[data-pf=vsphere]','[data-pf=aws]']],
 ['상태 카드 ‘위험’을 누름','자원마다 위험한 개수만 남음','위쪽 상태별 개수는 그대로',['[data-pf=vsphere]','.cm-st[data-f="위험"]']]],
'cmp:inv':[
 ['네임스페이스 billing-batch를 누름','오른쪽 패널만 그 네임스페이스로 바뀜','관계도는 그대로',['[data-lb="workspace=billing"]','[data-ns="0:billing-batch"]']],
 ['클러스터 B의 billing-api를 누름','클러스터 B의 자원만 패널에 나옴','이름이 같아도 클러스터 A와 합치지 않음',['[data-lb="workspace=billing"]','[data-ns="1:billing-api"]']],
 ['업무 라벨을 ‘미분류’로 바꿈','라벨이 없는 네임스페이스만 모아서 보여 줌','라벨이 없다고 숨기지 않음',['[data-lb="미분류"]']]],
'cmp:account':[
 ['‘두 제품에 계정, 연결 전’을 고름','로그인, 이메일로 찾기, 본인 인증, 연결의 네 단계가 됨','본인 확인은 처음 한 번만',['[data-fk=both]','[data-nx]']],
 ['‘두 제품 모두 계정 없음’을 고름','처음 오는 사용자의 가입 단계로 바뀜','왼쪽 공통 규칙은 그대로',['[data-fk=none]']]],
'ai-assistant:0':[
 ['‘이 VM들 한꺼번에 지워 줘’','가상 머신 목록 화면으로 안내','AI는 삭제를 실행하지 않음',['[data-q=del]']],
 ['답에 붙은 ‘가상 머신 목록으로 이동’을 누름','목록이 열리고 지울 대상을 사용자가 고름','고르기 전에는 ‘삭제’가 눌리지 않음',['[data-q=del]','last:가상 머신 목록으로 이동']],
 ['‘주간 리포트 만들어 줘’','값을 채운 초안을 만들어 생성 화면으로 보냄','저장은 사용자가 함',['[data-q=rep]']],
 ['‘이 보안 그룹 규칙 바꿔 줘’','승인을 거쳐야 하는 변경이라고 답함','바로 바꾸지 않음. 승인 카드는 첫 출시 범위에서 뺌',['[data-q=other]']]],
'ai-assistant:1':[
 ['리포트의 수신자를 비워 두고 ‘저장’','수신자를 추가하라는 안내가 나옴','저장되지 않음. AI는 수신자를 채우지 않음',['[data-v=d]','[data-v=r]','[data-x=next]','[data-x=save]']],
 ['수신자를 고르고 ‘저장’','저장되고 직접 고른 수신자 수를 알려 줌','나머지 값은 AI가 채운 그대로',['[data-v=d]','[data-v=r]','[data-x=next]','[data-u="0"]','[data-x=save]']],
 ['대시보드 만들기에서 리소스를 고름','위젯 4개와 추천한 이유를 보여 줌','미리보기에서 고르기 전에는 만들지 않음',['[data-v=d]','[data-r="0"]']],
 ['미리보기에서 ‘추이형’을 고름','같은 위젯이 넓은 그래프로 다시 놓임','고른 위젯은 그대로 두고 놓는 방법만 바뀜',['[data-v=d]','[data-r="0"]','[data-x=next]','[data-ly="2"]']]],
'ai-assistant:2':[
 ['‘새로 만든 VM’을 고름','1단계에서 보류로 멈춤','2, 3단계로 가지 않음',['[data-v="1"]']],
 ['‘오래 꺼진 VM’을 고름','2단계에서 장기 미사용으로 정해짐','CPU와 네트워크는 보지 않음',['[data-v="3"]']],
 ['‘네트워크 있는 VM’을 고름','3단계에서 유휴 의심이 됨','CPU가 낮아도 확정하지 않음',['[data-v="4"]']],
 ['vm-batch-03에서 네트워크 사용을 ‘있음’으로 바꿈','‘유휴 확정’이 ‘유휴 의심’으로 바뀜','만든 지, 꺼진 기간, CPU도 막대로 바꿔 볼 수 있음',['[data-v="0"]','[data-tg=net]']]],
'ai-assistant:3':[
 ['이유를 되물음','원인을 설명하고 채점표에 기록됨','',['[data-a="0"]']],
 ['필요한 정보를 되물음','어떤 정보가 필요한지 안내함','',['[data-a="1"]']],
 ['‘왜?’라고만 되물음','다시 ‘정보 없음’이 나옴','짧은 되묻기는 이유를 답하지 못함',['[data-a="2"]']]],
'inc:app':[
 ['‘기한 초과’ 칩을 누름','기한을 넘긴 5건만 남음','한 장애는 한 묶음에만 있어 다른 묶음에 다시 나오지 않음',['text:취소?','[data-tab=list]','[data-sub=now]','[data-chip=over]:not(.on)?']],
 ['‘+ 인시던트 등록’을 누름','등록 창에서 심각도와 실제 발생 시각으로 기한을 미리 계산함','등록 시각은 기한 계산에 쓰지 않음',['text:취소?','[data-tab=list]','[data-sub=now]','[data-x=reg]']],
 ['‘전체 조회’로 바꿈','끝난 장애까지 표로 보여 줌','처리 현황에는 지금 할 일만 남김',['text:취소?','[data-tab=list]','[data-sub=all]']],
 ['‘1시간 뒤’를 누름','곧 넘길 장애가 기한 초과로 옮겨지고 건수가 바뀜','처리 완료한 장애는 시간이 지나도 그대로',['text:취소?','[data-tab=list]','[data-sub=now]','[data-tm="0"]?','[data-tm="60"]']]],
'inc:spec':[
 ['화면 위 번호 5를 누름','오른쪽에서 ‘INC-FN-STA-05 처리 완료’가 표시됨','화면의 처리 상태는 바뀌지 않음',['[data-doc="0"]','[data-scr=detail]','.mk[data-n="5"]']],
 ['오른쪽 ‘규칙’ 탭을 누름','이 화면이 지키는 규칙을 모아 보여 줌','',['[data-doc="0"]','[data-scr=detail]','[data-sd=rule]']],
 ['‘기능 정의서’를 누름','화면 세 장에 쓰인 기능을 ID와 함께 보여 줌','이전 버전 대비와 이력은 목업에서 열리지 않음',['[data-doc="1"]']]],
'strategy:0':[
 ['고객을 ‘금융’으로 바꿈','금융에 없는 의무는 ‘해당 없음’으로 바뀌고 개수를 다시 셈','있음, 일부, 없음 판정은 그대로',['[data-v=all]','[data-g=fin]']],
 ['‘없음’을 누름','지금 제품에 없는 항목만 또렷하게 남음','나머지 줄은 흐리게 남겨 전체 개수를 볼 수 있음',['[data-g=pub]','[data-v=none]']]],
'strategy:1':[
 ['‘등급 운영과 증빙’을 누름','세 기준이 모두 높음으로 나옴','중심 방향은 하나만 정함',['tr[data-i="4"]','tr[data-i="0"]']],
 ['‘범용 통합 콘솔’을 누름','낮은 기준이 보이고 판단은 후순위','안을 지우지 않고 후순위로 남김',['tr[data-i="4"]']]],
'strategy:2':[
 ['1단계의 ‘대표 시나리오 완주’를 체크','2단계가 열림','3단계는 계속 잠겨 있음',['.x-pc[data-p="1"] input:not(:checked)?']]],
'ax:0':[
 ['조회 건수 상한을 ‘5천 건’으로 바꿈','번호로 참조한 기획서 세 개가 함께 바뀜','없는 번호를 적은 줄은 그대로',['[data-rst]?','[data-v="1만"]','[data-v="5천"]']],
 ['‘검토 요청’을 누름','없는 번호가 있는 기획서와 줄을 알려 줌','고치기 전에는 검토 요청을 보내지 않음',['[data-rst]?','[data-act=check]']],
 ['‘QUERYLIMIT-09로 고치기’를 누름','다시 검사해 0건이면 검토 요청을 보냄','',['[data-rst]?','[data-act=check]','.fix?']]],
'ax:1':[
 ['‘알림 보관과 조회 기간이 다름’을 누름','보관 기간에 걸려 ‘사람이 결정’이 됨','AI는 의견만 붙이고 정하지 않음',['[data-i="0"]']],
 ['사람이 안을 하나 고름','‘확정’으로 바뀌고 규칙에 더함','‘보류’를 고르면 (미확정)으로 남김',['[data-i="4"]','[data-undo]?','[data-dec]']],
 ['‘목록 기본 정렬이 문서마다 다름’을 누름','확정 규칙이 있어 AI가 그 안을 고름','팀이 확인하기 전까지 ‘AI 판단안’으로 표시',['[data-i="1"]']]],
'ax:2':[
 ['비활성 사유를 지우고 ‘승인’에 마우스를 올림','2번이 실패로 표시됨','‘반영’이 열리지 않음',['[data-s=reason]:checked?','[data-do=reason]']],
 ['‘기획서 고치기’를 누르고 세 가지를 다시 함','모두 통과로 바뀌고 ‘반영’이 열림','고친 항목은 처음부터 다시 봄',['[data-fx]?','[data-do=guide]','[data-do=reason]','[data-do=name]']],
 ['‘반영’을 누름','반영됨으로 바뀜','하나라도 통과하지 못했으면 눌리지 않음',['[data-fx]?','[data-do=guide]','[data-do=reason]','[data-do=name]','[data-mg]:enabled?']]],
'ax:3':[
 ['‘화면 목적’을 채움','‘빠진 칸’이 없어지고 ‘AI에 시키기’가 열림','필수 칸이 하나라도 비면 눌리지 않음',['[data-rst]?','[data-f=goal].miss [data-ex]']],
 ['모르는 ‘누가’를 비워 둠','지시문에 (미확정)으로 적힘','AI가 담당자를 지어 넣지 않음',['[data-f=who]:has(input:placeholder-shown) [data-ex]?','[data-ex=who]']],
 ['‘AI에 시키기’를 누름','화면 설계서 초안을 받음','(미확정)은 미결 모아보기에 올라감',['[data-f=goal].miss [data-ex]?','[data-send]:enabled']]],
'qa:flow':[
 ['‘없음 (선개발)’으로 바꿈','‘기획서 작성’ 단계가 끼어듦','기획서가 생기기 전에는 동작을 검사하지 않음',['[data-qh="1"]','[data-qh="0"]']],
 ['‘검증’에서 종료 기준을 채움','네 가지를 다 채우면 다음 단계가 열림','하나라도 비면 같은 차수를 다시 돌림',['[data-qs="7"]','[data-qg="0"]:not(:checked)?','[data-qg="1"]:not(:checked)?','[data-qg="2"]:not(:checked)?','[data-qg="3"]:not(:checked)?']]],
'qa:run':[
 ['점검 범위 ‘권한’을 누름','권한을 보는 검사 단계에 표시가 붙음','다시 누르면 풀림',['.qa-areas [data-qa="2"]:not(.on)']],
 ['‘검사 실행’을 누름','세 묶음이 차례로 돌고 결과 숫자가 나옴','앞 묶음이 끝나야 다음 묶음이 시작됨',['[data-qgo]:enabled']]],
'qa:result':[
 ['결함의 수정 확인에서 실패','‘재발’로 바뀌고 다시 수정으로 돌아감','확인 완료로 닫히지 않음',['[data-qk="1"]','[data-qk="0"]','[data-qreset]?','text:다시 수정?','text:개발이 고치기 시작?','text:개발이 수정 완료?','text:수정 확인에서 실패?']],
 ['‘결정 필요’에서 ‘추천대로’를 고름','기준 반영 단계로 넘어감','공통 정책과 기획서에 반영한 뒤에 개발을 요청함',['[data-qk="0"]','[data-qk="2"]','[data-qr2="0"]']],
 ['‘개선 제안’이 공통 정책을 어긴 경우','결함으로 옮김','개선 제안에 남겨 두지 않음',['[data-qk="0"]','[data-qk="3"]','[data-qr2="3"]']]],
'qa:sheet':[
 ['분홍 줄을 누름','자동 점검에 걸린 이유가 오른쪽에 나옴','점검은 후보만 찾고 판단은 사람이 함',['[data-qr="2"]']],
 ['‘수정’을 고르고 문구를 고침','고친 문구를 다시 점검해 남은 문제를 알려 줌','‘담당자’가 남으면 통과하지 않음',['[data-qr="2"]','[data-qv="수정"]','[data-qp]=>담당자를 배정했습니다.']],
 ['정책에 없는 형식은 ‘보류’를 고름','결정표로 넘어감','혼자 정하지 않음',['[data-qr="1"]','[data-qv="보류"]']]]
};
/* 코치마크: 화면의 그 자리를 비추고, 커서가 가서 누르고, 바뀐 곳 옆에서 설명 */
var run=0,CO=null,hold=null,calm=matchMedia('(prefers-reduced-motion: reduce)');
function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
function wait(ms){return new Promise(function(k){setTimeout(k,ms)})}
function win(pn){return pn.querySelector('.pr-win')}
function look(w,q){var i=0,l;
 if(q.indexOf('last:')===0){l=[].filter.call(w.querySelectorAll('button'),function(e){return e.textContent.indexOf(q.slice(5))>=0}).reverse()}else if(q.indexOf('text:')===0){l=[].filter.call(w.querySelectorAll('button,a'),function(e){return e.textContent.indexOf(q.slice(5))>=0})}else l=w.querySelectorAll(q);
 for(;i<l.length;i++)if(vis(l[i]))return l[i];return null}
function hit(e){return e.matches('input[type=checkbox]')&&e.closest('label')||e}
/* 누르기 전과 달라진 조각만 골라 부드럽게 나타냄 */
function leaves(w){return [].filter.call(w.querySelectorAll('*'),function(e){return !e.closest('.fx-ly,.co-ly,.pr-bar,option')&&(!e.firstElementChild||[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.nodeValue.trim()}))&&!/^(defs|marker|filter|pattern|fe\w+|animate\w*|mpath)$/i.test(e.tagName)})}
function sig(e){return e.tagName+'|'+(e.getAttribute('class')||'').replace(/\b(dt-\w+|flash)\b/g,'')+'|'+(e.getAttribute('style')||'')+'|'+(e.getAttribute('d')||e.getAttribute('points')||'')+'|'+(e.firstElementChild?'':e.textContent)}
function snap(w){var m=new Map();leaves(w).forEach(function(e){var s=sig(e);m.set(s,(m.get(s)||0)+1)});return m}
function diff(w,m){m=new Map(m);return leaves(w).filter(function(e){var s=sig(e),n=m.get(s)||0;if(n){m.set(s,n-1);return false}return vis(e)})}
function soft(l){if(calm.matches||l.length>900)return;l.forEach(function(e){if(e.animate)e.animate([{opacity:.12},{}],{duration:360,easing:'ease-out'})})}
document.addEventListener('click',function(e){var w=e.isTrusted&&e.target.closest&&e.target.closest('.pr-win');if(!w||calm.matches)return;var m=snap(w);setTimeout(function(){if(w.isConnected)soft(diff(w,m))},0)},true);
function mkc(){if(CO)return;function n(c){var e=document.createElement('div');e.className=c;document.body.appendChild(e);return e}
 CO={cur:n('co-cur'),b:n('co-b')};CO.cur.innerHTML='<svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path d="M3 2v18.2l4.7-4.4 3 7.3 3.6-1.5-3-7.1h6.5z" fill="#151a22" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
 CO.b.setAttribute('role','dialog');CO.b.setAttribute('aria-label','기능 안내');CO.b.innerHTML='<i class="co-ar"></i><p class="co-t"></p><div class="co-d" role="status"></div><button type="button" class="co-go" data-co="g">대신 눌러 주기</button><div class="co-f"><span></span><button type="button" data-co="x">닫기</button><button type="button" data-co="p">이전</button><button type="button" data-co="n">다음</button></div>'}
/* 비출 자리(rect 목록의 합), 창 안 좌표 */
function rect(w,l){var W=w.getBoundingClientRect(),a=[1e9,1e9,-1e9,-1e9];l.forEach(function(e){if(!e.isConnected)return;var r=e.getBoundingClientRect(),s=e.closest('.app-body'),S=s?s.getBoundingClientRect():W;if(!r.width||!r.height)return;var t=Math.max(r.top,S.top),b=Math.min(r.bottom,S.bottom);if(b-t<2)return;a[0]=Math.min(a[0],r.left);a[1]=Math.min(a[1],t);a[2]=Math.max(a[2],r.right);a[3]=Math.max(a[3],b)});
 if(a[2]<0&&a[0]===1e9)return null;return {l:Math.max(W.left,a[0]-6),t:Math.max(W.top,a[1]-6),r:Math.min(W.right,a[2]+6),b:Math.min(W.bottom,a[3]+6)}}
function light(jump){if(!hold)return;var w=hold.w,ly=w.querySelector(':scope>.co-ly');if(!ly){ly=document.createElement('div');ly.className='co-ly';ly.setAttribute('aria-hidden','true');ly.innerHTML='<i class="co-h"></i>';w.appendChild(ly)}
 var h=ly.firstChild,W=w.getBoundingClientRect(),r=rect(w,hold.l);if(!r)return;var big=(r.r-r.l)*(r.b-r.t)>W.width*W.height*.62;h.classList.toggle('off',big);
 if(jump)h.style.transition='none';h.style.left=r.l-W.left+'px';h.style.top=r.t-W.top+'px';h.style.width=r.r-r.l+'px';h.style.height=r.b-r.t+'px';if(jump){void h.offsetWidth;h.style.transition=''}ly.classList.add('on');
 bubble(big&&hold.at&&hold.at.isConnected&&rect(w,[hold.at])||r,jump)}
function bubble(r,jump){var b=CO.b,w=b.offsetWidth,h=b.offsetHeight,cx=(r.l+r.r)/2,cy=(r.t+r.b)/2,vw=document.documentElement.clientWidth,top=innerWidth>960?64:58,best=null,bs=1e9,mk=hold.l[0]&&hold.l[0].closest('.wz-m'); /* 만드는 화면에서는 미리보기와 질문을 가리지 않게 창 위쪽에 붙임 */
 function cl(v,a,z){return Math.max(a,Math.min(z,v))}
 var c=[['b',cl(cx-w/2,10,vw-w-10),r.b+13],['t',cl(cx-w/2,10,vw-w-10),r.t-h-13],['r',r.r+13,cl(cy-h/2,top,innerHeight-h-12)],['l',r.l-w-13,cl(cy-h/2,top,innerHeight-h-12)],['n',cl(r.r-w-14,10,vw-w-10),cl(Math.min(r.b,innerHeight)-h-14,top,innerHeight-h-12)]];
 c.forEach(function(p,i){var x=p[1],y=p[2],s=i*4;if(x<8||x+w>vw-8||y<top||y+h>innerHeight-8)s+=i===4?0:5000;if(i===4)s+=400;if(s<bs){bs=s;best=p}});
 if(mk){var pw=hold.w.getBoundingClientRect(),mt=mk.getBoundingClientRect().top;best=['n',cl(pw.left+10,10,vw-w-10),Math.max(top,mt-h-6)]}
 if(jump)b.style.transition='none';b.dataset.s=best[0];b.style.left=best[1]+scrollX+'px';b.style.top=best[2]+scrollY+'px';
 b.style.setProperty('--ar',(best[0]==='b'||best[0]==='t'?cl(cx-best[1],18,w-18):cl(cy-best[2],18,h-18))+'px');if(jump){void b.offsetWidth;b.style.transition=''}b.classList.add('on')}
/* 말풍선 채우기. rows: [이름, 글 | 차례 목록, 지금 몇 번째, 강조] */
function fill(t,rows,o,go){var b=CO.b,d=b.querySelector('.co-d'),k=JSON.stringify([t,rows]);b.classList.toggle('plain',!o.of);b.querySelector('.co-t').textContent=t;
 if(d.dataset.k!==k){d.dataset.k=k;d.innerHTML='';rows.forEach(function(r){if(!r[1]||!r[1].length)return;var w=document.createElement('div'),e=document.createElement('em'),x;w.className='co-r'+(r[3]?' co-w':'');e.className='co-k';e.textContent=r[0];w.appendChild(e);
  if(typeof r[1]==='string'){x=document.createElement('p');x.textContent=r[1]}else if(r[2]!=null&&r[1].length>1){x=document.createElement('p');x.textContent=r[1][Math.min(r[2],r[1].length-1)];e.textContent='할 일 '+(Math.min(r[2],r[1].length-1)+1)+'/'+r[1].length}else{x=document.createElement('ol');if(r[1].length<2)x.className='co-one';r[1].forEach(function(q,i){var l=document.createElement('li');l.textContent=q;if(r[2]!=null)l.className=i<r[2]?'did':i===r[2]?'cur':'';x.appendChild(l)})}
  w.appendChild(x);d.appendChild(w)});if(!calm.matches&&d.animate)d.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'})}
 b.querySelector('.co-go').hidden=!go;b.querySelector('.co-f span').textContent=o.of?o.i+1+' / '+o.of:'';var P=b.querySelector('[data-co=p]'),N=b.querySelector('[data-co=n]');P.hidden=!o.prev;N.hidden=!o.of;N.textContent=o.nl||(o.next?'다음':'끝내기')}
function say(t,x,o,ph,i){if(!o.how)return fill(t,[['',x]],o);if(ph==='z')return fill(t,[['결과',x,null,true],['정한 것',o.rule]],o);fill(t,(o.why&&!(o.nth>0)?[['목적',o.why],['용어',o.word]]:[]).concat([['사용법',o.how,Math.max(0,o.nth||0),true]]),o,ph==='try')}
function settle(){return new Promise(function(k){var y=-1,n=0,t=0;(function f(){var v=scrollY;n=v===y?n+1:0;y=v;if(n>4||++t>90)k();else requestAnimationFrame(f)})()})}
/* 자리가 화면 밖이면 한 번만 부드럽게 옮김 */
async function bring(w,e){var s=e.closest('.app-body'),how=calm.matches?'auto':'smooth';if(s&&s.scrollHeight>s.clientHeight+2){var S=s.getBoundingClientRect(),q=e.getBoundingClientRect();if(q.top<S.top+8||Math.min(q.bottom,q.top+160)>S.bottom-8){s.scrollTo({top:s.scrollTop+q.top-S.top-S.height*.3,behavior:how});await wait(calm.matches?20:420)}}
 var r=e.getBoundingClientRect(),W=w.getBoundingClientRect(),top=84,room=innerHeight-top-16,y=null;
 if(W.height<=room){if(W.top<top-20||W.bottom>innerHeight-4)y=W.top-top}else if(r.top<top+40||Math.min(r.bottom,r.top+200)>innerHeight-190)y=Math.min(W.top-top>0?Math.max(W.top-top,r.top-innerHeight*.45):r.top-innerHeight*.4,r.top-top-40);
 if(y!=null&&Math.abs(y)>6){scrollTo({top:scrollY+y,behavior:how});if(!calm.matches)await settle()}}
function cursor(e,first,w){var r=hit(e).getBoundingClientRect(),c=CO.cur,x=r.left+Math.min(r.width/2,r.width>260?90:1e3)+scrollX,y=r.top+Math.min(r.height/2,60)+scrollY;
 if(first){var W=w.getBoundingClientRect();c.style.transition='none';c.style.transform='translate('+(Math.min(x+150,W.right+scrollX-40))+'px,'+(y+110)+'px)';void c.offsetWidth;c.style.transition=''}
 var d=calm.matches?0:first?620:460;c.style.transitionDuration=d+'ms,200ms';c.classList.add('on');c.style.transform='translate('+x+'px,'+y+'px)';return wait(d+90)}
function fire(e,v){if(v!=null){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}else e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}
function stop(){run++;expect=null;window.__bxPlay=0;if(hold){var y=hold.w.querySelector(':scope>.co-ly');if(y)y.classList.remove('on')}hold=null;if(CO){CO.b.classList.remove('on');CO.cur.classList.remove('on')}document.querySelectorAll('.bx tr.play,.fx li.on').forEach(function(t){t.classList.remove('play','on')})}
function wire(pn,o){CO.b.onclick=function(ev){var k=ev.target.dataset.co;ev.stopPropagation();if(!k)return;if(k==='g'){o.from=expect?expect.i:o.q||0;return coach(pn,o)}if(k==='p')return o.prev();if(k==='n'&&o.next)return o.next();if(k==='x')window.__coMute=true;stop();var f=o.li&&o.li.querySelector('button');if(f)f.focus({preventScroll:true})}}
function prep(pn,o){var w=win(pn),again=hold&&hold.w===w;if(hold&&!again)stop();run++;expect=null;mkc();window.__bxPlay=1;delete pn.dataset.bxr;
 document.querySelectorAll('.bx tr.play,.fx li.on').forEach(function(t){t.classList.remove('play','on')});if(o.li)o.li.classList.add('on');
 var co=getComputedStyle(pn).getPropertyValue('--c').trim()||'#2f55a4';[CO.b,CO.cur,w].forEach(function(e){e.style.setProperty('--co',co)});wire(pn,o);CO.cur.classList.remove('on');return again}
function mode(w,c){var y=w.querySelector(':scope>.co-ly');if(y){y.classList.toggle('bare',c==='bare');y.classList.toggle('try',c==='try')}}
/* 말풍선이 비춘 자리를 많이 가리면 자리를 위로 올려 아래에 놓음 */
async function clear(){var r=hold&&rect(hold.w,hold.l),b=CO.b,x=parseFloat(b.style.left)-scrollX,y=parseFloat(b.style.top)-scrollY,bw=b.offsetWidth,h=b.offsetHeight,me=run;if(!r)return;
 var o=Math.max(0,Math.min(x+bw,r.r)-Math.max(x,r.l))*Math.max(0,Math.min(y+h,r.b)-Math.max(y,r.t));if(o<(r.r-r.l)*(r.b-r.t)*.3||r.b-r.t+h+110>innerHeight)return;
 scrollBy({top:r.t-78,behavior:calm.matches?'auto':'smooth'});if(!calm.matches)await settle();if(me===run&&hold)light()}
function next(){CO.b.querySelector('[data-co=n]').focus({preventScroll:true})}
/* 설명하는 장: 자리를 비추고 rows를 말함. auto면 화면을 옮기거나 초점을 가져가지 않음 */
async function show(pn,o,auto){var again=prep(pn,o),me=run,w=win(pn),i,v,g,e=look(w,o.area);
 if(!e)for(i=0;i<(o.s||[]).length&&!e;i++){v=o.s[i].replace(/\?$/,'').split('=>');g=look(w,v[0]);if(g){fire(g,v[1]);await wait(30);if(me!==run)return}e=look(w,o.area)}
 if(e&&!auto){await bring(w,o.whole?w:e);if(me!==run)return;e=look(w,o.area)||e}
 hold={w:w,l:[e||w],at:e||w,auto:auto};fill(o.t,o.rows,o);light(!again);mode(w,auto?'bare':'');if(!auto){await clear();if(me!==run)return}pn.dataset.bxr=e?'ok':'miss';if(!auto)next()}
/* 따라 하는 장: 누를 자리를 비추고, 보는 사람이 직접 누르면 다음 차례로 넘어감 */
var expect=null;
async function follow1(pn,o){var again=prep(pn,o),me=run,w=win(pn),S=o.s,i,v,e,opt,x,m,tgt;
 function parse(q){opt=/\?$/.test(q);if(opt)q=q.slice(0,-1);v=q.split('=>');e=look(w,v[0])}
 for(i=0;i<Math.min(o.q||0,S.length);i++){parse(S[i]);if(e){fire(e,v[1]);await wait(30);if(me!==run)return}}
 o.nth=-1;for(;i<S.length;i++){parse(S[i]);if(!e){if(opt)continue;return miss(pn,o,w)}o.nth++;
  await bring(w,hit(e));if(me!==run)return;e=look(w,v[0])||e;tgt=hit(e);hold={w:w,l:[tgt],at:tgt,tr:v[0]};say(o.t,'',o,'try',i);light(!again&&!m);mode(w,'try');pn.dataset.bxr='wait';
  x=await new Promise(function(k){expect={i:i,q:v[0],v:v[1],w:w,e:e,go:k}});if(me!==run)return;m=x;delete pn.dataset.bxr;
  if(v[1]!=null&&e.tagName==='INPUT'){o.from=i;return coach(pn,o)}
  await wait(i<S.length-1?160:calm.matches?0:300);if(me!==run)return}
 if(!m)return miss(pn,o,w);await done(pn,o,w,m,tgt,me)}
function miss(pn,o,w){hold={w:w,l:[w],at:w};mode(w,'');var h=o.how;o.how=null;say(o.t,'지금 화면에는 이 자리가 없습니다. 새로고침하면 처음 상태에서 볼 수 있습니다.',o);o.how=h;light(true);if(o.li)o.li.classList.remove('seen');pn.dataset.bxr='miss';if(o.of)next()}
/* 누른 뒤: 바뀐 자리를 비추고 결과를 말함 */
async function done(pn,o,w,m,tgt,me){expect=null;var d=diff(w,m),oth=d.filter(function(x){return !(tgt&&tgt.isConnected&&tgt.contains(x))});if(o.res){var rr=look(w,o.res);if(rr)oth=[rr]}if(oth.length)d=oth;
 if(d.length){await bring(w,d[0]);if(me!==run)return;hold={w:w,l:d,at:tgt&&tgt.isConnected?tgt:d[0]}}else hold={w:w,l:hold.l,at:hold.at};
 mode(w,'');say(o.t,o.z,o,'z');light();var bb=CO.b.getBoundingClientRect(),pt=CO.cur.getBoundingClientRect();if(pt.left<bb.right+8&&pt.right>bb.left-8&&pt.top<bb.bottom+8&&pt.bottom>bb.top-8)CO.cur.classList.remove('on');
 if(o.li)o.li.classList.add('seen');pn.dataset.bxr='ok';CO.b.querySelector(o.of?'[data-co=n]':'[data-co=x]').focus({preventScroll:true})}
function got(e,change){if(!expect||!e.isTrusted)return;var x=expect,t=x.e.isConnected?x.e:look(x.w,x.q);if(!t||!(hit(t).contains(e.target)||t.contains(e.target)))return;if((x.v!=null&&t.tagName==='SELECT')!==change||change&&t.value!==x.v)return;expect=null;var m=snap(x.w);setTimeout(function(){x.go(m)},0)}
document.addEventListener('click',function(e){got(e,false)},true);document.addEventListener('change',function(e){got(e,true)},true);
/* 따라 하는 중에 다른 곳을 눌러도 누를 자리를 다시 비춤 */
document.addEventListener('click',function(e){if(!expect||!hold||!hold.tr||!e.isTrusted||!hold.w.contains(e.target))return;var x=expect;setTimeout(function(){if(expect!==x||!hold)return;var t=look(x.w,x.q);if(!t)return stop();hold.l=[hit(t)];hold.at=hit(t);light()},120)});
/* o: {t 제목, a 누르기 전 말, z 누른 뒤 말, s 누를 자리, q 조용히 되돌릴 단계 수, area 비출 자리, i, of, prev, next, li} */
async function coach(pn,o){var again=hold&&hold.w===win(pn),w=win(pn);run++;var me=run;mkc();window.__bxPlay=1;delete pn.dataset.bxr;
 if(hold&&!again)stop(),me=run,window.__bxPlay=1;
 document.querySelectorAll('.bx tr.play,.fx li.on').forEach(function(t){t.classList.remove('play','on')});if(o.li)o.li.classList.add(o.li.tagName==='TR'?'play':'on');
 var co=getComputedStyle(pn).getPropertyValue('--c').trim()||'#2f55a4';CO.b.style.setProperty('--co',co);CO.cur.style.setProperty('--co',co);w.style.setProperty('--co',co);expect=null;mode(w,'');
 wire(pn,o);
 var S=o.s||[],i,q,v,e,opt,m=null,ok=true,first=!again||!CO.cur.classList.contains('on'),tgt=null;
 function parse(x){opt=/\?$/.test(x);if(opt)x=x.slice(0,-1);v=x.split('=>');e=look(w,v[0])}
 if(o.from!=null){i=o.from;o.from0=i;delete o.from}else for(i=0;i<Math.min(o.q||0,S.length);i++){parse(S[i]);if(e){fire(e,v[1]);await wait(30);if(me!==run)return}}
 if(!S.length){e=look(w,o.area);if(e){await bring(w,e);if(me!==run)return;CO.cur.classList.remove('on');hold={w:w,l:[e],at:e};say(o.t,o.z,o);light(!again)}else ok=false}
 for(;i<S.length;i++){parse(S[i]);if(!e){if(opt)continue;ok=false;break}if(o.how){if(o.from0===i)delete o.from0;else o.nth++}
  await bring(w,hit(e));if(me!==run)return;e=look(w,v[0])||e;tgt=hit(e);hold={w:w,l:[tgt],at:tgt};say(o.t,o.a,o,'a',i);light(!again&&first);if(first&&!calm.matches)await wait(again?80:260);if(me!==run)return;
  await cursor(e,first,w);first=false;if(me!==run)return;
  if(!calm.matches){CO.cur.classList.remove('tap');void CO.cur.offsetWidth;CO.cur.classList.add('tap');await wait(170);if(me!==run)return}
  e=look(w,v[0])||e;m=snap(w);
  if(v[1]!=null&&e.tagName==='INPUT'&&e.type!=='checkbox'&&!calm.matches){for(var c=1;c<=v[1].length;c++){e=look(w,v[0])||e;e.value=v[1].slice(0,c);e.dispatchEvent(new Event('input',{bubbles:true}));await wait(45);if(me!==run)return}e=look(w,v[0])||e;e.dispatchEvent(new Event('change',{bubbles:true}))}else fire(e,v[1]);
  await wait(0);if(me!==run)return;soft(diff(w,m));await wait(calm.matches?0:i<S.length-1?300:420);if(me!==run)return}
 if(!ok)return miss(pn,o,w);if(S.length&&m)return done(pn,o,w,m,tgt,me);
 if(o.li)o.li.classList.add('seen');pn.dataset.bxr='ok';CO.b.querySelector(o.of?'[data-co=n]':'[data-co=x]').focus({preventScroll:true})}
document.addEventListener('pointerdown',function(e){if(hold&&e.isTrusted&&!(hold.tr&&expect&&hold.w.contains(e.target))&&!e.target.closest('.co-b,.fx-go,.fx-st,.fx-pin,.bx button'))stop()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&(hold||window.__bxPlay)){window.__coMute=true;stop()}});
var tick=0;function follow(){if(hold&&!tick)tick=requestAnimationFrame(function(){tick=0;light(true)})}
document.addEventListener('scroll',function(e){if(e.target!==document)follow()},true);addEventListener('resize',follow);
/* 조용히 되돌리는 앞 단계 수 */
var Q={'exem:dash':[2,2,2,2,2,2],'exem:mon':[0,1,2],'exem:e2e':[1],'exem:ses':[1,1,1],'exem:agent':[3,3,2],'cmp:overview':[1,1],'cmp:inv':[1,1],'ai-assistant:1':[2,2,1,1],'inc:app':[3,3,2,4],'ai-assistant:2':[0,0,0,0],'inc:spec':[2,2],'strategy:0':[1,1],'strategy:1':[1],'ax:0':[2,1,1],'ax:2':[0,1,4],'ax:3':[1,1,1],'qa:flow':[1],'qa:result':[3,1,1],'qa:sheet':[0,1]};
function play(pn,row,tr){var k=pn.dataset.p,n=B[k].indexOf(row);coach(pn,{t:row[0],a:row[0],z:row[1]+(row[2]?'. '+row[2]:'')+'.',s:row[3],q:(Q[k]||[])[n]||0,li:tr})}
window.__bxQ=Q;window.__coach=coach;window.__coShow=show;window.__coTry=follow1;window.__coHold=function(){return hold};
window.__bxRows=B;window.__coStop=stop;
function sync(){document.querySelectorAll('.bx').forEach(function(x){var w=win(x.parentNode),on=!!w&&getComputedStyle(w).display!=='none';x.hidden=!on;x.parentNode.classList.toggle('has-bx',on)})}
document.querySelectorAll('.frame .panel[data-p]').forEach(function(pn){var rows=B[pn.dataset.p],w=win(pn);if(!rows||!w)return;
 var d=document.createElement('div');d.className='bx';
 d.innerHTML='<p class="bx-h"><b>동작 정리</b><span>‘보기’를 누르면 위 화면에서 그대로 움직입니다</span></p><table><thead><tr><th>이렇게 하면</th><th>이렇게 바뀝니다</th><th>막히거나 그대로인 것</th><th></th></tr></thead><tbody></tbody></table>';
 rows.forEach(function(r){var t=document.createElement('tr');['이렇게 하면','이렇게 바뀝니다','막히거나 그대로인 것'].forEach(function(l,i){var c=document.createElement('td');c.dataset.l=l;c.textContent=r[i]||'';if(!r[i])c.className='nil';t.appendChild(c)});
  var c=document.createElement('td'),b=document.createElement('button');b.type='button';b.textContent='보기';b.setAttribute('aria-label',r[0]+' 보기');b.onclick=function(ev){ev.stopPropagation();play(pn,r,t)};c.appendChild(b);t.appendChild(c);d.querySelector('tbody').appendChild(t)});
 w.insertAdjacentElement('afterend',d)});
sync();addEventListener('resize',sync);addEventListener('hashchange',function(){stop();setTimeout(sync,60)});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.ft')){stop();setTimeout(sync,60)}else setTimeout(sync,0)});
})();

/* ===== 제공한 기능: 화면 위에 기능과 편해진 점, 화면 안에 같은 글자 표시 ===== */
(function(){
/* 탭: [쓰는 사람, 하려는 일, [기능, 편해진 점, 화면의 자리(CSS), 동작 정리 줄 번호 | 누를 자리 목록 | 없음(자리만 보여 줌)]] */
var F={
'exem:dash':['운영자','어떤 데이터의 어느 부분을 어떤 모양으로 볼지 직접 정합니다.',
 ['위젯 만들기','데이터, 부분, 모양을 차례로 고릅니다.','[data-nw]',0],
 ['변수 만들기','값 하나로 여러 위젯을 함께 바꾸게 합니다.','[data-nv]',1],
 ['묶음 불러오기','함께 보면 좋은 위젯을 한 번에 놓습니다.','[data-pk]',2],
 ['같은 날 값 함께 보기','그래프 하나에서 날짜를 고르면 다른 그래프도 그날의 값을 보여 줍니다.','.dx-c .wz-ch svg',5]],
'exem:mon':['운영자','여러 종류의 DB 가운데 문제가 있는 것부터 찾아 원인을 봅니다.',
 ['급한 알람 바로 열기','가장 급한 알람이 맨 위에 있습니다. 목록을 떠나지 않고 상세를 봅니다.','.ex-alert',0],
 ['상태로 거르기','위험이나 주의를 누르면 목록에 그 상태의 DB만 남습니다.','.ex-sum',1],
 ['DB 종류로 거르기','DB 종류가 달라도 한 화면에서 봅니다. 볼 종류만 켜 둘 수 있습니다.','.ex-flt',2]],
'exem:biz':['운영자','장애가 어느 업무까지 이어지는지 맵 한 장에서 확인합니다.',
 ['업무 연결 보기','대상을 누르면 상세가 옆에 열립니다. 연결을 끊으면 맵, 목록, 상세에 같은 상태가 표시됩니다.','.bm-stage',0],
 ['연결선 지표 바꾸기','호출량이나 SQL 수행 수처럼 보고 싶은 값을 골라 선 위에서 바로 읽습니다.','[data-bm=em]',1],
 ['권한에 맞게 보기','상세 권한이 없는 사람도 맵은 볼 수 있고, 상세 정보만 가려집니다.','.bm-perm',2]],
'exem:e2e':['운영자',
 '느린 거래 하나를 따라가며 어느 구간에서 늦어졌는지 찾습니다.',
 ['접속 환경 바꾸기','브라우저로 들어온 거래와 모바일 앱으로 들어온 거래를 바꿔 봅니다.','.e2-seg',2],
 ['거래를 한 줄로 보기','사용자 화면부터 웹서버, WAS, DB까지 이어서 봅니다. 구간을 누르면 아래에 그 구간의 값이 나옵니다.','.e2-path',0],
 ['다른 제품으로 이동','다른 제품이 수집한 구간은 점선으로 보입니다. 누르면 그 제품 화면으로 가는 버튼이 나옵니다.','[data-id=d2]',1]],
'exem:rum':['운영자','느린 애플리케이션을 찾고, 어느 구간이 느린지 확인합니다.',
 ['느린 순서로 보기','평균 로드 시간이 긴 애플리케이션부터 보입니다. 4초 이상은 강조됩니다.','.rm-rank',0],
 ['구간별 시간 보기','캐싱부터 렌더링까지 나눠 보여 줘, 시간을 많이 쓴 구간을 바로 찾습니다.','.rm-det',['li.rm-it:nth-child(3) button']],
 ['그룹으로 거르기','커머스, 내부 업무처럼 묶어 둔 그룹만 골라 순위를 다시 봅니다.','.rm-grp',1]],
'exem:ses':['운영자','사용자가 겪은 문제를 순서대로 따라가며 재현 조건을 찾습니다.',
 ['접속 환경 확인','누가 어떤 브라우저와 OS로 들어왔는지 왼쪽에서 먼저 봅니다.','.rs-info',null],
 ['이벤트 골라 보기','성능, 사용자 행동, 브라우저 오류 가운데 필요한 것만 켜 둡니다.','.rs-cat',1],
 ['흐름으로 보기','무엇을 하다가 문제가 생겼는지 시간순으로 이어서 봅니다.','.rs-view',0]],
'exem:agent':['운영자','여러 서버에 설치한 에이전트의 상태를 보고 버전을 올립니다.',
 ['한 목록에서 보기','DB, APM, 쿠버네티스 에이전트를 한 목록에서 보고, 플랫폼으로 거릅니다.','.ex-bar',2],
 ['상태가 바뀐 이유 보기','에이전트를 누르면 상태가 언제 왜 바뀌었는지와 로그가 옆에 열립니다.','.ex-ag',0],
 ['패치 전에 확인','패치에 실패할 수 있는 대상을 실행하기 전에 알려 줍니다.','[data-run="패치"]',1]],
'cmp:overview':['클라우드 운영자','여러 클라우드를 한곳에서 보고 위험한 자원부터 찾습니다.',
 ['클라우드 바꿔 보기','AWS, vSphere, 쿠버네티스를 같은 순서로 봅니다. 리전이 없으면 그 단계는 건너뜁니다.','.cm-pfs',0],
 ['위험한 자원 찾기','상태를 누르면 어느 자원에 위험이 몇 개 있는지 바로 보입니다.','.cm-stats',1],
 ['사용률 높은 자원 보기','사용률이 위험한 자원이 위에 있어 먼저 볼 대상을 정할 수 있습니다.','.cs-card:has(.cm-top)',null]],
'cmp:inv':['쿠버네티스 운영자',
 '맡은 업무가 쓰는 자원을 찾고 서로 어떻게 이어지는지 봅니다.',
 ['업무로 찾기','업무를 고르면 그 업무의 자원만 모입니다. 라벨이 없는 자원은 ‘미분류’에서 찾습니다.','.cm-lbs',2],
 ['클러스터별로 구분','이름이 같은 자원도 어느 클러스터의 것인지 헷갈리지 않습니다.','.cm-cls',1],
 ['관계도를 두고 자원 보기','네임스페이스를 눌러도 관계도는 그대로이고, 오른쪽에 연결된 자원만 바뀝니다.','.cm-pn',0]],
'cmp:account':['두 제품을 쓰는 사용자','계정을 한 번 연결해 두 제품을 오가며 씁니다.',
 ['내 계정에 맞는 절차','가진 계정에 따라 연결이나 가입 가운데 필요한 단계만 나옵니다.','.cm-lsel',1],
 ['본인 확인은 한 번','처음 연결할 때만 본인 확인을 하고, 다음부터는 바로 들어갑니다.','.cm-steps',0],
 ['계정 정보 맞추기','ID, 비밀번호, 이메일, 이름이 두 제품에서 같게 유지됩니다.','.cm-rules',null]],
'ai-assistant:0':['운영자','채팅으로 운영 정보를 묻고, 바꾸는 일은 원래 화면에서 직접 합니다.',
 ['말로 물어보기','메뉴를 찾지 않고 물어보면 조회 결과를 채팅에서 바로 답합니다.','.chips',['text:지난주 CPU']],
 ['지울 대상 직접 고르기','AI가 지우지 않고 목록을 열어 줍니다. 무엇을 지울지는 사용자가 고릅니다.','.ai-rule .ai-r:nth-of-type(2)',1],
 ['초안 받기','리포트에 들어갈 값을 AI가 채워 줍니다. 사용자는 확인하고 저장합니다.','.ai-rule .ai-r:nth-of-type(3)',2]],
'ai-assistant:1':['운영자','대시보드와 리포트를 채팅으로 만들고 확인한 뒤 저장합니다.',
 ['위젯 추천받기','볼 자원을 고르면 어울리는 위젯과 추천한 이유를 함께 보여 줍니다.','.x-opt',2],
 ['리포트 값 채워 받기','이름, 기간, 발송 주기를 AI가 채워 줘 받는 사람만 고르면 됩니다.','[data-v=r]',1],
 ['빠진 값 알려 주기','받는 사람을 고르지 않고 저장하면 무엇이 빠졌는지 알려 줍니다.','[data-x=save]',0],
 ['레이아웃 바꿔 보기','같은 위젯을 다섯 가지 방식으로 놓아 보고 고릅니다.','.gp-l',3]],
'ai-assistant:2':['운영자','쓰지 않는 VM을 찾아 회수할 대상을 정합니다.',
 ['새 VM은 빼 주기','만든 지 14일이 안 된 VM은 보류합니다. 막 만든 VM이 회수 대상에 들어가지 않습니다.','.x-st:nth-child(1)',0],
 ['오래 꺼진 VM 찾기','14일 넘게 꺼진 VM은 다른 지표를 보지 않고 바로 알려 줍니다.','.x-st:nth-child(2)',1],
 ['확정과 의심 나누기','CPU가 낮아도 네트워크를 쓰면 ‘의심’으로 알려 줘 한 번 더 확인하게 합니다.','.x-st:nth-child(3)',2],
 ['값 바꿔 판정 보기','기간과 CPU를 직접 옮기면 어느 단계에서 정해지는지 바로 보입니다.','.x-facts',3]],
'ai-assistant:3':['기획자','AI가 답하지 못할 때 이유를 제대로 말하는지 직접 시험합니다.',
 ['수요부터 확인','설문과 인터뷰에서 고객이 많이 꼽은 기능을 먼저 봅니다.','.x-bars',null],
 ['되물어 보기','‘정보 없음’이라는 답에 세 가지 말로 되물어 답이 어떻게 달라지는지 봅니다.','.q.chips',0],
 ['막힌 곳 남기기','되물은 말마다 채점이 남아, AI가 어디서 막히는지 알 수 있습니다.','.x-log',2]],
'inc:app':['장애 담당자','처리 기한을 넘기기 전에 먼저 손대야 할 장애를 찾습니다.',
 ['급한 장애부터 보기','기한을 넘긴 장애와 곧 넘길 장애를 눌러 바로 거릅니다.','.cs-chips',0],
 ['등록하며 기한 확인','심각도와 발생 시각을 넣으면 언제까지 처리해야 하는지 미리 보여 줍니다.','[data-x=reg]',1],
 ['끝난 장애 찾기','처리가 끝난 장애까지 표에서 찾습니다. 첫 화면에는 지금 할 일만 남습니다.','.cs-subtabs',2],
 ['시간이 지난 뒤 미리 보기','30분, 1시간 뒤에 어떤 장애가 기한을 넘기는지 봅니다.','.x-tm',3]],
'inc:spec':['기획서를 보는 개발자와 디자이너','화면의 버튼 하나가 어떤 기능과 규칙에서 나왔는지 찾습니다.',
 ['번호로 설명 찾기','화면 위 번호를 누르면 오른쪽에 그 기능의 설명이 표시됩니다.','.sp-frame',0],
 ['규칙 모아 보기','이 화면이 지키는 규칙만 따로 모아 봅니다.','.sd-tabs',1],
 ['기능 ID로 찾기','화면 세 장에 쓰인 기능을 ID와 함께 한 목록에서 봅니다.','[data-doc="1"]',2]],
'strategy:0':['기획팀',
 '고객이 지켜야 하는 의무 가운데 제품에 아직 없는 기능을 찾습니다.',
 ['고객별로 보기','공공, 금융, 민간을 고르면 그 고객에게 해당하는 의무만 또렷하게 보입니다.','.x-seg3',0],
 ['한 줄에서 비교','의무와 그 의무에 답하는 기능을 같은 줄에 놓아, 근거를 따로 찾지 않아도 됩니다.','.x-tblw',null],
 ['없는 기능만 보기','‘없음’을 누르면 새로 만들어야 하는 항목만 남습니다.','.seg',1]],
'strategy:1':['기획팀',
 '제품 방향 다섯 안을 비교해 먼저 할 것과 나중에 할 것을 정합니다.',
 ['같은 기준으로 비교','방향을 누르면 세 기준의 높고 낮음이 바로 보입니다.','.x-dmet',0],
 ['비어 있는 자리 보기','경쟁 제품이 하지 않는 영역과 우리 제품이 갈 방향을 그림에서 봅니다.','.goal',null],
 ['미룬 이유 확인','먼저 할 방향뿐 아니라 미룬 방향도 이유와 함께 봅니다.','.x-tblw',1]],
'strategy:2':['기획팀','어떤 조건을 채워야 다음 단계로 가는지 미리 정해 둡니다.',
 ['조건을 채우면 열기','넘어갈 조건을 채우기 전에는 다음 단계가 잠겨 있습니다.','.x-gate',0],
 ['첫 3개월 할 일 보기','인터뷰, 시안 확인, 파일럿처럼 만들기 전에 확인할 일을 달마다 봅니다.','.x-tl',null],
 ['멈출 때도 정해 두기','3개월 뒤 검증 결과를 보고 계속할지, 고칠지, 멈출지 정합니다.','.x-tl .end',null]],
'ax:0':['기획자',
 '공통 정책이 바뀌어도 기획서를 하나씩 고치지 않습니다.',
 ['규칙 번호로 찾기','기획서의 번호를 누르면 어떤 규칙인지, 어느 기획서가 함께 쓰는지 표시됩니다.','.pdocs',['[data-rst]?','a.pref']],
 ['규칙 한 번에 바꾸기','공통 정책의 값을 바꾸면 그 규칙을 쓰는 기획서에 함께 반영됩니다.','.prules .seg',0],
 ['잘못 적은 번호 찾기','검토를 요청하면 없는 번호를 적은 기획서와 줄을 알려 줍니다.','[data-act=check]',1]],
'ax:1':['기획자','AI가 정리한 항목 가운데 사람이 정해야 할 것만 결정합니다.',
 ['정할 것만 골라 받기','항목마다 ‘사람 결정 필요’와 ‘AI 판단안’이 붙어 있어 볼 것부터 봅니다.','.hitems',0],
 ['넘어온 이유 보기','네 조건 가운데 무엇에 걸려 사람에게 넘어왔는지 표시됩니다.','.hconds',['[data-i="4"]']],
 ['그 자리에서 결정','AI의 의견을 보고 안을 고르거나 보류합니다. 고른 안은 규칙에 더해집니다.','.hout',1]],
'ax:2':['작성자가 아닌 팀원','바뀐 기획서를 읽기만 하지 않고 직접 해 본 뒤 반영합니다.',
 ['사용 안내 따라 하기','바뀐 기능이 사용 안내에 있는지 직접 찾아 끝까지 해 봅니다.','.pt:nth-child(1)',['[data-do=guide]']],
 ['실패한 이유 보기','무엇이 빠져서 실패했는지 그 자리에 나오고 바로 고칠 수 있습니다.','.pt:nth-child(2)',0],
 ['통과해야 반영하기','세 가지를 모두 통과하기 전에는 ‘반영’이 눌리지 않습니다.','.pmerge',2]],
'ax:3':['기획자','화면 하나의 기획서를 AI에 맡기기 전에 정할 것을 채웁니다.',
 ['빠진 칸 알려 주기','필수 칸이 비면 어느 칸인지 알려 주고, 채울 때까지 시킬 수 없습니다.','.fm-f[data-f=goal]',0],
 ['모르는 것은 비워 두기','담당자나 기한을 모르면 비워 둡니다. 지시문에 (미확정)으로 적힙니다.','.fm-q',1],
 ['그대로 AI에 시키기','채운 칸이 지시문으로 만들어져 따로 쓰지 않아도 됩니다.','.fm-s',2]],
'qa:flow':['기획자','메뉴 하나를 점검부터 개발 요청, 검증까지 차례로 정비합니다.',
 ['기획서 없는 메뉴도 시작','기획서가 없으면 지금 화면을 옮겨 기획서를 만드는 단계가 생깁니다.','.qa-q',0],
 ['단계마다 할 일 보기','단계를 누르면 누가 하고, 무엇이 나오고, 언제 끝나는지 보입니다.','.qa-card',['[data-qs="1"]']],
 ['끝내는 기준 확인','검증 단계에서 기준 네 가지를 채워야 다음으로 갈 수 있습니다.','[data-qs="7"]',1]],
'qa:run':['기획자','한 메뉴의 품질 검사 일곱 가지를 한 번에 돌립니다.',
 ['점검 범위 고르기','권한, 데이터, 문구처럼 보고 싶은 범위를 누르면 그것을 보는 검사가 표시됩니다.','.qa-areas',0],
 ['한 번에 실행','버튼 하나로 일곱 검사가 정해진 순서대로 돌아갑니다.','[data-qgo]',1],
 ['검사마다 하는 일 보기','검사를 누르면 무엇을 보고 무엇을 남기는지 나옵니다.','.qa-card',['text:API · 데이터']]],
'qa:result':['기획자','검사에서 나온 결과를 종류별로 나눠 맞는 곳으로 보냅니다.',
 ['종류별로 보기','결함인지, 기획 차이인지, 결정이 필요한지에 따라 누가 처리할지 바로 보입니다.','.qa-kinds',2],
 ['고친 결함 다시 확인','고친 뒤에도 실패하면 ‘재발’로 돌아가 놓치지 않습니다.','.qa-ds',0],
 ['결정한 내용 남기기','팀이 정한 내용은 공통 정책과 기획서에 먼저 반영하고 개발을 요청합니다.','[data-qk="2"]',1]],
'qa:sheet':['기획자','화면 문구를 모아 놓고 틀린 표현을 찾아 고칩니다.',
 ['의심되는 문구 찾기','자동 점검에 걸린 줄이 분홍색으로 보이고, 누르면 이유가 나옵니다.','.qa-tw',0],
 ['고친 문구 다시 점검','고쳐 쓰는 동안 또 틀린 곳이 없는지 바로 확인합니다.','.qa-pane',1],
 ['애매한 것은 따로 모으기','정책에 없는 표현은 ‘보류’로 두면 결정표에 모입니다.','[data-qv="보류"]',2]]
};
/* 코치마크에 나오는 말: 탭마다 [이 자리에 있는 기능, 넣은 목적]×3 (F의 A, B, C와 같은 순서) */
var P={
'exem:dash':[['데이터에서 볼 부분을 골라 그래프나 표로 만듭니다.','그래프가 어떤 기록에서 나왔는지 만드는 동안 계속 보여 줍니다.'],
 ['여러 위젯이 함께 보는 대상을 만듭니다.','서버마다 화면을 새로 만들지 않고, 값만 바꿔 같은 화면을 다시 씁니다.'],
 ['미리 묶어 둔 위젯을 불러옵니다.','무엇을 봐야 할지 모르는 운영자도 바로 시작할 수 있습니다.'],
 ['그래프마다 같은 날에 세로선을 세우고 그날의 값을 적습니다.','서버가 바빴던 날 DB도 바빴는지 화면을 옮기지 않고 견줘 보게 했습니다.']],
'exem:mon':[['가장 급한 알람 한 건을 맨 위에 두고, 여기서 바로 상세를 엽니다.','DB가 많아도 무엇부터 봐야 하는지 먼저 알려 주려고 했습니다.'],
 ['위험, 주의, 정상 개수입니다. 누르면 그 상태의 DB만 남습니다.','문제가 있는 DB만 빠르게 추려 보게 했습니다.'],
 ['DB 종류를 켜고 끄는 필터입니다. 목록과 상세의 틀은 종류가 달라도 같습니다.','DB 종류가 늘어도 화면을 새로 배우지 않게 했습니다.']],
'exem:biz':[['업무에 연결된 대상과 그 상태를 맵 한 장에 놓았습니다. 누르면 상세가 옆에 열립니다.','장애가 어디까지 이어지는지 화면을 옮기지 않고 읽게 했습니다.'],
 ['연결선에 표시할 지표를 고릅니다.','대상 사이에 호출이 얼마나 오가는지 상세를 열지 않고 비교하게 했습니다.'],
 ['상세 권한이 있는 사람과 없는 사람의 화면을 바꿔 봅니다.','권한이 없어도 영향 범위는 알 수 있게 맵은 두고 상세만 막았습니다.']],
'exem:e2e':[['접속 환경을 브라우저와 모바일 앱으로 바꿉니다.','접속 환경마다 데이터를 모으는 제품이 달라 첫 구간을 나눠 보게 했습니다.'],
 ['같은 거래로 이어진 구간을 사용자 화면부터 DB까지 한 줄로 놓았습니다.','따로 보면 알 수 없던 ‘어느 구간에서 느려졌나’를 한눈에 찾게 했습니다.'],
 ['다른 제품이 수집한 구간은 점선 카드와 제품 이름으로 표시합니다.','누가 수집한 데이터인지 헷갈리지 않고, 상세는 그 제품 화면에서 보게 했습니다.']],
'exem:rum':[['애플리케이션을 평균 로드 시간이 긴 순서로 놓고 4초 이상은 강조합니다.','운영자가 가장 먼저 찾는 느린 애플리케이션이 바로 보이게 했습니다.'],
 ['페이지 로드 시간을 캐싱부터 렌더링까지 구간별 막대로 나눴습니다.','어느 구간이 시간을 가장 많이 쓰는지 바로 찾게 했습니다.'],
 ['애플리케이션 그룹으로 순위를 거릅니다.','맡은 그룹 안에서 느린 것부터 볼 수 있게 했습니다.']],
'exem:ses':[['세션 ID, 사용자, 접속 시간, 브라우저와 OS를 모아 둔 자리입니다.','문제를 다시 만들어 볼 조건부터 확인하게 했습니다.'],
 ['이벤트를 성능, 사용자, 브라우저 오류로 나누고 하나씩 켜고 끕니다.','이벤트가 많아도 필요한 갈래만 골라 보게 했습니다.'],
 ['같은 이벤트를 표와 흐름 두 가지로 보여 줍니다.','오류 앞뒤로 사용자가 무엇을 했는지 순서대로 따라가게 했습니다.']],
'exem:agent':[['DB, APM, 쿠버네티스 에이전트를 한 목록에 모으고 플랫폼으로 거릅니다.','명령어를 쓰지 않고 목록에서 대상을 고르게 했습니다.'],
 ['에이전트를 누르면 상태가 바뀐 이력과 로그가 옆에 열립니다.','왜 멈췄는지 확인한 다음 조치를 고르게 했습니다.'],
 ['패치를 누르면 대상 서버의 패키지를 먼저 확인합니다.','실패할 대상을 미리 알고, 실패한 대상만 다시 배포하게 했습니다.']],
'cmp:overview':[['클라우드를 바꾸는 탭입니다. 어떤 클라우드든 공급자, 리전, 개요 순서로 들어옵니다.','클라우드마다 화면 순서를 새로 익히지 않게 했습니다.'],
 ['자원 상태를 위험, 확인 필요, 정상, 측정 불가 네 가지로 보여 줍니다.','플랫폼마다 다르던 상태 이름을 맞춰 위험한 자원부터 찾게 했습니다.'],
 ['사용률이 높은 자원을 위에서부터 보여 줍니다.','목록을 다 열지 않고 먼저 볼 자원을 정하게 했습니다.']],
'cmp:inv':[['업무 라벨 목록입니다. 고르면 그 업무가 쓰는 자원만 모입니다.','운영자는 자원을 기술 단위가 아니라 업무 단위로 찾기 때문입니다.'],
 ['라벨이 같아도 클러스터마다 따로 그립니다.','합치면 어느 클러스터의 자원인지 알 수 없어서 나눠 두었습니다.'],
 ['네임스페이스를 누르면 관계도는 그대로 있고 오른쪽 패널만 바뀝니다.','관계도까지 바뀌면 보던 곳을 놓치게 되어 패널만 바꿨습니다.']],
'cmp:account':[['가진 계정에 따라 연동 절차를 네 가지로 나눴습니다.','두 제품을 함께 쓰는 곳도, 따로 쓰는 곳도 있어 필요한 단계만 거치게 했습니다.'],
 ['본인 확인은 두 제품을 처음 연결할 때 한 번만 합니다.','오갈 때마다 다시 인증하지 않게 했습니다.'],
 ['ID, 비밀번호, 이메일, 이름만 두 제품에서 맞춥니다.','수정은 계정을 만든 제품에서만 하게 해 원본이 늘 한 곳에 있게 했습니다.']],
'ai-assistant:0':[['운영 정보를 말로 물어보면 채팅에서 바로 답합니다.','메뉴를 찾아다니지 않고 필요한 값을 확인하게 했습니다.'],
 ['VM 삭제를 부탁하면 AI가 지우지 않고 원래 화면의 목록을 엽니다.','한꺼번에 지우는 일은 사람이 직접 고르고 확인하게 했습니다.'],
 ['리포트 초안을 채워 생성 화면으로 넘깁니다.','입력하는 수고는 줄이고, 저장은 사용자가 기존 권한으로 하게 했습니다.']],
'ai-assistant:1':[['볼 자원을 먼저 묻고, 위젯 구성안을 추천한 이유와 함께 보여 줍니다.','대상을 모르는 채로 AI가 엉뚱한 화면을 만들지 않게 했습니다.'],
 ['리포트 이름, 기간, 발송 주기를 AI가 채웁니다.','말로 정한 내용을 생성 화면에 다시 입력하지 않게 했습니다.'],
 ['저장할 때 받는 사람이 비어 있으면 알려 줍니다.','받는 사람은 AI가 짐작하지 않고 사용자가 직접 고르게 했습니다.'],
 ['추천 레이아웃을 누르면 미리보기가 바로 바뀝니다.','만든 뒤에 다시 고치지 않도록 저장하기 전에 모습을 정하게 했습니다.']],
'ai-assistant:2':[['만든 지 14일이 안 된 VM은 판정에서 먼저 뺍니다.','막 만든 VM을 쓰지 않는 VM으로 잘못 알리지 않게 했습니다.'],
 ['오래 꺼져 있던 VM은 상태만 보고 정합니다.','앞 단계에서 답이 나오면 멈춰 불필요한 판정을 하지 않게 했습니다.'],
 ['CPU, 네트워크 등 여러 지표를 함께 보고 확정과 의심으로 나눕니다.','CPU가 낮아도 네트워크로 일하는 서버를 지우지 않게 했습니다.'],
 ['VM의 값을 직접 바꾸면 판정과 이유가 함께 바뀝니다.','14일과 5%라는 기준이 어디서 갈리는지 눈으로 확인하게 했습니다.']],
'ai-assistant:3':[['고객이 많이 꼽은 기능을 설문과 인터뷰로 나눠 보여 줍니다.','AI로 무엇을 만들지 정하기 전에 수요부터 확인했습니다.'],
 ['AI가 답하지 못했을 때 세 가지 말로 되물어 봅니다.','답이 나왔는지보다, 못 하는 이유를 말하는지 확인하려고 했습니다.'],
 ['되물은 말과 채점 결과를 기록으로 남깁니다.','어떤 말에서 막히는지 모아 고칠 곳을 찾게 했습니다.']],
'inc:app':[['기한을 넘긴 장애와 곧 넘길 장애를 나눠 세고, 누르면 걸러집니다.','담당자가 화면을 열자마자 먼저 손댈 장애를 고르게 했습니다.'],
 ['장애를 등록하면 심각도와 실제 발생 시각으로 처리 기한을 계산합니다.','늦게 등록한 장애가 여유 있어 보이지 않게 했습니다.'],
 ['처리가 끝난 장애와 통계는 다른 탭에 두었습니다.','첫 화면에는 지금 처리할 장애만 남기려고 나눴습니다.'],
 ['지금 시각을 앞으로 보내 묶음이 어떻게 바뀌는지 보여 줍니다.','정한 기준대로 장애가 임박에서 초과로 넘어가는지 직접 확인하게 했습니다.']],
'inc:spec':[['화면 위 번호와 오른쪽 설명을 같은 번호로 맞췄습니다.','개발자와 디자이너가 버튼 하나의 근거를 바로 찾게 했습니다.'],
 ['화면 설명과 정책을 탭으로 나눠 정책만 모아 봅니다.','이 화면에서 지켜야 할 규칙을 빠뜨리지 않게 했습니다.'],
 ['화면 세 장에 쓰인 기능을 ID와 함께 한 목록에 모았습니다.','화면과 정의서가 서로 다른 말을 하지 않게 했습니다.']],
'strategy:0':[['공공, 금융, 민간 가운데 고객을 고릅니다.','고객마다 지켜야 하는 의무가 달라 해당하는 것만 보게 했습니다.'],
 ['의무 조항과 지금 CMP 기능을 같은 줄에 놓았습니다.','고객이 살 이유를 홍보 문구가 아니라 의무 조항에서 찾으려고 했습니다.'],
 ['지금 기능이 있음, 일부, 없음 가운데 어디인지 거릅니다.','새로 만들어야 할 기능이 어디에 몰려 있는지 찾으려고 했습니다.']],
'strategy:1':[['다섯 방향을 살 이유, 콘솔로 불가, 경쟁 빈칸 세 기준으로 봅니다.','느낌이 아니라 같은 기준으로 방향을 고르려고 했습니다.'],
 ['경쟁 제품과 우리 제품의 자리를 두 축에 놓았습니다.','다른 제품이 하지 않는 영역이 어디인지 보여 주려고 했습니다.'],
 ['중심으로 갈 방향과 미룬 방향을 이유와 함께 적었습니다.','무엇을 왜 나중에 하는지도 팀이 같이 알게 했습니다.']],
'strategy:2':[['조건을 채워야 다음 단계가 열립니다.','앞 단계가 확인되지 않았는데 다음 기능부터 만들지 않게 했습니다.'],
 ['첫 3개월은 인터뷰, 시안 확인, 파일럿 순서로 놓았습니다.','만들기 전에 필요한 기능인지부터 확인하려고 했습니다.'],
 ['3개월 뒤에 계속, 수정, 중단 가운데 하나를 정합니다.','시작할 때 멈추는 때도 함께 정해 두려고 했습니다.']],
'ax:0':[['기획서에는 정책 문장 대신 규칙 번호만 적습니다.','같은 규칙이 기획서마다 다르게 적히지 않게 했습니다.'],
 ['공통 정책의 값을 한 곳에서 바꿉니다.','정책이 바뀔 때마다 기획서를 하나씩 고치지 않게 했습니다.'],
 ['검토를 요청하면 없는 규칙 번호를 찾아 줍니다.','사람이 번호를 일일이 맞춰 보지 않게 했습니다.']],
'ax:1':[['항목마다 ‘사람 결정 필요’와 ‘AI 판단안’을 붙였습니다.','사람이 모든 항목을 다 읽지 않고 정할 것부터 보게 했습니다.'],
 ['사람에게 넘기는 조건 네 가지입니다. 걸린 조건이 표시됩니다.','원문에 없는 사실이나 보안, 과금 같은 일을 AI가 정하지 않게 했습니다.'],
 ['AI의 의견을 보고 안을 고르거나 보류합니다.','AI는 의견까지만 내고, 결정은 사람이 해서 규칙으로 남기게 했습니다.']],
'ax:2':[['작성자가 아닌 팀원이 사용 안내대로 끝까지 해 봅니다.','읽기만 해서는 찾기 어려운 막힌 곳을 찾으려고 했습니다.'],
 ['확인에 실패하면 무엇이 빠졌는지 그 자리에 보여 줍니다.','작성자에게 되묻지 않고 바로 고치게 했습니다.'],
 ['확인 세 가지를 모두 통과해야 ‘반영’이 눌립니다.','동작하지 않는 기획서가 팀에 반영되지 않게 했습니다.']],
'ax:3':[['필수 칸이 비면 어느 칸인지 알려 주고 시키지 못하게 합니다.','AI가 틀리게 그린 곳이 기획서의 빈칸이어서, 시키기 전에 막았습니다.'],
 ['모르는 칸은 비워 두면 지시문에 (미확정)으로 적힙니다.','AI가 모르는 값을 지어 넣지 않게 했습니다.'],
 ['채운 칸이 그대로 AI에 보낼 지시문이 됩니다.','누가 쓰든 같은 순서와 형식으로 AI에 시키게 했습니다.']],
'qa:flow':[['기획서가 있는 메뉴인지 먼저 고릅니다.','비교할 기획서가 없는데 검사부터 하지 않게 했습니다.'],
 ['단계마다 누가 하고, 무엇이 나오고, 언제 끝나는지 적었습니다.','누가 맡아도 같은 순서로 정비하게 했습니다.'],
 ['검증 단계에는 차수를 끝내는 기준 네 가지가 있습니다.','심각한 결함이 남은 채로 다음 차수에 넘어가지 않게 했습니다.']],
'qa:run':[['보고 싶은 점검 범위를 고르면 맡은 검사가 표시됩니다.','어떤 항목을 어느 검사가 보는지, 빠진 범위가 없는지 확인하게 했습니다.'],
 ['버튼 하나로 일곱 검사가 정해진 순서대로 돌아갑니다.','검사를 하나씩 시키지 않고, 매번 같은 순서로 하게 했습니다.'],
 ['검사를 누르면 무엇을 보고 무엇을 남기는지 나옵니다.','에이전트가 나눠 맡은 일을 사람이 확인할 수 있게 했습니다.']],
'qa:result':[['결과를 결함, 기획 차이, 결정 필요, 개선 제안으로 나눴습니다.','종류마다 보낼 곳이 달라 누가 처리할지 헷갈리지 않게 했습니다.'],
 ['고친 결함은 다시 확인해 확인 완료나 재발로 바꿉니다.','고쳤다는 말만 듣고 닫지 않게 했습니다.'],
 ['팀이 정한 내용은 공통 정책과 기획서에 먼저 반영합니다.','같은 문제를 다음 검사에서 또 묻지 않게 했습니다.']],
'qa:sheet':[['자동 점검에 걸린 문구에 색을 입히고, 누르면 이유를 보여 줍니다.','사람이 모든 줄을 읽지 않고 의심되는 줄부터 판단하게 했습니다.'],
 ['고친 문구도 쓰는 동안 같은 규칙으로 다시 점검합니다.','고치다가 새로 틀리는 일을 막으려고 했습니다.'],
 ['정책에 없는 표현은 ‘보류’로 두고 결정표에 모읍니다.','혼자 정하지 않고 팀이 정한 뒤 고치게 했습니다.']]
};
/* 따라 하기: 탭마다 [용어 뜻, 사용법(누르는 차례), 정한 것]×3. 순서는 F의 A, B, C와 같음 */
var U={
'exem:dash':[['위젯: 대시보드에 놓는 그래프나 표 한 칸',['‘위젯 만들기’를 누르세요.','데이터에서 ‘DB 상태’를 고르세요.','‘다음’을 누르세요.','볼 값에서 ‘동시 작업 수’를 고르세요. 왼쪽 표에서 그 칸이 진해집니다.','‘다음’을 누르세요.','모양에서 ‘게이지’를 고르세요.','‘대시보드에 놓기’를 누르세요.'],'데이터에 맞는 모양만 고를 수 있게 합니다.'],
 ['변수: 여러 위젯이 함께 보는 대상에 붙인 이름',['‘변수 만들기’를 누르세요.','‘데이터베이스’를 고르세요.','‘다음’을 누르세요.','용도에서 ‘운영’을 고르세요. 시험용 DB가 빠집니다.','‘다음’을 누르세요.','함께 바뀔 위젯으로 ‘동시 작업 수’를 고르세요.','‘변수 만들기’를 누르세요.','위쪽 데이터베이스 값을 ‘주문 DB’로 바꾸세요.'],'연결한 위젯만 바뀌고 나머지는 그대로 둡니다.'],
 ['묶음(뷰팩): 목적에 맞게 모아 둔 위젯',['‘묶음 불러오기’를 누르세요.','‘DB 상태 한눈에’에서 ‘불러오기’를 누르세요.'],'직접 만든 화면도 묶음으로 저장해 다시 씁니다.'],
 ['',['‘CPU 사용률’ 그래프에서 11/14쯤 솟은 곳을 누르세요.'],'기간이 겹치지 않는 그래프는 평균을 그대로 보여 줍니다.']],
'exem:mon':[['인스턴스: 실행 중인 DB 하나',['맨 위 알람의 ‘바로 열기’를 누르세요.'],'상세는 DB 종류가 달라도 기본 정보, 알람, 지표, 로그 순서로 나옵니다.'],
 ['',['요약에서 ‘주의’를 누르세요.'],'목록만 거르고 맵은 전체를 그대로 보여 줍니다.'],
 ['',['DB 종류에서 Oracle을 눌러 끄세요.'],'끄지 않은 종류의 DB는 그대로 남습니다.']],
'exem:biz':[['blocked: 연결이 끊긴 상태',['맵에서 pay-db를 누르세요.','옆에 열린 상세에서 ‘연결 끊기’를 누르세요.'],'맵, 목록, 상세의 상태는 늘 함께 바뀝니다.'],
 ['SQL 수행 수: DB에 요청한 명령이 실행된 횟수',['연결선 지표를 ‘SQL 수행 수’로 바꾸세요.'],'값이 없는 선은 비워 두지 않고 ‘해당 없음’이라고 적습니다.'],
 ['',['‘상세 권한 있음’을 눌러 끄세요.','맵에서 order-was를 누르세요.'],'권한이 없으면 상세는 열지 않고 이유를 알려 줍니다.']],
'exem:e2e':[['거래: 사용자의 요청 하나가 처리되는 전체 과정',['‘모바일 앱’을 누르세요.'],'맨 앞 구간만 바뀌고 뒤쪽 구간은 그대로입니다.'],
 ['WAS: 업무 로직을 처리하는 서버',['WAS 구간의 /api/order를 누르세요.'],'같은 거래 ID로 이어지는 구간만 한 줄에 놓습니다.'],
 ['점선 카드: 다른 제품이 수집한 구간',['점선으로 된 pay-db를 누르세요.'],'우리 제품에 없는 값은 만들어 보여 주지 않고 그 제품 화면으로 보냅니다.']],
'exem:rum':[['로드 시간: 페이지를 열어 화면이 다 나올 때까지 걸린 시간',['순위에서 두 번째 admin-portal을 누르세요.'],'평균 4초 이상이면 강조합니다. 순위는 그대로 두고 오른쪽만 바뀝니다.'],
 ['렌더링: 받아 온 내용을 화면에 그리는 구간',['순위에서 세 번째 order-web을 누르세요.'],'구간을 막대 하나로 이어, 길이가 곧 비율로 읽힙니다.'],
 ['그룹: 업무별로 묶어 둔 애플리케이션',['그룹에서 ‘내부 업무’를 눌러 끄세요.'],'켜 둔 그룹만으로 순위를 다시 매깁니다.']],
'exem:ses':[['세션: 사용자가 들어와서 나갈 때까지의 기록',['사용자, 접속 시간, 브라우저와 OS를 차례로 읽으세요.'],''],
 ['이벤트: 세션 동안 일어난 일 하나',['‘성능 이벤트’를 눌러 끄세요.'],'갈래를 꺼도 남은 이벤트의 시간 순서는 바뀌지 않습니다.'],
 ['',['‘흐름’을 누르세요.'],'표와 흐름 모두 먼저 일어난 일이 위에 옵니다.']],
'exem:agent':[['에이전트: 서버에 설치해 상태를 수집하는 프로그램',['플랫폼에서 ‘DB’를 누르세요.'],'플랫폼으로 걸러도 버전과 상태 값은 바뀌지 않습니다.'],
 ['',['상태가 오류인 pg-agent를 누르세요.'],'이력, 패치 결과, 로그를 한 자리에서 보게 했습니다.'],
 ['패치: 새 버전으로 바꾸는 일',['패치할 대상을 눌러 고르세요.','‘패치’를 누르세요.'],'확인을 누르기 전에는 패치하지 않습니다.']],
'cmp:overview':[['리전: 클라우드 서버가 모여 있는 지역',['‘AWS’를 누르세요.'],'vSphere와 쿠버네티스는 리전이 없어 그 단계를 건너뜁니다.'],
 ['측정 불가: 값을 받지 못해 상태를 알 수 없는 자원',['상태 카드 ‘위험’을 누르세요.'],'걸러도 위쪽 상태별 개수는 그대로 둬 전체를 잊지 않게 했습니다.'],
 ['사용률: 가진 용량 가운데 쓰고 있는 비율',['맨 윗줄부터 읽으세요. 위에 있을수록 많이 쓰는 자원입니다.'],'']],
'cmp:inv':[['업무 라벨: 자원에 붙인 업무 이름표',['라벨에서 ‘미분류’를 누르세요.'],'라벨이 없는 자원도 숨기지 않고 ‘미분류’에 모읍니다.'],
 ['클러스터: 쿠버네티스 서버를 묶은 단위',['클러스터 B에 있는 billing-api를 누르세요.'],'이름이 같아도 클러스터가 다르면 합치지 않습니다.'],
 ['네임스페이스: 클러스터 안에서 자원을 나누는 구역',['billing-batch를 누르세요.'],'관계도는 움직이지 않고 오른쪽 패널만 바뀝니다.']],
'cmp:account':[['',['‘두 제품 모두 계정 없음’을 누르세요.'],'이메일로 상대 제품의 계정을 찾아 네 갈래로 나눕니다.'],
 ['계정 연결: 두 제품의 계정을 한 사람의 것으로 잇는 일',['‘두 제품에 계정, 연결 전’을 누르세요.','‘다음’을 누르세요.'],'본인 확인은 처음 연결할 때 한 번만 합니다.'],
 ['계정 원본: 계정을 처음 만든 제품의 정보',['어떤 값을 맞추고 어디서 고치는지 위에서부터 읽으세요.'],'']],
'ai-assistant:0':[['',['‘지난주 CPU 사용률’ 질문을 누르세요.'],'조회와 초안은 채팅에서 바로 답합니다.'],
 ['VM: 클라우드에 만든 가상 서버',['‘이 VM들 한꺼번에 지워 줘’를 누르세요.','답에 있는 ‘가상 머신 목록으로 이동’을 누르세요.'],'삭제와 일괄 변경은 채팅에서 실행하지 않습니다.'],
 ['',['‘주간 리포트 만들어 줘’를 누르세요.'],'AI용 권한을 새로 만들지 않고 사용자가 가진 권한으로 저장합니다.']],
'ai-assistant:1':[['',['위젯을 만들 자원을 하나 고르세요.'],'미리 보고 고르기 전에는 위젯을 만들지 않습니다.'],
 ['수신자: 리포트를 받는 사람',['‘리포트 생성 화면 열기’를 누르세요.','받는 사람을 고르세요.','‘저장’을 누르세요.'],'AI가 채운 칸은 ‘AI 채움’으로 표시합니다.'],
 ['',['‘리포트 생성 화면 열기’를 누르세요.','받는 사람을 비워 둔 채 ‘저장’을 누르세요.'],'받는 사람이 없으면 저장하지 않습니다.'],
 ['레이아웃: 위젯을 놓는 방식',['자원을 하나 고르세요.','‘미리보기’를 누르세요.','‘추이형’을 누르세요.'],'레이아웃을 바꿔도 고른 위젯은 바뀌지 않습니다.']],
'ai-assistant:2':[['보류: 아직 판정하지 않고 두는 것',['‘새로 만든 VM’을 누르세요.'],'첫 단계에서 정해지면 다음 단계는 보지 않습니다.'],
 ['장기 미사용: 오래 꺼져 있는 상태',['‘오래 꺼진 VM’을 누르세요.'],'상태만으로 정해지면 CPU와 네트워크는 보지 않습니다.'],
 ['유휴: 켜져 있지만 하는 일이 거의 없는 상태',['‘네트워크 있는 VM’을 누르세요.'],'확실하지 않으면 확정하지 않고 ‘의심’으로 둡니다.'],
 ['',['‘vm-batch-03’을 누르세요.','‘네트워크 사용’을 눌러 ‘있음’으로 바꾸세요.'],'판정마다 이유를 한 문장으로 함께 알려 줍니다.']],
'ai-assistant:3':[['',['막대가 긴 기능부터 읽으세요. 고객이 많이 꼽은 순서입니다.'],''],
 ['되묻기: 답을 받은 뒤 이어서 다시 묻는 것',['답을 못 찾은 이유를 묻는 버튼을 누르세요.'],'‘답했는가’가 아니라 ‘이유를 말하는가’로 채점했습니다.'],
 ['',['‘왜?’ 버튼을 누르세요.'],'한 단어로 물었을 때도 같은 기준으로 채점했습니다.']],
'inc:app':[['처리 기한: 장애를 끝내야 하는 시각',['‘기한 초과’를 누르세요.'],'한 장애는 초과, 임박, 준수 가운데 한 곳에만 셉니다.'],
 ['심각도: 장애가 서비스에 주는 영향의 크기',['‘+ 인시던트 등록’을 누르세요.'],'기한은 등록한 시각이 아니라 실제 발생 시각부터 셉니다.'],
 ['',['‘전체 조회’를 누르세요.'],'통계와 끝난 장애는 첫 화면에 섞지 않습니다.'],
 ['',['‘1시간 뒤’를 누르세요.'],'기한은 처리 완료를 눌러야 멈춥니다.']],
'inc:spec':[['기능 ID: 기능마다 하나씩 붙인 번호',['화면 위의 번호 5를 누르세요.'],'번호를 눌러도 화면의 처리 상태는 바뀌지 않습니다.'],
 ['',['오른쪽 위 ‘규칙’을 누르세요.'],'규칙은 화면 설명에 섞지 않고 따로 모아 둡니다.'],
 ['기능 정의서: 기능이 언제 어떻게 동작하는지 적은 문서',['‘기능 정의서’를 누르세요.'],'화면 설계서와 기능 정의서는 같은 ID를 씁니다.']],
'strategy:0':[['',['고객에서 ‘금융’을 누르세요.'],'해당하지 않는 의무는 지우지 않고 ‘해당 없음’으로 남깁니다.'],
 ['의무 조항: 법령과 고시에서 꼭 하라고 정한 내용',['왼쪽 의무와 같은 줄의 기능을 이어서 읽으세요.'],''],
 ['',['‘없음’을 누르세요.'],'나머지 줄은 흐리게 남겨 전체에서 얼마나 되는지 보이게 했습니다.']],
'strategy:1':[['콘솔로 불가: 클라우드 회사의 기본 화면으로는 할 수 없는 일',['표에서 ‘등급 운영과 증빙’을 누르세요.'],'세 기준이 모두 높은 하나만 중심 방향으로 정했습니다.'],
 ['',['우리 제품의 자리와 그 둘레의 경쟁 제품을 비교해 보세요.'],''],
 ['후순위: 버리지 않고 뒤로 미룬 안',['표에서 ‘범용 통합 콘솔’을 누르세요.'],'고르지 않은 안도 지우지 않고 이유와 함께 남깁니다.']],
'strategy:2':[['',['1단계의 ‘대표 시나리오 완주’를 눌러 체크하세요.'],'2단계가 열려도 3단계는 잠겨 있습니다. 한 단계씩만 엽니다.'],
 ['파일럿: 일부 고객과 먼저 써 보는 시험',['왼쪽부터 달마다 할 일을 읽으세요.'],''],
 ['',['마지막 칸에서 3개월 뒤에 정할 세 가지를 확인하세요.'],'']],
'ax:0':[['규칙 번호: 공통 정책의 문장마다 붙인 번호',['기획서에 적힌 규칙 번호를 누르세요.'],'기획서에는 문장을 옮기지 않고 번호만 적습니다.'],
 ['공통 정책: 모든 기획서가 함께 지키는 규칙',['조회 건수 상한에서 ‘5천 건’을 누르세요.'],'값은 공통 정책 한 곳에서만 고칩니다.'],
 ['',['‘검토 요청’을 누르세요.'],'없는 번호가 남아 있으면 검토 요청을 보내지 않습니다.']],
'ax:1':[['AI 판단안: AI가 고르고 팀의 확인을 기다리는 안',['첫 번째 항목 ‘알림 보관…’을 누르세요.'],'조건에 걸리지 않은 항목도 팀이 확인하기 전에는 확정이 아닙니다.'],
 ['확정 규칙: 팀이 이미 정해 둔 내용',['‘지난 회의에서 정한 권한…’을 누르세요.'],'네 조건 가운데 하나라도 걸리면 사람이 정합니다.'],
 ['(미확정): 아직 정하지 않았다는 표시',['정할 항목을 누르세요.','안을 하나 고르세요.'],'보류하면 (미확정)으로 남아 잊지 않습니다.']],
'ax:2':[['',['‘사용 안내에서 찾기’를 누르세요.'],'작성자가 아닌 팀원이 직접 해 봅니다.'],
 ['비활성 사유: 버튼이 왜 눌리지 않는지 알려 주는 문구',['‘비활성 사유가 적혀 있음’을 눌러 끄세요.','‘승인’에 마우스를 올려 보는 자리를 누르세요.'],'하나라도 실패하면 반영하지 않습니다.'],
 ['반영: 바뀐 기획서를 팀의 기준 문서에 합치는 일',['‘반영’을 누르세요.'],'고치면 실패한 항목은 처음부터 다시 봅니다.']],
'ax:3':[['지시문: AI에 시킬 때 보내는 글',['‘화면 목적’ 칸의 예시를 눌러 채우세요.'],'필수 칸이 하나라도 비면 ‘AI에 시키기’가 눌리지 않습니다.'],
 ['(미확정): 아직 정하지 않았다는 표시',['‘누가’ 칸의 버튼을 눌러 비우세요.'],'빈칸은 AI가 채우지 않고 사람이 나중에 정합니다.'],
 ['미결: 아직 정하지 않아 남아 있는 일',['‘AI에 시키기’를 누르세요.'],'(미확정)으로 적힌 값은 미결 목록에 모읍니다.']],
'qa:flow':[['선개발: 기획서보다 화면을 먼저 만든 경우',['‘없음 (선개발)’을 누르세요.'],'기획서가 없으면 동작 검사보다 기획서 작성이 먼저입니다.'],
 ['',['‘수집 · 검사’ 단계를 누르세요.'],'담당, 산출물, 끝나는 조건을 단계마다 정했습니다.'],
 ['차수: 검사하고 고치는 한 바퀴',['‘검증’ 단계를 누르세요.','첫 번째 기준을 눌러 체크하세요.','두 번째 기준을 체크하세요.','세 번째 기준을 체크하세요.','네 번째 기준을 체크하세요.'],'하나라도 못 채우면 같은 차수를 다시 돌립니다.']],
'qa:run':[['',['점검 범위에서 ‘권한’을 누르세요.'],'한 범위를 여러 검사가 함께 볼 수도 있습니다.'],
 ['오탐: 결함이 아닌데 결함으로 잡힌 것',['‘검사 실행’을 누르세요.'],'앞 묶음이 끝나야 다음 묶음을 시작하고, 후보는 다시 실행해 오탐을 뺍니다.'],
 ['',['‘API · 데이터’ 검사를 누르세요.'],'검사마다 보는 것과 남기는 것을 나눠 겹치지 않게 했습니다.']],
'qa:result':[['기획 차이: 화면이 기획서와 다르게 만들어진 것',['‘개선 제안’을 누르세요.','공통 정책을 어긴 경우를 고르세요.'],'한 항목은 한 곳에만 둡니다.'],
 ['재발: 고친 결함이 다시 나온 상태',['‘개발이 고치기 시작’을 누르세요.','‘개발이 수정 완료’를 누르세요.','‘수정 확인에서 실패’를 누르세요.'],'실패하면 닫지 않고 고치는 단계로 되돌립니다.'],
 ['',['‘결정 필요’를 누르세요.','‘추천대로’를 누르세요.'],'기준을 먼저 고친 다음에 개발을 요청합니다.']],
'qa:sheet':[['',['분홍색 줄을 누르세요.'],'자동 점검은 후보만 찾고, 틀렸는지는 사람이 정합니다.'],
 ['',['‘수정’을 누르세요.','입력 칸을 누르면 고친 예시가 들어갑니다.'],'고친 문구가 규칙에 또 걸리면 통과시키지 않습니다.'],
 ['결정표: 팀이 정해야 할 것을 모아 둔 표',['판단할 줄을 누르세요.','‘보류’를 누르세요.'],'정책이 없는 표현은 혼자 정하지 않습니다.']]
};
/* 처음 보는 사람을 위한 배경: 탭마다 [무슨 화면인지, 예시 상황, 따라 하고 나면 알게 되는 것] */
var I={
'exem:dash':['서버와 데이터베이스가 잘 돌아가는지 보는 화면을 직접 만드는 곳입니다.','회사마다 보고 싶은 서버와 값이 다릅니다. 개발을 요청하지 않고 필요한 화면을 직접 만들어 봅니다.','어떤 위젯이든 데이터, 부분, 모양을 정하면 됩니다. 요청마다 화면을 새로 개발하지 않아도 됩니다.'],
'exem:mon':['회사가 쓰는 여러 DB의 상태를 한곳에서 지켜보는 화면입니다.','DB 여러 대 가운데 한 대에서 위험 알람이 울렸습니다. 어느 DB인지, 왜 그런지 찾아봅니다.','급한 알람부터 열고, 상태와 종류로 좁히면 봐야 할 DB만 남습니다.'],
'exem:biz':['주문, 결제 같은 업무가 어떤 서버와 DB로 이어지는지 그린 지도입니다.','결제 DB를 잠시 끊어야 합니다. 끊으면 어느 업무까지 영향을 받는지 먼저 확인합니다.','어디가 끊겼고 어디까지 이어지는지 지도 한 장에서 알 수 있습니다.'],
'exem:e2e':['사용자가 누른 요청 하나가 서버와 DB를 거쳐 가는 길을 보여 주는 화면입니다.','고객이 주문 버튼을 눌렀는데 한참 걸렸다고 합니다. 어느 구간에서 늦어졌는지 따라가 봅니다.','길 위의 구간마다 걸린 시간을 비교해 늦어진 곳을 찾을 수 있습니다.'],
'exem:rum':['사용자 브라우저에서 웹 페이지가 얼마나 빨리 열리는지 보는 화면입니다.','페이지가 늦게 뜬다는 문의가 늘었습니다. 어떤 서비스가 느린지, 왜 느린지 찾아봅니다.','느린 서비스를 순위로 찾고, 그 안에서 시간을 많이 쓴 구간까지 알 수 있습니다.'],
'exem:ses':['사용자 한 명이 들어와서 무엇을 눌렀고 어떤 오류를 만났는지 보는 기록입니다.','한 고객이 결제가 안 된다고 문의했습니다. 그 고객이 겪은 일을 처음부터 따라가 봅니다.','어떤 환경에서 무엇을 하다가 오류가 났는지 알면 같은 문제를 다시 만들어 볼 수 있습니다.'],
'exem:agent':['여러 서버에 설치한 수집 프로그램(에이전트)을 관리하는 화면입니다.','DB 서버 한 대의 에이전트가 오류로 멈췄습니다. 이유를 확인하고 새 버전으로 올립니다.','서버마다 접속하지 않고 한 목록에서 이유를 보고 버전을 올릴 수 있습니다.'],
'cmp:overview':['AWS, vSphere처럼 여러 클라우드를 한 제품에서 관리하는 첫 화면입니다.','회사가 클라우드를 세 가지 쓰고 있습니다. 오늘 문제가 있는 자원이 어디에 있는지 찾아봅니다.','클라우드가 달라도 같은 순서로 들어가 위험한 자원부터 볼 수 있습니다.'],
'cmp:inv':['클라우드에서 돌아가는 프로그램과 서버가 서로 어떻게 이어졌는지 보는 화면입니다.','결제 업무를 맡았습니다. 이 업무가 어떤 자원을 쓰고 있는지 찾아봅니다.','업무 이름에서 시작해 어느 클러스터의 무슨 자원인지까지 좁힐 수 있습니다.'],
'cmp:account':['같은 회사의 두 제품을 계정 하나로 쓰게 이어 주는 화면입니다.','두 제품에 따로 가입해 아이디가 두 개입니다. 하나로 이어서 쓰려고 합니다.','사람마다 가진 계정이 달라도, 필요한 단계만 거쳐 연결할 수 있습니다.'],
'ai-assistant:0':['클라우드 관리 화면에서 AI에게 말로 묻고 부탁하는 채팅입니다.','서버 사용률이 궁금하고, 안 쓰는 서버도 정리하고 싶습니다. AI에게 차례로 부탁해 봅니다.','묻는 일은 AI가 바로 답하고, 되돌리기 어려운 일은 사람이 원래 화면에서 합니다.'],
'ai-assistant:1':['차트 모음과 정기 보고서를 AI와 이야기하며 만드는 화면입니다.','매주 월요일에 서버 상태를 보고서로 받고 싶습니다. AI에게 만들어 달라고 해 봅니다.','AI가 초안을 채워 주고, 누구에게 보낼지는 사람이 골라 저장합니다.'],
'ai-assistant:2':['켜 두고 쓰지 않는 가상 서버(VM)를 어떻게 골라내는지 보여 주는 화면입니다.','쓰지 않는 VM에도 비용이 나갑니다. 정리해도 되는 VM인지 하나씩 판정해 봅니다.','CPU 하나만 보지 않고 세 단계로 확인해, 일하고 있는 서버를 잘못 지우지 않습니다.'],
'ai-assistant:3':['AI가 답하지 못할 때 어떻게 말하는지 시험한 기록입니다.','AI에게 물었더니 ‘정보 없음’이라고만 합니다. 다르게 되물으면 나아지는지 해 봅니다.','길게 물으면 이유를 말하지만 ‘왜?’라고만 물으면 막혔습니다. 고칠 곳을 찾은 결과입니다.'],
'inc:app':['서비스 장애가 나면 등록하고, 정한 시간 안에 처리하는지 관리하는 화면입니다.','출근했더니 처리 중인 장애가 여러 건입니다. 무엇부터 해야 하는지 고릅니다.','기한을 넘긴 장애부터 처리하고, 새 장애는 언제까지 끝내야 하는지 바로 알 수 있습니다.'],
'inc:spec':['개발자와 디자이너가 보고 만드는 기획 문서입니다. 왼쪽이 화면, 오른쪽이 설명입니다.','개발자가 ‘처리 완료’ 버튼은 언제 눌리는지 물었습니다. 문서에서 답을 찾아봅니다.','버튼의 번호만 따라가면 기능 설명과 규칙, 기능 ID까지 이어집니다.'],
'strategy:0':['법으로 지켜야 하는 일과 우리 제품이 할 수 있는 일을 나란히 비교한 표입니다.','금융 회사에 제품을 제안하려고 합니다. 꼭 필요한데 아직 없는 기능을 찾아봅니다.','비어 있는 기능이 등급, 복구, 훈련 증빙에 몰려 있어 제품 방향의 근거가 됐습니다.'],
'strategy:1':['제품이 나아갈 방향 다섯 가지를 비교해 하나를 고른 자료입니다.','다섯 가지를 모두 할 수는 없습니다. 무엇을 먼저 하고 무엇을 미룰지 정합니다.','세 기준이 모두 높은 ‘등급 운영과 증빙’을 중심으로 정하고 나머지는 순서를 미뤘습니다.'],
'strategy:2':['고른 방향을 언제, 무엇을 확인하며 만들지 정한 계획입니다.','한꺼번에 다 만들었다가 필요 없는 기능이 되면 안 됩니다. 단계마다 확인할 조건을 정합니다.','조건을 채워야 다음 단계로 가고, 3개월 뒤에 계속할지 멈출지 정합니다.'],
'ax:0':['기획팀이 함께 지키는 규칙을 한곳에 모아 둔 문서 저장소입니다.','목록에서 한 번에 조회하는 건수를 1만 건에서 5천 건으로 바꾸기로 했습니다. 기획서 여러 개를 고쳐야 합니다.','규칙 한 곳만 고치면 되고, 번호를 잘못 적은 기획서는 검사가 찾아 줍니다.'],
'ax:1':['AI가 기획 문서를 정리하다가 사람에게 물어봐야 할 것만 넘겨주는 화면입니다.','문서마다 내용이 서로 다른 곳이 다섯 군데 나왔습니다. 사람이 정할 것과 AI가 정할 것을 나눕니다.','중요한 결정만 사람이 하고, 정한 내용은 규칙으로 남아 다시 묻지 않습니다.'],
'ax:2':['바뀐 기획서를 팀 문서에 합치기 전에, 다른 팀원이 직접 해 보는 확인표입니다.','동료가 기획서를 고쳤습니다. 정말 문제없는지 읽기만 하지 않고 직접 해 봅니다.','세 가지를 모두 통과해야 합쳐지므로, 안 되는 기획서가 섞이지 않습니다.'],
'ax:3':['AI에게 화면을 그려 달라고 하기 전에 채우는 기획서 양식입니다.','새 화면의 기획서를 AI에 맡기려고 합니다. 무엇을 정해 줘야 하는지 칸을 채워 봅니다.','꼭 필요한 것은 시키기 전에 채우고, 모르는 것은 모른다고 남길 수 있습니다.'],
'qa:flow':['메뉴 하나를 점검하고 고쳐서 끝낼 때까지의 순서표입니다.','기획서 없이 먼저 개발된 메뉴를 맡았습니다. 어디서부터 정리할지 순서를 봅니다.','기획서부터 만들고, 정한 기준을 모두 채워야 한 바퀴가 끝납니다.'],
'qa:run':['AI 에이전트가 메뉴 하나를 일곱 가지로 나눠 검사하는 화면입니다.','새로 만든 메뉴를 내보내기 전입니다. 권한은 괜찮은지, 데이터는 맞는지 검사합니다.','버튼 한 번으로 일곱 검사가 차례로 돌고, 검사마다 남긴 결과를 볼 수 있습니다.'],
'qa:result':['검사에서 나온 문제를 종류별로 나눠 맡을 사람에게 보내는 화면입니다.','검사 결과가 나왔습니다. 개발이 고칠 것과 기획팀이 정할 것이 섞여 있어 나눠 봅니다.','문제마다 갈 곳이 하나로 정해지고, 고쳤는지 확인해야 닫힙니다.'],
'qa:sheet':['화면에 나오는 문구를 표 하나에 모아 틀린 표현을 고치는 화면입니다.','같은 뜻인데 화면마다 말이 다릅니다. 규칙에 어긋난 문구를 찾아 고쳐 봅니다.','자동 점검이 찾고, 사람이 고치고, 정하지 못한 것은 팀 결정으로 넘깁니다.']
};
var L=['A','B','C','D'];
/* 누른 뒤 비출 자리. 비어 있으면 달라진 조각을 찾아 비춤 */
var R={'ax:3':['.fm-r','.fm-say','.fm-res'],'exem:dash':['.dx-w.hi','.dx-w.dt-upd','.dx-c','.dx-c'],'exem:mon':['','.ex-il','.hxs'],'exem:biz':['.bm-stage','.bm-svg','.bm-toast,.bm-tst,.bm-deny'],'exem:e2e':['.e2-path .e2-c','.e2-body','.e2-body'],'exem:rum':['.rm-det','.rm-rows','.rm-rank'],'exem:ses':['','.rs-out','.rs-out'],'exem:agent':['.ex-ag','','.ex-cf'],'cmp:overview':['.cm-path','.cm-groups',''],'cmp:inv':['.cm-map','.cm-pn','.cm-pn'],'cmp:account':['.cm-lflow','.cm-lflow',''],'ai-assistant:0':['.msgs .msg:last-child','.msgs .msg:last-child','.msgs .msg:last-child'],'ai-assistant:1':['.x-pane','','','.gpv'],'ai-assistant:2':['.x-st:nth-child(1)','.x-st:nth-child(2)','.x-st:nth-child(3)','.x-fun'],'ai-assistant:3':['','.x-ans','.x-ans'],'inc:app':['.cs-tbl','.x-md','.cs-tbl','.cs-tbl'],'inc:spec':['.sd-fn.on','.sp-desc','.sp-desc'],'strategy:0':['.x-tblw','','.x-tblw'],'strategy:1':['.x-dmet','','.x-dmet'],'strategy:2':['.x-pc:nth-child(2)','',''],'ax:0':['.prules','.pdocs',''],'ax:1':['.hout','.hr2','.hout'],'ax:2':['.pt:nth-child(1)','.pt:nth-child(2)','.pmerge'],'qa:flow':['.qa-steps','.qa-card','.qa-card'],'qa:run':['.qa-grps','.qa-grps','.qa-card'],'qa:result':['','.qa-ds',''],'qa:sheet':['.qa-pane','.qa-pane','.qa-pane']};
/* 코치마크 말: 기능마다 [누르기 전, 누른 뒤] */
var C={
'exem:dash':[['DB 상태 기록에서 게이지를 만듭니다.','DB마다 동시 작업 수를 보여 주는 게이지가 맨 앞에 놓였습니다.'],['운영 중인 DB를 바꿔 보는 변수를 만듭니다.','‘동시 작업 수’만 주문 DB의 값으로 바뀌었습니다.'],['‘DB 상태 한눈에’를 불러옵니다.','위젯 3개와 데이터베이스 변수가 한 번에 놓였습니다.'],
 ['‘CPU 사용률’ 그래프에서 하루를 고릅니다.','‘동시 작업 수’에도 같은 날 세로선이 서고, 그날의 값이 나왔습니다.']],
'exem:mon':[['맨 위 알람에서 ‘바로 열기’를 누릅니다.','목록은 그대로 있고, 오른쪽에 그 DB의 알람과 지표, 로그가 열렸습니다.'],['‘주의’를 누릅니다.','목록에 주의 상태인 DB 3개만 남았습니다.'],['목록에서 Oracle을 끕니다.','맵과 목록에서 Oracle만 빠졌습니다.']],
'exem:biz':[['pay-db를 눌러 연결을 끊습니다.','맵, 목록, 상세에 모두 blocked로 표시됩니다. 어느 화면에서 봐도 같은 상태입니다.'],['연결선 지표를 ‘SQL 수행 수’로 바꿉니다.','DB로 가는 선에 SQL 수행 수가 나옵니다. SQL이 없는 선은 ‘해당 없음’입니다.'],['상세 권한을 끄고 대상을 누릅니다.','‘권한이 없습니다’만 보이고, 상세 정보는 나오지 않습니다.']],
'exem:e2e':[['‘모바일 앱’을 누릅니다.','맨 앞 구간이 모바일 앱에서 들어온 값으로 바뀌었습니다.'],['WAS 구간 /api/order를 누릅니다.','위쪽 경로는 그대로 두고, 아래에 이 구간에서 걸린 시간이 나왔습니다.'],['점선으로 표시된 pay-db를 누릅니다.','다른 제품이 수집한 구간이라, 그 제품 화면으로 가는 버튼이 나왔습니다.']],
'exem:rum':[['두 번째로 느린 admin-portal을 누릅니다.','오른쪽에 admin-portal이 어디서 시간을 썼는지 나왔습니다.'],['order-web을 누릅니다.','캐싱부터 렌더링까지 구간마다 걸린 시간이 나왔습니다. 막대가 긴 곳이 느린 곳입니다.'],['‘내부 업무’를 끕니다.','내부 업무 애플리케이션이 빠지고 순위를 다시 매겼습니다.']],
'exem:ses':[['',''],['‘성능 이벤트’를 끕니다.','사용자 이벤트와 브라우저 오류만 남았습니다.'],['‘흐름’을 누릅니다.','같은 이벤트를 일어난 순서대로 이어서 보여 줍니다.']],
'exem:agent':[['플랫폼에서 ‘DB’를 누릅니다.','DB 에이전트만 남았습니다.'],['오류 상태인 pg-agent를 누릅니다.','상태가 언제 왜 바뀌었는지 오른쪽에 나왔습니다. 패치 결과와 로그도 여기서 봅니다.'],['대상을 고르고 ‘패치’를 누릅니다.','패치하기 전에 대상의 지금 상태와 실패할 수 있는 대상을 먼저 알려 줍니다.']],
'cmp:overview':[['AWS로 바꿉니다.','AWS에는 리전이 있어서 리전을 고르는 단계가 생겼습니다. 보는 순서는 같습니다.'],['‘위험’을 누릅니다.','자원마다 위험한 개수만 남아, 어디부터 볼지 바로 보입니다.'],['','']],
'cmp:inv':[['‘미분류’를 누릅니다.','업무 라벨이 없는 자원만 모였습니다. 라벨이 없어도 빠뜨리지 않습니다.'],['클러스터 B의 billing-api를 누릅니다.','이름은 같지만 클러스터 B의 자원만 나왔습니다.'],['billing-batch를 누릅니다.','관계도는 그대로이고, 오른쪽에 billing-batch와 연결된 자원이 나왔습니다.']],
'cmp:account':[['‘두 제품 모두 계정 없음’을 고릅니다.','처음 오는 사용자에게 필요한 가입 단계로 바뀌었습니다.'],['‘두 제품에 계정, 연결 전’을 골라 다음으로 갑니다.','이메일로 상대 제품의 계정을 찾았습니다. 본인 확인은 이번 한 번만 합니다.'],['','']],
'ai-assistant:0':[['지난주 CPU 사용률을 물어봅니다.','채팅에서 바로 답이 나왔습니다.'],['VM을 한꺼번에 지워 달라고 합니다.','AI가 지우지 않고 목록을 열었습니다. 지울 대상은 사용자가 고릅니다.'],['주간 리포트를 만들어 달라고 합니다.','대시보드와 요일, 시각을 채운 초안이 나왔습니다. 저장은 사용자가 합니다.']],
'ai-assistant:1':[['기준이 될 자원을 고릅니다.','위젯 4개를 추천한 이유와 함께 보여 줍니다.'],['받는 사람만 고르고 저장합니다.','나머지 값은 AI가 채워 둔 그대로 저장됐습니다.'],['받는 사람을 비워 두고 저장합니다.','받는 사람을 고르라고 알려 주고, 저장하지 않습니다.'],
 ['레이아웃을 ‘추이형’으로 바꿉니다.','같은 위젯이 넓은 그래프로 다시 놓였습니다.']],
'ai-assistant:2':[['만든 지 5일 된 VM을 고릅니다.','첫 단계에서 보류로 끝났습니다. 다음 단계는 보지 않습니다.'],['오래 꺼진 VM을 고릅니다.','두 번째 단계에서 장기 미사용으로 정해졌습니다.'],['네트워크를 쓰는 VM을 고릅니다.','CPU는 낮지만 네트워크를 쓰고 있어, 확정하지 않고 ‘의심’으로 남겼습니다.'],
 ['네트워크 사용을 ‘있음’으로 바꿉니다.','확정이 의심으로 바뀌고, 사람이 한 번 더 확인하라는 이유가 나왔습니다.']],
'ai-assistant:3':[['',''],['답을 못 찾은 이유를 되묻습니다.','원인을 설명했습니다. 채점표에도 기록됐습니다.'],['‘왜?’라고만 되묻습니다.','다시 ‘정보 없음’이 나왔습니다. 짧게 물으면 막힌다는 것을 찾았습니다.']],
'inc:app':[['‘기한 초과’를 누릅니다.','기한을 넘긴 장애 5건만 남았습니다.'],['‘인시던트 등록’을 누릅니다.','심각도와 실제 발생 시각을 넣으면, 처리 기한을 등록하기 전에 보여 줍니다.'],['‘전체 조회’를 누릅니다.','처리가 끝난 장애까지 표로 나왔습니다.'],
 ['‘1시간 뒤’를 누릅니다.','남은 시간이 줄고, 기한을 넘긴 장애가 초과로 옮겨졌습니다.']],
'inc:spec':[['화면 위 번호 5를 누릅니다.','오른쪽에 ‘처리 완료’ 버튼의 기능 설명이 표시됐습니다.'],['‘규칙’을 누릅니다.','이 화면이 지키는 규칙만 모였습니다.'],['‘기능 정의서’를 누릅니다.','화면 세 장에 쓰인 기능이 ID와 함께 한 목록으로 나왔습니다.']],
'strategy:0':[['고객을 ‘금융’으로 바꿉니다.','금융에 해당하지 않는 의무는 흐려지고 ‘해당 없음’이 됐습니다.'],['',''],['‘없음’을 누릅니다.','지금 제품에 없는 기능만 또렷하게 남았습니다.']],
'strategy:1':[['‘등급 운영과 증빙’을 누릅니다.','세 기준이 모두 높아 중심 방향으로 정했습니다.'],['',''],['후순위인 ‘범용 통합 콘솔’을 누릅니다.','어느 기준이 낮아서 미뤘는지 보입니다.']],
'strategy:2':[['1단계 조건을 채웁니다.','조건을 채워 2단계가 열렸습니다. 3단계는 아직 잠겨 있습니다.'],['',''],['','']],
'ax:0':[['기획서에 적힌 규칙 번호를 누릅니다.','오른쪽에 어떤 규칙인지, 왼쪽에 어느 기획서가 함께 쓰는지 표시됐습니다.'],['조회 건수 상한을 5천 건으로 바꿉니다.','규칙 한 곳만 바꿨는데 이 번호를 쓰는 기획서가 함께 바뀌었습니다.'],['‘검토 요청’을 누릅니다.','없는 번호를 적은 기획서를 찾아 알려 줍니다.']],
'ax:1':[['‘알림 보관과 알림 내역 조회 기간이 다름’을 누릅니다.','보관 기간은 사람이 정해야 해서 AI는 의견만 붙였습니다.'],['‘지난 회의에서 정한 권한을 바꿔야 맞음’을 누릅니다.','확정된 결정을 뒤집어야 해서 사람에게 넘어왔습니다.'],['항목을 열고 안을 하나 고릅니다.','‘확정’으로 바뀌고, 고른 내용이 규칙에 더해집니다.']],
'ax:2':[['사용 안내에서 바뀐 기능을 찾습니다.','찾아서 끝까지 해 봤고, 첫 번째 기준을 통과했습니다.'],['비활성 사유를 지운 기획서로 다시 해 봅니다.','사유가 없어서 실패했습니다. 옆에서 바로 고칠 수 있습니다.'],['세 가지를 모두 통과하고 ‘반영’을 누릅니다.','반영됐습니다. 하나라도 실패하면 이 버튼은 눌리지 않습니다.']],
'ax:3':[['비어 있는 ‘화면 목적’을 채웁니다.','빠진 칸이 없어져 AI에 시킬 수 있게 됐습니다.'],['담당자를 아직 몰라 ‘누가’를 비웁니다.','지시문에 (미확정)으로 적혀, AI가 이름을 지어 넣지 않습니다.'],['‘AI에 시키기’를 누릅니다.','초안이 나왔고, 정하지 않은 값은 미결 목록으로 갑니다.']],
'qa:flow':[['기획서가 없는 메뉴라고 고릅니다.','‘기획서 작성’ 단계가 새로 생겼습니다.'],['‘수집 · 검사’ 단계를 누릅니다.','누가 하고, 무엇이 나오고, 언제 끝나는지 나왔습니다.'],['‘검증’에서 기준 네 가지를 채웁니다.','기준을 모두 채워 다음 단계로 갈 수 있습니다.']],
'qa:run':[['‘권한’을 누릅니다.','권한을 보는 검사에 색이 들어왔습니다.'],['‘검사 실행’을 누릅니다.','묶음마다 차례로 검사가 돌아갑니다.'],['‘API · 데이터’를 누릅니다.','이 검사가 무엇을 보고 무엇을 남기는지 나왔습니다.']],
'qa:result':[['‘개선 제안’에서 공통 정책을 어긴 경우를 고릅니다.','개선 제안이 아니라 결함으로 옮겼습니다.'],['고친 결함을 다시 확인했는데 실패했습니다.','‘재발’로 바뀌었습니다. 다시 고칠 때까지 닫히지 않습니다.'],['‘결정 필요’에서 추천대로 정합니다.','기준에 먼저 반영하는 단계로 넘어갔습니다.']],
'qa:sheet':[['분홍색 줄을 누릅니다.','왜 걸렸는지 오른쪽에 나왔습니다.'],['‘수정’을 고르고 문구를 고칩니다.','고친 문구를 바로 다시 점검했고, 아직 틀린 용어가 남았다고 알려 줍니다.'],['정책에 없는 표현은 ‘보류’를 누릅니다.','결정표로 넘어갔습니다. 팀이 함께 정합니다.']]
};

var seen={};
function win(pn){return pn.querySelector('.pr-win')}
function shown(e){if(!e)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
function spot(pn,q){var w=win(pn),l=w?w.querySelectorAll(q):[],i;for(i=0;i<l.length;i++)if(shown(l[i]))return l[i];return null}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var PK={};
/* 글자 표시가 화면 글을 가리지 않는 자리 고르기 */
function place(w,e,r,W,top,used){var tx=[],tw=document.createTreeWalker(w,NodeFilter.SHOW_TEXT),n,g=document.createRange();
 while(n=tw.nextNode()){if(!n.nodeValue.trim()||n.parentNode.closest('.fx-ly'))continue;g.selectNodeContents(n);var q=g.getClientRects();for(var i=0;i<q.length;i++)if(q[i].width&&q[i].bottom>r.top-40&&q[i].top<r.bottom+40)tx.push(q[i])}
 w.querySelectorAll('input,select,.mk').forEach(function(x){if(shown(x))tx.push(x.getBoundingClientRect())});
 var X=r.left-W.left,Y=r.top-W.top,R=r.width,c=[[X-10,Y-10],[X-20,Y-14],[X-23,Y+3],[X-4,Y-21],[X+12,Y-12],[X+R-10,Y-10],[X+R-12,Y-18],[X+R+3,Y+3],[X+R-24,Y+4],[X+R/2-10,Y-12],[X-10,Y+r.height-10]],best=c[0],bs=1e9;
 c.forEach(function(p,i){var x=p[0],y=p[1];if(x<2||y<top+2||x+22>W.width)return;var s=i*3;tx.forEach(function(q){var ox=Math.min(x+22,q.right-W.left)-Math.max(x-2,q.left-W.left),oy=Math.min(y+21,q.bottom-W.top-2)-Math.max(y-1,q.top-W.top+2);if(ox>0&&oy>0)s+=ox*oy});
  used.forEach(function(u){if(Math.abs(u[0]-x)<23&&Math.abs(u[1]-y)<23)s+=900});if(s<bs){bs=s;best=p}});return [Math.max(2,best[0]),Math.max(top+2,best[1])]}
/* 화면 안의 A, B, C: 다시 그려져도 자리를 따라감 */
function pins(pn){var w=win(pn),f=F[pn.dataset.p];if(!w||!f||!shown(w))return;var ly=w.querySelector(':scope>.fx-ly');
 if(!ly){ly=mk('div','fx-ly');ly.setAttribute('aria-hidden','true');for(var i=0;i<f.length-2;i++)(function(i){var q=mk('i','fx-pin',L[i]);q.title=f[i+2][0];q.addEventListener('click',function(ev){ev.stopPropagation();pn.__co(i)});ly.appendChild(q)})(i);ly.appendChild(mk('div','fx-area'));w.appendChild(ly)}
 var W=w.getBoundingClientRect(),bar=w.querySelector('.pr-bar'),top=bar?bar.getBoundingClientRect().bottom-W.top:0,used=[];
 for(var j=0;j<f.length-2;j++){var e=spot(pn,f[j+2][2]),p=ly.children[j];if(!e){p.style.display='none';continue}
  var sc=e.closest('.app-body'),S=sc?sc.getBoundingClientRect():W,r=e.getBoundingClientRect(),y=r.top-W.top-10,x=r.left-W.left-10;
  if(r.top<S.top-4||r.top>S.bottom-8){p.style.display='none';continue}
  var k=[j,x|0,y|0,r.width|0,r.height|0,w.textContent.length].join(),c=PK[pn.dataset.p+j];
  if(!c||c[0]!==k){c=PK[pn.dataset.p+j]=[k,place(w,e,r,W,top,used)]}x=c[1][0];y=c[1][1];used.push([x,y]);
  p.style.display='';p.style.left=x+'px';p.style.top=y+'px'}}
function area(pn,j){var w=win(pn),a=w&&w.querySelector('.fx-area');if(!a)return;var e=j==null?null:spot(pn,F[pn.dataset.p][j+2][2]);
 if(!e){a.style.display='none';return}var W=w.getBoundingClientRect(),r=e.getBoundingClientRect(),sc=e.closest('.app-body'),b=sc?Math.min(r.bottom,sc.getBoundingClientRect().bottom):r.bottom;
 a.style.cssText='display:block;left:'+(r.left-W.left-4)+'px;top:'+(r.top-W.top-4)+'px;width:'+(r.width+8)+'px;height:'+(b-r.top+8)+'px'}
/* 안내 꼬리표가 가리키는 자리가 어느 기능인지 */
var O={'cmp:inv':[2],'cmp:account':[0,1],'ai-assistant:0':[1],'ai-assistant:1':[1,1,2],'ai-assistant:2':[0,2],'ai-assistant:3':[1,1,2],'strategy:1':[0,2,0],'ax:2':[1,0],'ax:3':[0,2],'qa:result':[1,1,1]};
window.__fxOf=function(pn,e,i){var f=F[pn.dataset.p],best=null,bs=1e12,o=O[pn.dataset.p];if(f&&o&&o[i]!=null&&win(pn)&&win(pn).contains(e))return L[o[i]]+' '+f[o[i]+2][0];if(!f||!win(pn)||!win(pn).contains(e))return null;for(var j=0;j<f.length-2;j++){var s=spot(pn,f[j+2][2]);if(s&&(s.contains(e)||e.contains(s))){var r=s.getBoundingClientRect(),z=r.width*r.height;if(z<bs){bs=z;best=L[j]+' '+f[j+2][0]}}}return best};
document.querySelectorAll('.frame .panel[data-p]').forEach(function(pn){var f=F[pn.dataset.p];if(!f)return;
 var d=mk('section','fx'),h=mk('p','fx-who'),ol=mk('ul','fx-l');ol.style.setProperty('--n',f.length-2);d.setAttribute('aria-label','제공한 기능');h.appendChild(mk('b','',f[0]));h.appendChild(mk('span','',f[1]));d.appendChild(h);var bg=mk('dl','fx-bg');[['무슨 화면',I[pn.dataset.p][0]],['예시 상황',I[pn.dataset.p][1]]].forEach(function(z){var w=mk('div');w.appendChild(mk('dt','',z[0]));w.appendChild(mk('dd','',z[1]));bg.appendChild(w)});d.appendChild(bg);
 /* 장: 시작, 기능마다 설명과 따라 하기, 정리 */
 var k=pn.dataset.p,pg=[[-1]];f.slice(2).forEach(function(x,j){if(k!=='exem:dash')pg.push([j,0]);if(x[3]!==null)pg.push([j,1])});pg.push([99]);
 function tab(){var t=[].slice.call(pn.closest('.frame').querySelectorAll('.ft')),i=t.findIndex(function(b){return b.dataset.t===k});return i<0?null:t[i+1]||null}
 function page(n,auto){var q=pg[n],j=q[0],x=f[j+2],o={i:n,of:pg.length,prev:n?function(){page(n-1)}:null,next:n<pg.length-1?function(){page(n+1)}:null,li:ol.children[j]};
  if(j<0){o.t='먼저, 어떤 화면인가요';o.area='.pr-bar';o.whole=true;o.nl='시작하기';o.rows=[['화면',I[k][0]],['상황',I[k][1],null,true],['순서',f.slice(2).map(function(y){return y[0]})],['사용법','테두리가 깜빡이는 자리를 직접 눌러 보세요. 누르면 다음으로 넘어갑니다.']];return window.__coShow(pn,o,auto)}
  if(j===99){var nt=tab(),rl=pn.querySelector(':scope>.rk .rk-a p');o.t='정리';o.area='.pr-bar';o.whole=true;o.rows=[['상황',I[k][1]],['결론',I[k][2],null,true],['규칙',rl?rl.textContent:'']];
   if(nt){o.nl='다음 화면';o.next=function(){nt.click();setTimeout(function(){var z=document.querySelector('.panel[data-p="'+nt.dataset.t+'"]');if(z&&z.__co)z.__co(-1)},120)}}return window.__coShow(pn,o)}
  var num=typeof x[3]==='number',s=num?window.__bxRows[k][x[3]][3]:x[3],h=U[k][j],nq=0;if(!num)while(s&&/\?$/.test(s[nq]||''))nq++;
  o.t=L[j]+' '+x[0];o.area=x[2];o.s=s;o.q=num?(window.__bxQ[k]||[])[x[3]]||0:nq;
  if(!q[1]){o.rows=[['기능',P[k][j][0]],['목적',P[k][j][1],null,true],['용어',h[0]]];if(s===null)o.rows.push(['사용법',h[1]]);else o.nl='따라 하기';return window.__coShow(pn,o)}
  o.how=h[1];o.rule=h[2];if(k==='exem:dash'){o.why=P[k][j][1];o.word=h[0]}o.a=C[k][j][0];o.z=C[k][j][1];o.res=R[k][j];window.__coTry(pn,o)}
 function go(j,auto){seen[k]=1;page(j<0?0:pg.findIndex(function(q){return q[0]===j}),auto)}
 pn.__co=go;
 var st=mk('button','fx-st','사용법 따라 하기');st.type='button';st.addEventListener('click',function(ev){ev.stopPropagation();go(-1)});h.appendChild(st);
 f.slice(2).forEach(function(x,j){var li=mk('li'),t=mk('p','fx-n'),b=mk('button','fx-go','화면에서 보기');t.appendChild(mk('i','',L[j]));t.appendChild(mk('b','',x[0]));li.appendChild(t);li.appendChild(mk('p','fx-d',x[1]));var wy=mk('p','fx-w');wy.appendChild(mk('b','','목적'));wy.appendChild(mk('span','',P[pn.dataset.p][j][1]));li.appendChild(wy);b.type='button';b.setAttribute('aria-label',x[0]+' '+b.textContent);li.appendChild(b);
  li.addEventListener('mouseenter',function(){area(pn,j)});li.addEventListener('mouseleave',function(){area(pn,null)});b.addEventListener('focus',function(){area(pn,j)});b.addEventListener('blur',function(){area(pn,null)});
  b.addEventListener('click',function(ev){ev.stopPropagation();area(pn,null);go(j)});
  ol.appendChild(li)});
 d.appendChild(ol);var rk=pn.querySelector(':scope>.rk'),ru=rk&&rk.querySelector('.rk-a p');
 if(ru){var rp=mk('p','fx-r');rp.appendChild(mk('b','','이렇게 정했습니다'));rp.appendChild(mk('span','',ru.textContent));d.appendChild(rp)}
 if(rk){rk.insertAdjacentElement('beforebegin',d);rk.hidden=true}else pn.insertBefore(d,pn.firstChild);pn.classList.add('has-fx');if(parseFloat(getComputedStyle(pn).paddingLeft)<8)pn.classList.add('fx-p');var ph=pn.querySelector(':scope>.p-hd');if(ph&&!ph.textContent.trim())ph.style.display='none'});
function all(){document.querySelectorAll('.frame .panel.has-fx').forEach(function(pn){var on=shown(win(pn));pn.classList.toggle('fx-off',!on);if(on){var r=pn.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200)pins(pn)}})}
/* 프로토타입이 화면에 들어와 멈추면 사용법 말풍선이 저절로 열림. 탭마다 한 번, 닫기를 누르면 그 뒤로는 열지 않음 */
var still=0;addEventListener('scroll',function(){still=Date.now()},{passive:true});
document.addEventListener('pointerdown',function(e){var pn=e.target.closest&&e.target.closest('.pr-win')&&e.target.closest('.panel.has-fx');still=Date.now();if(pn)seen[pn.dataset.p]=1},true);
function greet(){var h=window.__coHold();if(h&&h.auto){var R=h.w.getBoundingClientRect();if(R.bottom<90||R.top>innerHeight-60)window.__coStop();return}
 if(window.__coMute||h||window.__bxPlay||document.hidden||Date.now()-still<550)return;
 document.querySelectorAll('.frame .panel.has-fx:not(.fx-off)').forEach(function(pn){var k=pn.dataset.p,w=win(pn);if(seen[k]||window.__coHold()||!shown(w))return;
  var W=w.getBoundingClientRect(),vs=Math.min(W.bottom,innerHeight)-Math.max(W.top,60);if(vs<Math.min(W.height*.6,innerHeight*.5))return;
  var e=w.querySelector('.pr-bar')||w;var r=e.getBoundingClientRect(),x=(Math.max(r.left,0)+Math.min(r.right,innerWidth))/2,y=Math.max(r.top,70)+Math.min(r.height,40)/2;
  if(r.top<66||y>innerHeight-50)return;var t=document.elementFromPoint(x,y);if(!t||!w.contains(t))return;pn.__co(-1,true)})}
setInterval(greet,250);
all();setInterval(all,250);addEventListener('resize',all);var tk=0;document.addEventListener('scroll',function(e){if(e.target!==document&&!tk)tk=requestAnimationFrame(function(){tk=0;all()})},true)
})();

(function(){document.querySelectorAll('[data-mkgo]').forEach(function(a){a.addEventListener('click',function(e){var t=document.querySelector('.ft[data-t="'+a.dataset.mkgo+'"]');if(!t)return;e.preventDefault();t.click();t.closest('.frame').scrollIntoView({block:'start'})})})})();

/* ===== 프로토타입: 대표 화면 하나만 먼저 보이고 나머지는 펼침 ===== */
(function(){document.querySelectorAll('.ftabs').forEach(function(t){var f=t.querySelectorAll('.ft'),n=f.length-1;if(n<1)return;
 var b=document.createElement('button');b.type='button';b.className='ft-more';b.textContent='다른 화면 '+n+'개 더 보기';b.setAttribute('aria-expanded','false');t.classList.add('fold');t.appendChild(b);
 function open(){t.classList.remove('fold');b.remove()}
 b.addEventListener('click',function(){open();f[1].focus()});
 t.addEventListener('click',function(e){var x=e.target.closest('.ft');if(x&&x!==f[0]&&t.classList.contains('fold'))open()},true)});
 /* 근거 링크가 접힌 자리를 가리키면 먼저 펼침 */
 document.addEventListener('click',function(e){var a=e.target.closest('.ev a[href^="#"]'),d=a&&document.getElementById(a.getAttribute('href').slice(1)),q=d&&d.closest('details');if(q)q.open=true},true)})();
