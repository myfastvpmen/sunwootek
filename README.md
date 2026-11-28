# SunwooTek

SUNWOOTEK 웹사이트. [Next.js](https://nextjs.org) (App Router) 기반입니다.

## 요구 사항

- Node.js 20.9 이상
- Yarn 1.x

## 스크립트

| 명령 | 설명 |
|---|---|
| `yarn dev` | 개발 서버 실행 (http://localhost:3000) |
| `yarn build` | 프로덕션 빌드 |
| `yarn start` | 빌드 결과물로 프로덕션 서버 실행 |
| `yarn lint` | ESLint 검사 |
| `yarn test` | Jest + React Testing Library 테스트 |

## 구조

한 페이지짜리 회사 소개 사이트이며 영어(`/`, 기본)와 한국어(`/ko`) 두 페이지가 있습니다. 예전 `/en` 주소는 `/`로 넘어갑니다.

```
app/
  layout.js        공통 레이아웃
  page.js          영어 홈 (/, 기본)
  ko/page.js       한국어 홈 (/ko)
  en/page.js       예전 /en 주소 → / 로 이동
  globals.css      스타일
  favicon.ico      파비콘
  manifest.js      웹 앱 매니페스트
components/
  HomePage.js      홈 화면 (언어별 내용을 받아 그림)
  Icons.js         사업영역 아이콘
lib/
  content.js       한국어/영어 문구, 이메일, 주소, 전화번호 (문구 수정은 여기서)
  asset.js         public 파일 경로 도우미
public/images/     sunwoo-tek-logo.png (로고), hangar.jpg (메인 배경), og-image.jpg (링크 공유 미리보기)
app/sitemap.js     sitemap.xml 생성 (검색엔진 등록용)
app/robots.js      robots.txt 생성
__tests__/         테스트
```

## 배포 (GitHub Pages)

`master` 브랜치에 push하면 `.github/workflows/deploy.yml`이 실행되어
린트 → 테스트 → 정적 빌드(`out/`) → GitHub Pages 배포를 순서대로 진행합니다.
Actions 탭에서 "Deploy to GitHub Pages"를 수동 실행(Run workflow)할 수도 있습니다.

- 주소: https://www.sunwootek.com (커스텀 도메인)
- 최초 1회 설정: 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택
- 하위 경로(`/sunwootek`)는 `actions/configure-pages`가 알려 주는 값으로 자동 설정됩니다.
  나중에 커스텀 도메인을 연결하면 별도 수정 없이 루트(`/`)로 빌드됩니다.
- `public/` 안의 파일을 코드에서 참조할 때는 `lib/asset.js`의 `asset('/경로')`를 써야
  하위 경로에서도 깨지지 않습니다.

로컬에서 Pages와 같은 결과물을 만들려면:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/sunwootek yarn build   # 결과물: out/
```
