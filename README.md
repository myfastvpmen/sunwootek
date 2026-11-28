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
  layout.js         루트 레이아웃, 메타데이터 (title, lang="ko")
  page.js           메인 페이지
  page.module.css   메인 페이지 스타일
  globals.css       전역 스타일
  manifest.js       웹 앱 매니페스트 (/manifest.webmanifest)
public/             정적 파일 (favicon, 아이콘, logo.svg, robots.txt)
__tests__/          테스트
```

## 배포

Vercel에 저장소를 연결하면 Next.js 프로젝트로 자동 인식되어 배포됩니다.
