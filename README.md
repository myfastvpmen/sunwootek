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

```
app/
  layout.js           공통 레이아웃 (헤더, 푸터, 메타데이터)
  page.js             Home
  about/page.js       About
  services/page.js    Services
  contact/page.js     Contact (지도 포함)
  globals.css         전역 스타일, 공통 타이포그래피
  manifest.js         웹 앱 매니페스트 (/manifest.webmanifest)
components/           SiteHeader, SiteFooter, SplitSection, ContactSection
lib/site.js           사이트 이름, 메뉴, 연락처 정보 (여기만 고치면 전체 반영)
public/images/        로고, 사진
__tests__/            테스트
```

콘텐츠는 기존 Wix 사이트(www.sunwootek.com)에서 옮겨 왔습니다.
폰트는 Work Sans(제목)와 Figtree(본문)를 `@fontsource`로 자체 호스팅합니다.

## 배포 (GitHub Pages)

`master` 브랜치에 push하면 `.github/workflows/deploy.yml`이 실행되어
린트 → 테스트 → 정적 빌드(`out/`) → GitHub Pages 배포를 순서대로 진행합니다.
Actions 탭에서 "Deploy to GitHub Pages"를 수동 실행(Run workflow)할 수도 있습니다.

- 주소: https://myfastvpmen.github.io/sunwootek/
- 최초 1회 설정: 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 선택
- 하위 경로(`/sunwootek`)는 `actions/configure-pages`가 알려 주는 값으로 자동 설정됩니다.
  나중에 커스텀 도메인을 연결하면 별도 수정 없이 루트(`/`)로 빌드됩니다.
- `public/` 안의 파일을 코드에서 참조할 때는 `lib/asset.js`의 `asset('/경로')`를 써야
  하위 경로에서도 깨지지 않습니다.

로컬에서 Pages와 같은 결과물을 만들려면:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/sunwootek yarn build   # 결과물: out/
```
