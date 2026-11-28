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

## 배포

Vercel에 저장소를 연결하면 Next.js 프로젝트로 자동 인식되어 배포됩니다.
