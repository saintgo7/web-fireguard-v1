# Fire Guard - 소방점검 관리 시스템

Fire Guard는 소방시설 점검, 유지보수, 보고서 작성을 하나로 통합한 스마트 소방점검 관리 시스템입니다.

## 주요 기능

- **시설 관리**: 소방시설 정보를 체계적으로 관리하고 추적
- **점검 스케줄링**: 정기점검 일정을 자동으로 관리하고 알림
- **보고서 자동화**: 점검 결과 기반 전문 보고서 자동 생성
- **팀 협업**: 점검자, 관리자, 고객 협업 환경
- **데이터 분석**: 점검 데이터 분석 및 인사이트 제공
- **실시간 알림**: 중요 이벤트 및 일정 실시간 알림

## 기술 스택

### Frontend
- **Next.js 14**: React 기반 풀스택 프레임워크
- **TypeScript**: 타입 안정성을 위한 정적 타입 언어
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크
- **shadcn/ui**: 고품질 React 컴포넌트 라이브러리

### Backend & Database
- **Prisma**: 차세대 ORM
- **MariaDB**: 오픈소스 관계형 데이터베이스
- **NextAuth.js**: 인증 솔루션

### State Management & Data Fetching
- **Zustand**: 경량 상태 관리 라이브러리
- **TanStack Query (React Query)**: 강력한 서버 상태 관리

### Form & Validation
- **React Hook Form**: 성능 최적화된 폼 관리
- **Zod**: TypeScript 우선 스키마 검증

## 시작하기

### 필수 요구사항

- Node.js 18.0.0 이상
- npm 9.0.0 이상
- Docker & Docker Compose (로컬 개발용)

### 설치

1. **저장소 클론**
```bash
git clone <repository-url>
cd fire-guard
```

2. **의존성 설치**
```bash
npm install
```

3. **환경 변수 설정**
```bash
cp .env.example .env
```

`.env` 파일을 열어 필요한 환경 변수를 설정하세요:
```env
DATABASE_URL="mysql://root:password@localhost:3306/fireguard"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

NEXTAUTH_SECRET 생성:
```bash
openssl rand -base64 32
```

4. **Docker로 MariaDB 실행**
```bash
docker-compose up -d
```

5. **데이터베이스 마이그레이션**
```bash
npm run db:push
# 또는
npm run db:migrate
```

6. **개발 서버 실행**
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

## 개발 명령어

### 개발 서버
```bash
npm run dev          # 개발 서버 실행
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버 실행
```

### 코드 품질
```bash
npm run lint         # ESLint 실행
npm run lint:fix     # ESLint 자동 수정
npm run format       # Prettier 포맷팅
npm run format:check # Prettier 검사
npm run type-check   # TypeScript 타입 검사
```

### 데이터베이스
```bash
npm run db:generate  # Prisma 클라이언트 생성
npm run db:push      # 스키마를 데이터베이스에 푸시 (개발용)
npm run db:migrate   # 마이그레이션 실행
npm run db:studio    # Prisma Studio 실행 (데이터베이스 GUI)
npm run db:seed      # 시드 데이터 실행
```

## 프로젝트 구조

```
fire-guard/
├── prisma/              # Prisma 스키마 및 마이그레이션
├── public/              # 정적 파일
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── layout.tsx  # 루트 레이아웃
│   │   ├── page.tsx    # 홈페이지
│   │   └── globals.css # 전역 스타일
│   ├── components/     # React 컴포넌트
│   │   ├── ui/         # UI 컴포넌트 (shadcn/ui)
│   │   └── providers.tsx
│   ├── hooks/          # 커스텀 React 훅
│   ├── lib/            # 유틸리티 및 설정
│   │   ├── auth.ts     # NextAuth 설정
│   │   ├── db.ts       # Prisma 클라이언트
│   │   └── utils.ts    # 유틸리티 함수
│   ├── types/          # TypeScript 타입 정의
│   └── config/         # 설정 파일
├── .env.example        # 환경 변수 예제
├── docker-compose.yml  # Docker Compose 설정
├── next.config.js      # Next.js 설정
├── tailwind.config.ts  # Tailwind CSS 설정
├── tsconfig.json       # TypeScript 설정
└── package.json        # 프로젝트 의존성
```

## 데이터베이스 스키마

Prisma 스키마는 `prisma/schema.prisma` 파일에 정의되어 있습니다. 스키마 변경 후:

```bash
# 개발 환경
npm run db:push

