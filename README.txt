사단법인 디티에스행복들고나 · 경계선지능 전 생애 통합 플랫폼 (PWA)
================================================================
버전: v1.1.0 · 2026-12-29
배포 주소: https://rlatndhkss79-commits.github.io/dtshappy-platform/

■ 무엇인가요
  경계선지능(느린학습자) 아동·청소년·청년과 가족, 교사, 기업·지자체를 위한 무료 정적 웹앱(PWA)입니다.
  인터넷만 있으면 누구나 열 수 있고, 스마트폰 홈 화면에 앱처럼 설치(오프라인 캐시)할 수 있습니다.
  외부 라이브러리·외부 글꼴·서버가 필요 없는 단일 index.html 구조입니다.

■ 구성 파일
  index.html               화면·스타일·동작 전체 (자체 완결형 단일 파일)
  manifest.webmanifest     앱 이름·아이콘·바로가기(shortcuts) 정보
  sw.js                    서비스 워커 (오프라인 캐시. 내용 변경 시 CACHE_NAME 버전을 올려 주세요)
  icon-192.png             앱 아이콘 192
  icon-512.png             앱 아이콘 512
  icon-maskable-512.png    마스커블 아이콘 512 (안드로이드 적응형)
  apple-touch-icon-180.png 아이폰 홈 화면 아이콘 180
  favicon-192.png          파비콘
  og-image.png             공유 미리보기 이미지 1200×630
  robots.txt / sitemap.xml 검색엔진 안내
  .nojekyll                GitHub Pages에서 Jekyll 처리 건너뛰기 (삭제하지 마세요)
  README.txt               이 문서
  qa_platform_*.png        모바일·데스크톱 QA 스크린샷 3장

■ v1.1.0 변경 (2026-12-29)
  · 공식 브랜드 문구 반영 — 「국내 최초 경계선지능(느린학습자) 전문 비영리 사단법인 디티에스행복들고나」
    (히어로 · meta description · og/twitter description)
  · 사실 오류 교정 — 「전국 156개 지자체·16개 교육청 보급」은 BIF-S 보급이 아니라 법인 조례 모니터링
    (2026.12) 기준 조례 수이므로, BIF-S 소개와 조례 현황을 분리해 표기했습니다.
  · 「마음닿는 말」 브랜드명 반영 — 『예술로 해바라기』 큰글씨 모드 이름과 저작권 표기
  · 아직 공개 승인 전인 「마음닿는 말 바꾸기(#easyconv)」·「정서안정 클래식 처방전(#classic)」 코너와
    portal.html 링크는 이번 배포본에 넣지 않았습니다.

■ 화면 구성 (5개 모듈)
  1. 시네마틱 히어로 & 스크롤 스토리 — 해바라기 밭 캔버스 애니메이션, 스크롤 등장, 숫자 카운터
     (943명 · 12년 연속 · 4대 축 · 25차시), 📱 앱 설치 / 무료 자가체크 시작 버튼
  2. 가정용 간편 선별 체크 — 10문항(5개 영역 × 2문항), 0~30점 참고 점수, 오각형 레이더 차트,
     영역별 막대, 먼저 살펴볼 곳 안내, 상담·입학 안내 연결
     ※ 비의료·참고용 안내 체험입니다. 공식 BIF-S 선별검사가 아니며, 응답은 전송·저장되지 않습니다.
  3. 『예술로 해바라기』 체험관 — 뿌리 내리기 / 줄기 세우기 / 꽃 피우기 탭,
     쉬운 글 · 큰글씨 모드 토글, 🔊 음성 읽어 주기(speechSynthesis, ko-KR)
  4. 전 생애 4대 기관 & 전국 지원 허브 — 천천히자람센터(아동) → 예룸·예하예술학교(청소년)
     → 유센터·아트팜(청년) → 밈센터(평생), 가로지르는 세 가지 도구(BIF-S · 예술로 해바라기 · 토요통섭),
     뉴스룸(https://dtshappy-newsroom.netlify.app/) · 1지역 1후원 릴레이(https://dtshappy-relay.netlify.app/)
     · 공식 홈페이지(https://www.dtshappy.org) 바로가기
  5. 기업 ESG · 지자체 파트너십 — 협력 카드 3종, 주요 지표, 연락처·문의 문구(복사 버튼)

■ 꼭 지켜 주세요
  · 자가체크 화면에는 "비의료 · 참고용 / 공식 BIF-S 검사 아님 / 전송·저장 없음" 문구가 들어 있습니다.
    문구를 지우거나 표현을 바꾸지 마세요.
  · 확인되지 않은 수상 명칭, 대학 진학률 강조 문구, 댄스시어터샤하르 홍보는 넣지 않았습니다. 추가하지 마세요.
  · 색은 웜 페이퍼(#FAF8F3) · 먹색(#1F2421) · 포레스트 그린(#234E3F) · 앤틱 골드(#B8864B)만 씁니다.
    남색·주황색 계열은 쓰지 않습니다.
  · 화면의 문구·이미지·구성에는 복사·우클릭·드래그 방지 스크립트와 저작권 표시가 들어 있습니다
    (입력칸·문의 문구 영역은 복사 가능).

■ GitHub Pages에 처음 올리기 (저장소는 아직 없음 — 2026-12-26 확인)
  GitHub에서 rlatndhkss79-commits 계정에 공개 저장소 dtshappy-platform 을 만든 뒤, 이 폴더에서:

    cd work/dtshappy-platform-pwa
    git init -b main
    git add .
    git commit -m "사단법인 디티에스행복들고나 · 경계선지능 통합 플랫폼 PWA v1.0.0"
    git remote add origin https://github.com/rlatndhkss79-commits/dtshappy-platform.git
    git push -u origin main

  그다음 저장소 Settings → Pages → Source: Deploy from a branch → main / (root) 로 저장하면
  1~2분 안에 https://rlatndhkss79-commits.github.io/dtshappy-platform/ 이 열립니다.
  (명령줄로 한 번에:
     gh repo create rlatndhkss79-commits/dtshappy-platform --public --source=. --push
     gh api -X POST repos/rlatndhkss79-commits/dtshappy-platform/pages -f "source[branch]=main" -f "source[path]=/")

  모든 경로가 상대 경로(./)라서 하위 주소(/dtshappy-platform/)에서도 그대로 동작합니다.

■ 고칠 때
  1) index.html 을 고칩니다. (화면 문구는 HTML 안, 체크 문항은 <script> 안 QS 배열, 영역 안내는 DOMAINS 배열)
  2) sw.js 의 CACHE_NAME 끝 버전을 올립니다. (예: dtshappy-platform-v1.0.1-2026-12-27)
  3) commit → push. GitHub Pages가 자동으로 다시 배포합니다.
  4) 휴대폰에서 이미 설치한 앱은 한두 번 열면 새 버전으로 바뀝니다.

■ 문의
  사단법인 디티에스행복들고나 · 02-936-7259 · rlatndhkss@dtshappy.org · https://www.dtshappy.org
  지정기부금단체 · 사업자등록번호 217-82-06670
  © 사단법인 디티에스행복들고나 · 무단 복제 및 상업적 도용 금지
