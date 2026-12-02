# SympTalk (심프톡) — 상용화 버전

말로 설명하기 어려운 증상을 **몸 그림 + 선택지**로 정리해서, 진료 때 바로 보여줄 수 있는 **요약(복사 / PNG / PDF)** 으로 만들어 주는 정적 웹앱입니다.

- 4개 국어 완전 지원: **한국어 · English · 简体中文 · Español**
- 입력 언어와 **다른 언어로 요약서 출력** 가능 (외국인·해외 진료용)
- 부위마다 **독립 기록** (감각 · 비교 · 강도 · 시간 · 요인 · 일상 영향)
- 진단 도구가 아니며, **모든 기록은 브라우저 안에서만** 처리됩니다 (서버 전송 없음)
- Google AdSense 승인을 고려한 정식 사이트 구조 (소개/개인정보/약관/면책 페이지 + 광고 슬롯)

**배포 주소:** https://a6825333a-sudo.github.io/ (GitHub Pages, `main` 브랜치 루트)

---

## 1. 폴더 구조

```
symptalk/
├── index.html              앱 본체 (시작 → 부위 선택 → 기록 → 요약)
├── about.html               서비스 소개
├── privacy.html             개인정보처리방침 (AdSense 쿠키 안내 포함)
├── terms.html               이용약관
├── disclaimer.html          의료 면책 고지
├── ads.txt                  AdSense 게시자 확인 파일 (placeholder)
├── robots.txt               검색 로봇 안내 (배포 도메인 반영됨)
├── sitemap.xml              사이트맵 (배포 도메인 반영됨)
├── assets/
│   ├── css/style.css        전체 디자인 + 인쇄(@media print) 스타일
│   ├── img/favicon.svg      파비콘
│   └── js/
│       ├── data.js          부위·감각·선택지 데이터 (ID만)
│       ├── i18n/ko|en|zh|es.js   4개 국어 문구 + 법적 페이지 본문
│       ├── i18n.js          언어 감지/전환/저장 도우미
│       ├── body-map.js      앞/뒷면 인체 SVG 생성
│       ├── export.js        PNG 이미지 생성(Canvas), 텍스트 복사
│       ├── ads.js           AdSense 설정 및 광고 슬롯
│       ├── pages.js         소개/약관 류 페이지 렌더링
│       └── app.js           앱 화면 흐름 전체
└── preview/                 검증용 미리보기 스크린샷
```

---

## 2. 내 컴퓨터에서 바로 열어보기

`index.html`을 더블클릭해도 대부분 동작하지만, 브라우저에 따라 클립보드 복사가 막힐 수 있습니다.
아래처럼 아주 간단한 로컬 서버로 여는 것을 권장합니다.

```bash
cd symptalk
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080 접속
```

언어를 직접 고정해서 보고 싶으면 주소 뒤에 `?lang=ko`, `?lang=en`, `?lang=zh`, `?lang=es`를 붙이면 됩니다.

---

## 3. 무료로 배포하기

### 방법 A — GitHub Pages (가장 무료하고 간단)

1. GitHub에서 새 저장소(repository)를 만듭니다. (Public 권장)
2. `symptalk` 폴더 **안의 파일 전체**를 저장소 루트에 업로드합니다.
   - 웹 화면에서 Upload files → 폴더째 끌어다 놓으면 됩니다.
3. 저장소 → **Settings → Pages** 로 이동합니다.
4. *Build and deployment* 에서 **Source: Deploy from a branch**, **Branch: main / (root)** 를 선택하고 Save.
5. 1~2분 뒤 `https://아이디.github.io/저장소이름/` 주소로 접속됩니다.

### 방법 B — Netlify (드래그 앤 드롭)

