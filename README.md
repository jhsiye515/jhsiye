# 송지혜 포트폴리오

Cloudflare Workers(portfolio) 정적 사이트. 주소: https://portfolio.songjihye.workers.dev
`public/` 폴더가 그대로 배포됩니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `public/index.html` | 화면 마크업. `#home`, `#about`, `#ex-dash` … `#qa40` 사례가 한 문서 안의 `.view` 섹션으로 들어 있고, 해시로 전환합니다. |
| `public/styles.css` | 사이트 스타일. 화면·사례·프로토타입별 규칙을 위에서 아래 순서대로 적용합니다(뒤 규칙이 앞 규칙을 덮어씀). |
| `public/app.js` | 해시 라우팅, 사이드바·모바일 메뉴, 사례 검색, 라이트박스, 인터랙티브 프로토타입. |
| `public/img/`, `public/fonts/` | 화면 캡처(webp)와 Pretendard 가변 폰트. |

## 동작 메모

- 주소의 해시가 화면을 정합니다: `#incident`, `#incident-res`(결과 탭), `#ai-assistant` 등.
  뒤로/앞으로 가기, 새로고침, 링크 공유 모두 같은 해시로 동작합니다.
- 첫 화면에서 보이지 않는 사례의 이미지는 해당 사례로 이동할 때 불러옵니다(`img[data-src]`).
- `?pc=1`을 붙이면 데스크톱 레이아웃을 모바일에서도 그대로 봅니다.

## 새 화면 (`public/new/`)

기존 사이트와 따로 만든 새 버전입니다. 주소 뒤에 `/new/`를 붙이면 열립니다.

| 파일 | 역할 |
| --- | --- |
| `index.html` | 첫 화면 문구와 뼈대 |
| `app.js` | 사례 내용(`CASES`, `MORE`)과 화면 전환 |
| `stages.js` | 사례마다 눌러 보는 「데이터 → 고른 부분 → 화면」 |
| `style.css` | 스타일. 주홍색은 고른 데이터가 화면 어디에 나오는지 표시할 때만 씁니다 |
