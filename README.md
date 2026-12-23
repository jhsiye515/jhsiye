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

같은 내용을 두 가지 화면으로 만들었다. 기존 사이트와 따로 있고, `/new/`에서 고른다.

| 파일 | 역할 |
|---|---|
| `content.js` | 두 버전이 함께 쓰는 글과 캡처 목록. 문구는 여기만 고친다 |
| `detail.js` | 사례 안쪽 글(기간, 맡은 일, 더 정한 것, 캡처 목록)과 프로토타입 27개의 안내 |
| `sizes.js` | 캡처 크기. 새 캡처를 넣으면 한 줄 더한다 |
| `common.css`, `common.js` | 캡처 크게 보기, 주소 이동, 눌러 보는 장면 네 개(`SCENES`), 휴대폰에서 PC 화면 보기 |
| `a.html`, `a.css`, `a.js` | 가. 전시: 실제 화면을 크게 놓은 흰 화면 |
| `b.html`, `b.css`, `b.js` | 나. 장면: 단계를 누르면 바뀌는 화면 |
| `play/` | 직접 써 보는 프로토타입. `app.js`와 `styles.css`는 기존 사이트에서 가져왔고, 새 화면에 맞춘 부분은 `frame.css`, `frame.js`에 있다 |
| `songjihye_portfolio.pdf` | 36쪽 PDF |

- 장면 속 이름과 숫자는 예시다. 성과 숫자와 캡처만 실제 작업에서 가져왔다.
- 캡처는 이름을 가린 것만 쓴다.
- 휴대폰에서 위에 나오는 「PC 전체, PC 확대, 휴대폰 화면」 단추는 검토용이다. 공개할 때 `<html>`의 `data-review`를 지우면 사라진다.
