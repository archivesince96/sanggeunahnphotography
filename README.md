# 사진 포트폴리오 사이트

## 파일 구성
| 파일 | 역할 |
|---|---|
| `photos.js` | **이 파일만 고치면 됩니다.** 사이트 이름, About 소개글, 주제(시리즈) 목록 |
| `photos/<주제>/` | 주제별 사진 폴더 |
| `index.html`, `style.css`, `script.js` | 사이트 화면 (건드릴 필요 없음) |

## 사이트 구조
- **첫 화면 (Works)**: 주제마다 대표 썸네일 하나, 그 위에 제목
- **주제 페이지**: 왼쪽에 제목·연도·설명, 오른쪽에 그 주제의 사진들 → 누르면 크게 보기
- **About**: 소개글과 연락처

## 주제(시리즈) 추가하는 법
1. `photos` 안에 주제용 폴더를 만듭니다. 이름은 영문 소문자·숫자·`-`만. 예: `photos/night-seoul/`
2. 그 폴더에 사진(jpg/png/webp)을 넣습니다. 파일 이름도 영문·숫자로. 예: `01.jpg`, `02.jpg` …
   - 웹용으로 긴 변 2000px 정도, 1장당 1MB 이하로 줄이면 빨리 열립니다.
3. `photos.js`의 `SERIES` 목록에 한 덩어리를 추가합니다.
   ```js
   {
     slug: "night-seoul",              // 폴더 이름과 같게
     title: "서울의 밤",
     year: "2026",
     description: "을지로와 종로의 밤거리를 1년간 기록한 작업입니다.",
     cover: "03.jpg",                  // 첫 화면 대표 썸네일
     photos: ["01.jpg", "02.jpg", "03.jpg", { file: "04.jpg", caption: "을지로 3가" }],
   },
   ```
4. 샘플 주제 3개(`sample-sea`, `sample-city`, `sample-people`)는 목록과 폴더 모두 지웁니다.

> 대표 썸네일은 세로로 긴 비율(2:3)로 잘려 보이니, 주인공이 가운데 있는 사진을 고르면 좋습니다.

## GitHub Pages로 공개하기 (최초 1회)
1. https://github.com 에서 계정을 만듭니다.
2. 오른쪽 위 **+ → New repository**
   - Repository name: `내아이디.github.io` (예: 아이디가 `joephoto`면 `joephoto.github.io`)
   - **Public** 선택 → Create repository
3. 새 저장소 화면에서 **uploading an existing file** 링크를 누르고,
   이 폴더 안의 파일들(`index.html`, `style.css`, `script.js`, `photos.js`, `photos` 폴더)을 끌어다 놓은 뒤 **Commit changes**.
4. 1~2분 뒤 `https://내아이디.github.io` 로 누구나 접속할 수 있습니다.
   (안 열리면 저장소의 **Settings → Pages**에서 Branch가 `main` / `/(root)`인지 확인)

## 사진 추가·수정할 때
저장소 페이지에서 `photos` 폴더 → **Add file → Upload files**로 사진을 올리고,
`photos.js`를 열어 연필(✏️) 버튼으로 목록을 고친 뒤 **Commit changes** 하면 1~2분 안에 반영됩니다.

> 주의: 공개 저장소이므로 올린 사진 원본은 누구나 내려받을 수 있습니다.
