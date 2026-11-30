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
  name: "SanggeunAhn photography.com",                     // 사이트 이름 (왼쪽 위)
  about:                                // About 페이지 소개글 (줄바꿈은 \n)
    "Archived since 2020.\n Currently in Seoul.",
  email: "asg7924@pigeon.co.kr",                            // 연락 이메일 (비워두면 표시 안 함)
  instagram: "",                        // 인스타그램 아이디 (비워두면 표시 안 함)
};

const SERIES = [
  {
    slug: "seoul-boundary",
    title: "서울-경계",
    year: "2026",
    description: "변화하는 계절의 경계, 빛과 그림자의 경계, 안과 밖의 경계, 표층적인 것 너머, 변화하는 모든 것들의 경계를 주목하려고 합니다.",
    cover: "KakaoTalk_261123_203105.jpeg",
    photos: ["KakaoTalk_261123_203105.jpeg", "1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"],
  },
];
