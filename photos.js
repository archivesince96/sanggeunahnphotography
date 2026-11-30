// ============================================================
//  여기만 고치면 됩니다!
//
//  ▸ 주제(시리즈) 하나 = SERIES 목록의 { ... } 한 덩어리
//  ▸ 사진 파일은 photos/<slug>/ 폴더에 넣으세요.
//       예) slug가 "seaside"면 → photos/seaside/01.jpg
//
//     slug        : 주소에 쓰일 영문 이름 (영문 소문자, 숫자, - 만)
//     title       : 주제 제목
//     year        : 연도 (없으면 비워두세요)
//     description : 주제 설명 (줄바꿈은 \n)
//     cover       : 첫 화면 대표 썸네일로 쓸 사진 파일 이름
//     photos      : 사진 목록 — 파일 이름만 적거나,
//                   { file: "01.jpg", caption: "설명" } 처럼 설명을 붙여도 됩니다.
//
//  ▸ 첫 화면에는 SERIES에 적은 순서대로 나옵니다.
// ============================================================

const SITE = {
  name: "MY NAME",                     // 사이트 이름 (왼쪽 위)
  about:                                // About 페이지 소개글 (줄바꿈은 \n)
    "사진가 소개를 여기에 적어주세요.\n작업하는 주제, 활동 지역, 전시 이력 등을 간단히 적으면 좋습니다.",
  email: "",                            // 연락 이메일 (비워두면 표시 안 함)
  instagram: "",                        // 인스타그램 아이디 (비워두면 표시 안 함)
};

const SERIES = [
  {
    slug: "sample-sea",
    title: "샘플 시리즈 — 바다",
    year: "2026",
    description:
      "샘플 설명입니다. 이 시리즈가 무엇을 담고 있는지, 언제·어디서 찍었는지 두세 문장으로 적어주세요.",
    cover: "01.svg",
    photos: ["01.svg", "02.svg", "03.svg", "04.svg", "05.svg", "06.svg"],
  },
  {
    slug: "sample-city",
    title: "샘플 시리즈 — 도시",
    year: "2025",
    description: "샘플 설명입니다. 내 사진과 설명으로 바꿔주세요.",
    cover: "01.svg",
    photos: [
      { file: "01.svg", caption: "사진마다 짧은 설명을 붙일 수도 있습니다." },
      "02.svg", "03.svg", "04.svg", "05.svg",
    ],
  },
  {
    slug: "sample-people",
    title: "샘플 시리즈 — 사람",
    year: "2024",
    description: "샘플 설명입니다.",
    cover: "01.svg",
    photos: ["01.svg", "02.svg", "03.svg", "04.svg"],
  },
  {
    slug: "seoul-boundary",
    title: "서울-경계",
    year: "2026",
    description: "변화하는 계절의 경계, 변화하는 사람 마음의 경계, 안과 밖의 경계 속의 시선을 저는 주목합니다.",
    cover: "KakaoTalk_261123_203105.jpeg",
    photos: ["KakaoTalk_261123_203105.jpeg"],
  },
];
