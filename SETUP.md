# Fire Guard - 설치 및 설정 가이드

이 문서는 Fire Guard 프로젝트의 초기 설정을 위한 단계별 가이드입니다.

## 목차

1. [시스템 요구사항](#시스템-요구사항)
2. [프로젝트 설정](#프로젝트-설정)
3. [데이터베이스 설정](#데이터베이스-설정)
4. [환경 변수 설정](#환경-변수-설정)
5. [개발 서버 실행](#개발-서버-실행)
6. [문제 해결](#문제-해결)

## 시스템 요구사항

다음 소프트웨어가 설치되어 있어야 합니다:

- **Node.js**: 18.0.0 이상
- **npm**: 9.0.0 이상
- **Docker**: 최신 버전 (선택사항, 로컬 데이터베이스용)
- **Docker Compose**: 최신 버전 (선택사항)

### Node.js 버전 확인

```bash
node --version  # v18.0.0 이상
npm --version   # 9.0.0 이상
```

## 프로젝트 설정

### 1. 의존성 설치

프로젝트 디렉토리에서 다음 명령을 실행하세요:

```bash
cd /home/blackpc/06_app-fire-guard/fire-guard
npm install
```

설치되는 주요 패키지:
- Next.js 14
- React 18
- TypeScript
- Prisma
- NextAuth.js
- Tailwind CSS
- shadcn/ui 컴포넌트
- TanStack Query
- Zustand

### 2. 환경 변수 설정

`.env` 파일이 이미 생성되어 있습니다. 필요에 따라 수정하세요:

```bash
# .env 파일 확인
cat .env

# 보안 키 생성 (NEXTAUTH_SECRET)
openssl rand -base64 32
```

생성된 키를 `.env` 파일의 `NEXTAUTH_SECRET` 값으로 복사하세요.

## 데이터베이스 설정

### 옵션 1: Docker 사용 (권장)

1. **Docker Compose 실행**

```bash
docker-compose up -d
```

이 명령은 다음 서비스를 시작합니다:
- MariaDB (포트 3306)
- phpMyAdmin (포트 8080)
- Redis (포트 6379)

2. **서비스 상태 확인**

```bash
docker-compose ps
```

3. **phpMyAdmin 접속**

브라우저에서 http://localhost:8080 접속
- 서버: mariadb
- 사용자: root
- 비밀번호: password

### 옵션 2: 기존 MariaDB/MySQL 사용

`.env` 파일의 `DATABASE_URL`을 수정하세요:

```env
DATABASE_URL="mysql://username:password@localhost:3306/fireguard"
```

## Prisma 설정

### 1. Prisma 클라이언트 생성

```bash
npm run db:generate
```

### 2. 데이터베이스 스키마 적용

**개발 환경** (마이그레이션 없이 빠른 프로토타이핑):
```bash
npm run db:push
```

**프로덕션 환경** (마이그레이션 생성):
```bash
npm run db:migrate
```

### 3. 시드 데이터 입력

테스트용 사용자 및 데이터를 생성합니다:

```bash
npm run db:seed
```

생성되는 테스트 계정:
- **관리자**: admin@fireguard.com / admin123
- **매니저**: manager@fireguard.com / manager123
- **사용자**: user@fireguard.com / user123

### 4. Prisma Studio 실행 (선택사항)

데이터베이스를 GUI로 관리하려면:

```bash
npm run db:studio
```

브라우저에서 http://localhost:5555 접속

## 개발 서버 실행

### 1. 개발 모드 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

### 2. 빌드 테스트

프로덕션 빌드를 테스트하려면:

```bash
npm run build
npm run start
```

## 코드 품질 검사

### ESLint 실행

```bash
npm run lint        # 린트 검사
npm run lint:fix    # 자동 수정
```

### Prettier 실행

```bash
npm run format:check  # 포맷 검사
npm run format        # 자동 포맷팅
```

### TypeScript 타입 검사

```bash
npm run type-check
```

## shadcn/ui 컴포넌트 추가

필요한 UI 컴포넌트를 추가하려면:

```bash
# 예시: Input 컴포넌트 추가
npx shadcn-ui@latest add input

# 예시: Dialog 컴포넌트 추가
npx shadcn-ui@latest add dialog

# 예시: Table 컴포넌트 추가
npx shadcn-ui@latest add table
```

사용 가능한 컴포넌트 목록: https://ui.shadcn.com/docs/components

## VSCode 설정

프로젝트에는 다음 VSCode 설정이 포함되어 있습니다:

### 권장 확장 프로그램

`.vscode/extensions.json`에 정의된 확장 프로그램을 설치하세요:
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- Prisma
- TypeScript

VSCode에서 자동으로 설치를 권장합니다.

### 자동 포맷팅

파일 저장 시 자동으로 포맷팅이 적용됩니다.

## 문제 해결

### 데이터베이스 연결 오류

```bash
# Docker 컨테이너 상태 확인
docker-compose ps

# Docker 컨테이너 로그 확인
docker-compose logs mariadb

# Docker 컨테이너 재시작
docker-compose restart mariadb
```

### Prisma 클라이언트 오류

```bash
# Prisma 클라이언트 재생성
rm -rf node_modules/.prisma
npm run db:generate
```

### 포트 충돌

```bash
# 3000번 포트를 사용 중인 프로세스 확인 (Linux/Mac)
lsof -i :3000

# 프로세스 종료
kill -9 <PID>
```

### node_modules 재설치

```bash
# 의존성 완전 재설치
rm -rf node_modules package-lock.json
npm install
```

### 캐시 정리

```bash
# Next.js 캐시 정리
rm -rf .next

# 전체 빌드 재실행
npm run build
```

## 다음 단계

1. **인증 테스트**
   - http://localhost:3000/api/auth/signin 접속
   - 시드 데이터로 생성된 계정으로 로그인

2. **API 개발**
   - `src/app/api/` 디렉토리에 API 라우트 추가
   - Prisma를 사용한 데이터베이스 작업

3. **페이지 개발**
   - `src/app/` 디렉토리에 새 페이지 추가
   - App Router 패턴 활용

4. **컴포넌트 개발**
   - `src/components/` 디렉토리에 재사용 가능한 컴포넌트 추가
   - shadcn/ui 컴포넌트 활용

## 추가 리소스

- [Next.js 문서](https://nextjs.org/docs)
- [Prisma 문서](https://www.prisma.io/docs)
- [NextAuth.js 문서](https://next-auth.js.org/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com/)
- [TanStack Query 문서](https://tanstack.com/query)

## 지원

문제가 발생하면:
1. 이 문서의 [문제 해결](#문제-해결) 섹션 확인
2. GitHub Issues 생성
3. 개발팀에 문의

---

설정이 완료되었습니다! 즐거운 개발 되세요! 🚀