# 프로덕션 환경
npm run db:migrate
```

## 환경 변수

주요 환경 변수:

| 변수 | 설명 | 필수 |
|------|------|------|
| `DATABASE_URL` | MariaDB 연결 문자열 | ✅ |
| `NEXTAUTH_URL` | 애플리케이션 URL | ✅ |
| `NEXTAUTH_SECRET` | NextAuth 시크릿 키 | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth 클라이언트 ID | ❌ |
| `GOOGLE_CLIENT_SECRET` | Google OAuth 클라이언트 시크릿 | ❌ |
| `NAVER_CLIENT_ID` | Naver OAuth 클라이언트 ID | ❌ |
| `NAVER_CLIENT_SECRET` | Naver OAuth 클라이언트 시크릿 | ❌ |

전체 환경 변수는 `.env.example` 파일을 참고하세요.

## Docker 환경

### 서비스 시작
```bash
docker-compose up -d
```

### 서비스 중지
```bash
docker-compose down
```

### 로그 확인
```bash
docker-compose logs -f
```

### 포함된 서비스
- **MariaDB**: 포트 3306
- **phpMyAdmin**: 포트 8080 (http://localhost:8080)
- **Redis**: 포트 6379 (캐싱 및 세션 관리)

## 인증

NextAuth.js를 사용한 인증 시스템:

- **자격 증명 기반 로그인** (이메일/비밀번호)
- **OAuth 제공자** (Google, Naver, Kakao)
- **세션 관리**
- **역할 기반 접근 제어** (RBAC)

## API Routes

API 라우트는 `src/app/api/` 디렉토리에 생성됩니다.

예시:
```typescript
// src/app/api/hello/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello, World!' });
}
```

## 컴포넌트 추가

shadcn/ui 컴포넌트 추가:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
```

## 배포

### Vercel 배포
```bash
npm run build
vercel --prod
```

### Docker 배포
```bash
docker build -t fire-guard .
docker run -p 3000:3000 fire-guard
```

## 성능 최적화

- **이미지 최적화**: Next.js Image 컴포넌트 사용
- **코드 분할**: 동적 import 활용
- **캐싱**: React Query 및 Redis 활용
- **번들 최적화**: 자동 트리 쉐이킹

## 보안

- **HTTPS 강제**: 프로덕션 환경에서 HTTPS 사용
- **환경 변수**: 민감한 정보는 환경 변수로 관리
- **SQL Injection 방지**: Prisma ORM 사용
- **XSS 방지**: React의 자동 이스케이핑
- **CSRF 방지**: NextAuth.js 내장 CSRF 토큰

## 테스트

```bash
npm run test          # 테스트 실행
npm run test:watch    # 테스트 감시 모드
npm run test:coverage # 커버리지 리포트
```

## 문제 해결

### 데이터베이스 연결 실패
1. Docker 컨테이너가 실행 중인지 확인: `docker-compose ps`
2. DATABASE_URL이 올바른지 확인
3. MariaDB 로그 확인: `docker-compose logs mariadb`

### Prisma 클라이언트 오류
```bash
npm run db:generate
```

### 포트 충돌
`.env` 파일에서 포트 번호를 변경하거나, 기존 프로세스를 종료하세요.

## 기여

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 지원

문제가 발생하거나 질문이 있으시면:
- GitHub Issues를 통해 문의
- 이메일: support@fireguard.com

## 로드맵

- [ ] 모바일 앱 개발
- [ ] AI 기반 점검 자동화
- [ ] 다국어 지원
- [ ] 고급 분석 대시보드
- [ ] API 문서 자동 생성

## 감사의 글

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Prisma](https://www.prisma.io/)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ by Fire Guard Team