1. [app.netlify.com/drop](https://app.netlify.com/drop) 에 접속합니다.
2. `symptalk` 폴더를 통째로 끌어다 놓습니다.
3. 바로 `https://랜덤이름.netlify.app` 주소가 생깁니다.
4. Site settings → Domain management 에서 원하는 이름으로 바꿀 수 있습니다.

### 방법 C — Cloudflare Pages

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload assets.
2. `symptalk` 폴더를 업로드하면 끝입니다.

> 배포 후에는 `index.html`이 아니라 **폴더 루트**를 기준으로 열리도록 올려야 합니다. (`assets/...` 경로가 그대로 유지되어야 함)

---

## 4. Google AdSense 붙이기 (수익화)

### 4-1. 게시자 ID 넣는 곳 — `assets/js/ads.js`

파일 맨 위를 아래처럼 바꾸면 광고가 실제로 나옵니다.

```js
SYMPTALK.ADS = {
  client: 'ca-pub-1234567890123456',   // ← 내 AdSense 게시자 ID
  slots: {
    start:   '1234567890',             // 시작 화면 하단 광고 단위 ID
    summary: '1234567890',             // 요약 화면 하단 광고 단위 ID
    about:   '1234567890'              // 소개 페이지 광고 단위 ID
  }
};
```

- 지금은 `ca-pub-XXXXXXXXXXXXXXXX` 로 되어 있어서 **광고 자리에 점선 안내 박스**만 보입니다. (미리보기용)
- 실제 ID를 넣으면 `adsbygoogle.js` 스크립트가 자동으로 로드되고 광고가 표시됩니다.
- 광고 단위 ID는 AdSense → **광고 → 광고 단위별** 에서 새로 만들면 확인할 수 있습니다. (숫자 10자리)

### 4-2. `ads.txt` 도 같이 바꿔 주세요

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

`pub-...` 부분만 내 게시자 ID로 바꾸면 됩니다. (사이트 루트에 있어야 함)

### 4-3. 광고가 들어가는 위치

| 위치 | 파일/화면 | 비고 |
|---|---|---|
| 시작 화면 하단 | `assets/js/app.js`의 `renderStart()` 안 `data-ad="start"` | 첫 화면 맨 아래, 콘텐츠를 가리지 않음 |
| 요약 결과 하단 | `assets/js/app.js`의 `renderSummary()` 안 `data-ad="summary"` | 요약문 아래, 버튼과 분리 |
| 소개 페이지 | `about.html`의 `id="ad-about"` | 본문 아래 |

> 광고를 넣거나 빼고 싶으면 위 `data-ad` 값을 `ads.js`의 `slots` 키와 맞춰 주세요.

입력 흐름 중간에는 **팝업·전면광고를 넣지 않았습니다.** (AdSense 정책상 권장되는 배치)

### 4-4. 승인 확률을 높이는 팁

1. **콘텐츠가 충분해야 합니다.** 소개/개인정보/약관/면책 페이지를 실제 서비스에 맞게 채워 두세요. (이미 4개 국어로 작성되어 있습니다)
2. **개인정보처리방침에 광고 쿠키 안내**가 있어야 합니다. → 이미 포함되어 있습니다.
3. 사이트를 배포한 뒤 **Search Console**에 사이트맵(`https://내도메인/sitemap.xml`)을 제출하면 검토가 빨라집니다.
4. 승인 전에는 광고 코드를 실제로 넣지 않아도 됩니다. 승인 후 `ads.js`의 ID만 바꾸면 바로 적용됩니다.
5. `ads.txt`는 배포 도메인 루트에서 `https://내도메인/ads.txt` 로 열려야 합니다.
6. 유럽(EU/EEA) 방문자가 많다면 AdSense → **개인정보 보호 및 메시지**에서 Google 인증 동의 관리 플랫폼(CMP) 메시지를 켜 두세요. (GDPR 동의 배너)
7. 애드센스 승인 전에는 `ads.js`의 ID를 바꾸지 않아도 됩니다. 승인 후 ID만 넣으면 광고가 바로 나옵니다.

---

## 5. 배포 후 바꿔야 하는 값들

| 바꿀 값 | 위치 | 설명 |
|---|---|---|
| ~~`YOUR_DOMAIN`~~ | `index.html`, `about.html`, `privacy.html`, `terms.html`, `disclaimer.html`의 `<link rel="canonical">`, `og:url` | **반영 완료** — `https://a6825333a-sudo.github.io/` |
| ~~`YOUR_DOMAIN`~~ | `robots.txt`, `sitemap.xml` | **반영 완료** — `https://a6825333a-sudo.github.io/sitemap.xml` |
| `hello@symptalk.app` | `assets/js/i18n/*.js` 안의 문의 이메일 | 실제 운영 이메일로 교체 |
| AdSense ID | `assets/js/ads.js`, `ads.txt` | 위 4번 항목 참고 |

> 커스텀 도메인을 연결하면 위 `a6825333a-sudo.github.io` 주소도 함께 바꿔 주세요.

---

## 6. 주요 기능 정리

### P0 — 부위별 독립 기록
- 앞면 13부위 / 뒷면 12부위를 동시에 선택
- 부위 탭에서 **완료(초록 체크) / 일부 기록 / 미기록** 상태를 한눈에 확인
- 부위마다 감각, 감각 비교 4쌍, 강도(0~10), 시작 시점·양상·시간대, 악화/완화 요인, 일상 영향을 따로 저장

### P1 — 인체 그림
- 실제 비율에 가까운 남녀공용 실루엣 SVG (직접 그린 path)
- 앞면은 **화면 왼쪽 = 내 오른쪽**, 뒷면은 반대로 표시하고 화면에 안내 문구 제공
- 선택 부위는 민트색, 기록 완료 부위는 더 진한 민트 + 체크 상태로 구분
- 모바일에서 누르기 쉽도록 부위 영역을 넉넉하게 구성

### P2 — 진료용 요약
- 부위별로 분리된 카드 + 작성 날짜/시각
- 의사에게 물어볼 질문 5종 추천 + 직접 입력(여러 개 추가 가능)
- **텍스트 복사**, **PNG 이미지 저장**(Canvas, 4개 국어 줄바꿈 처리), **인쇄/PDF**
- 인쇄 시 내비게이션·광고·버튼은 숨기고 진료 요약만 깔끔하게 출력
- 요약 언어를 입력 언어와 별도로 선택 가능
- 요약 카드의 **수정** 버튼으로 해당 부위 기록을 바로 고치거나, 부위를 추가·삭제 가능

### 개인정보
- 회원가입 없음, 서버 전송 없음, 저장 없음
- 언어 설정만 `localStorage`에 저장 (개인정보 아님)

---

## 7. 검증 결과 (2026-12-02, Chromium)

- 데스크톱(1280×900) / 모바일(390×844)에서 전체 흐름 직접 클릭 검증
- 4개 국어 전환: 앱 화면 · 부위명 · 감각 15종 · 비교 4쌍 · 선택지 · 질문 · 요약 · 법적 페이지 전부 확인
- 다중 부위(가슴/머리/다리) 독립 기록 및 부위 탭 완료 상태 확인
- 요약 생성 → 텍스트 복사 → PNG 다운로드 → 인쇄/PDF 저장 동작 확인
- 콘솔 에러 0건
- 미리보기: `preview/` 폴더 참고

---

## 8. 수정할 때 참고

- **감각 표현을 추가/삭제**하려면: `assets/js/data.js`의 `SENSATIONS`에 ID를 추가하고, `assets/js/i18n/ko|en|zh|es.js`의 `sensations`에 같은 ID로 이름·설명을 넣으면 됩니다.
- **부위를 추가**하려면: `data.js`의 `PARTS`에 ID/좌우 정보를 넣고, `i18n/*.js`의 `parts`에 이름을 추가한 뒤, `body-map.js`에 도형(path)을 추가하면 됩니다.
- **문구 수정**은 `assets/js/i18n/*.js`만 고치면 4개 국어가 함께 바뀝니다. (법적 페이지 본문도 같은 파일에 있습니다)
- 디자인 색상은 `assets/css/style.css` 맨 위 `:root` 변수에서 한 번에 바꿀 수 있습니다.

---

## 9. 꼭 지켜야 하는 원칙

- 이 앱은 **진단 도구가 아닙니다.** 병명 추측, 치료 권고, 위험도 판정 기능을 넣지 마세요.
- 응급 안내 문구(119/911/120/112)와 요약 하단 문구("이 요약은 환자가 직접 선택한 내용이며 진단이 아닙니다.")는 **삭제하지 마세요.**
- 증상 데이터를 서버로 보내는 기능(로그인, 저장, 분석 도구 등)을 추가하면 개인정보처리방침도 함께 고쳐야 합니다.
