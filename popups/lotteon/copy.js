/*
 * 롯데온 행사 팝업 문구 (모바일·PC 공통)
 * ------------------------------------------------------------
 * 이 파일의 값만 바꾸면 mobile.html, pc.html 두 시안에 함께 반영됩니다.
 * 바꾼 뒤 `node render.js` 를 실행하면 PNG가 다시 만들어집니다.
 * 줄바꿈이 필요하면 문자열 안에 \n 을 넣으세요.
 */
window.POPUP_COPY = {
  // 브랜드 색 (배경·강조색)
  brandColor: "#E5002B",
  brandColorDark: "#A8001F",
  accentColor: "#FFE14D",

  // 상단 작은 라벨
  eyebrow: "롯데온 단독 이벤트",

  // 행사명 (메인 타이틀)
  title: "[행사명]\n연말 빅세일",

  // 대표 혜택 한 줄 (큰 숫자 + 단위 + 설명)
  heroNumber: "OO",
  heroUnit: "%",
  heroLabel: "최대 할인",

  // 행사 기간
  period: "2026.12.OO(월) ~ 12.OO(일)",

  // 혜택 목록 (최대 3개 권장)
  benefits: [
    { value: "OO%", label: "장바구니 할인쿠폰", note: "OO,OOO원 이상 구매 시" },
    { value: "OO,OOO원", label: "엘포인트 적립", note: "행사 상품 구매 시" },
    { value: "무료배송", label: "전 상품 무료배송", note: "기간 내 주문 건" }
  ],

  // 버튼 문구
  cta: "지금 혜택 받기",

  // 하단 유의사항
  footnote: "※ 쿠폰은 ID당 1회 사용 가능하며, 자세한 내용은 행사 페이지를 확인해 주세요."
};
