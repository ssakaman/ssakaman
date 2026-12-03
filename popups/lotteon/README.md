# 롯데온 행사 팝업 이미지

| 시안 | 크기 | 원본 | 결과 |
|---|---|---|---|
| 모바일 | 720 × 1000 | `mobile.html` | `mobile.png` |
| PC | 1000 × 600 | `pc.html` | `pc.png` |

## 문구 바꾸기
1. `copy.js` 의 값(행사명, 기간, 혜택, 버튼 문구, 유의사항, 브랜드 색)을 수정합니다. 두 시안에 함께 반영됩니다.
2. `node render.js` 를 실행하면 `mobile.png`, `pc.png` 가 다시 만들어집니다. (Playwright 필요)
3. 브라우저에서 `mobile.html` / `pc.html` 을 바로 열어 미리볼 수도 있습니다.

현재 문구의 `OO`, `[행사명]` 은 자리표시입니다.

## 파일
- `copy.js` 문구·색 (수정하는 곳)
- `style.css` 공통 스타일, `popup.js` 문구 주입
- `fonts/` Pretendard (SIL OFL 1.1, `fonts/LICENSE.txt`)
