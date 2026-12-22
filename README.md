# 엘땅고 강남본점 전채널 주간 마케팅 성과

엘땅고 강남본점(강남탱고학원)의 주간 마케팅 성과를 한 장에 모은 정적 GitHub Pages 리포트입니다.
가온자리한의원 주간 리포트(`gaonjari-marketing`)의 주차 탭·구성 톤을 벤치마크해 새로 만들었습니다.

- 라이브: `https://fishlove0419-ux.github.io/Fish/?w=2026-12-20` (GitHub Pages는 `gh-pages` 브랜치 루트에서 게시)
- 주차 선택: `?w=YYYY-MM-DD` (일요일 날짜). 값이 없거나 없는 주차면 가장 최신 주차를 보여 줍니다.
- 구성: ① 반응 상위 3편 · ② 채널 한눈에 · ③ 채널별 상세 · ④ 미확인 항목 · ⑤ 이번 주 관찰과 다음 주 · ⑥ 확인된 예약·예정 + 맨 아래 **원본 데이터 검산(시트 합계·공란 경고)**

## 파일

```
index.html        페이지 골격 (주차 탭, #week 컨테이너, 푸터)
styles.css        딥그린 + 골드 에디토리얼 스타일 (모바일 390px ~ 데스크톱 반응형)
app.js            data/weeks.json을 읽어 주차 탭·본문을 렌더링
data/weeks.json   주차별 리포트 데이터 (새 주차는 여기에 객체 하나만 추가)
deploy.sh         (저장소가 준비된 뒤) push + GitHub Pages 활성화 스크립트
preview.sh        로컬 미리보기(python http.server) 스크립트
.nojekyll         GitHub Pages Jekyll 처리 생략
```

## 매주 일요일 데이터 추가하는 방법 (한 줄)

`data/weeks.json`의 `"weeks"` 배열 **맨 앞**에 지난주 객체를 복사해 `id`(그 주 일요일 `YYYY-MM-DD`)·`label`·`range`·`title`·수치·문안만 바꿔 넣고 `./deploy.sh`를 실행하거나 `git add/commit/push` 후 `git push -f origin main:gh-pages` 하면, `?w=YYYY-MM-DD` 탭이 자동으로 생기고 첫 화면(`?w=` 없음)이 새 주차로 바뀝니다.

주의해서 지킬 것:
- **개인정보 금지**: 수강생·신청자·리드의 실명, 전화번호, 이메일, 주민번호, 계좌/카드, 비공개 시트 ID·원문·내부 폼 링크를 넣지 않습니다. 집계 건수·금액, 공개 콘텐츠 제목/URL, 채널 지표, 익명 검산 경고만 넣습니다.
- **수치 사실 원칙**: 확인하지 못한 지표는 지어내지 말고 ④ 미확인 항목에 까닭과 함께 둡니다.
- **기재 기준**: 탱고 경력 24년차(2002~) · 2026년 기준 17년(2027년부터 18년) · 일반 원데이 3만 원 / 땅게라 3만 5천 원 · 원데이 후 당일 정규반 등록 시 1만 원 할인, 리뷰 남기면 1만 원 추가 할인(첫 4주 9만 원 → 리뷰 시 8만 원) · 초급 정규반 4주 10만 원(수 19:00 · 일 17:00 · 월 11:30 낮반) · 수업 50분(시니어 클리닉만 75분) · 대외 연락처는 안심번호 `0507-1404-9899`만.

## 배포

```bash
cd eltango-marketing
./deploy.sh          # main에 push + gh-pages 브랜치로 Pages 게시까지 수행
```

배포 대상은 공개 저장소 `fishlove0419-ux/Fish`입니다. Pickle GitHub 연결에는 Pages 설정 API 권한이 없어(`Resource not accessible by integration`) Pages를 API로 켤 수 없으므로, 저장소에 `gh-pages` 브랜치를 푸시하면 GitHub이 그 브랜치 루트를 Pages 소스로 자동 설정합니다(2026-12-20 확인). `deploy.sh`가 `main`과 `gh-pages`를 함께 푸시하며, `gh-pages`는 항상 `main`을 그대로 가리킵니다.

## 개인정보·검색 차단

- `<meta name="robots" content="noindex,nofollow">` 로 검색엔진 수집을 막았습니다.
- 페이지에는 집계 건수·금액과 공개 콘텐츠 정보만 싣고, 수강생·리드 실명·연락처·이메일·계좌 정보·비공개 시트 ID는 넣지 않았습니다.
