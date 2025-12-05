# Fire Guard - 빠른 시작 가이드

## 5분 안에 시작하기

### 1단계: 의존성 설치 (1분)
```bash
cd /home/blackpc/06_app-fire-guard/fire-guard
npm install
```

### 2단계: 환경 변수 설정 (1분)
```bash
# NEXTAUTH_SECRET 생성
openssl rand -base64 32

# 생성된 키를 .env 파일의 NEXTAUTH_SECRET에 복사
nano .env
```

### 3단계: 데이터베이스 시작 (1분)
```bash
# Docker로 MariaDB 실행
docker-compose up -d

# 서비스 확인
docker-compose ps
```

### 4단계: 데이터베이스 설정 (1분)
```bash
# Prisma 스키마 적용
npm run db:push

# 테스트 데이터 생성
npm run db:seed
```

### 5단계: 개발 서버 실행 (1분)
```bash
npm run dev
```

## 접속하기

### 웹 애플리케이션
- **URL**: http://localhost:3000
- **로그인 페이지**: http://localhost:3000/auth/signin

### 테스트 계정
| 역할 | 이메일 | 비밀번호 |
|------|--------|----------|
| 관리자 | admin@fireguard.com | admin123 |
| 매니저 | manager@fireguard.com | manager123 |
| 사용자 | user@fireguard.com | user123 |

### 관리 도구
- **phpMyAdmin**: http://localhost:8080
  - 서버: mariadb
  - 사용자: root
  - 비밀번호: password

- **Prisma Studio**:
  ```bash
  npm run db:studio
  ```
  http://localhost:5555

## 문제 해결

### "포트가 이미 사용 중입니다"
```bash
# 3000번 포트 사용 중인 프로세스 종료
lsof -i :3000
kill -9 <PID>
```

### "데이터베이스 연결 실패"
```bash
# Docker 컨테이너 상태 확인
docker-compose ps

# 컨테이너 재시작
docker-compose restart mariadb
```

### "Prisma 클라이언트 오류"
```bash
npm run db:generate
```

## 다음 단계

1. ✅ 프로젝트 구조 파악하기
2. ✅ README.md 읽기
3. ✅ SETUP.md 상세 가이드 확인
4. ✅ 샘플 페이지 수정해보기
5. ✅ API 라우트 추가해보기

## 유용한 명령어

```bash
# 개발
npm run dev              # 개발 서버
npm run build            # 프로덕션 빌드
npm run start            # 프로덕션 서버

# 코드 품질
npm run lint             # ESLint 검사
npm run format           # Prettier 포맷팅
npm run type-check       # TypeScript 검사

# 데이터베이스
npm run db:studio        # Prisma Studio
npm run db:push          # 스키마 푸시
npm run db:seed          # 시드 데이터

# Docker
docker-compose up -d     # 서비스 시작
docker-compose down      # 서비스 중지
docker-compose logs -f   # 로그 확인
```

## 지원

- 📖 **상세 문서**: README.md
- 🔧 **설치 가이드**: SETUP.md
- 📋 **프로젝트 요약**: PROJECT_SUMMARY.md

---

준비 완료! 즐거운 개발 되세요! 🚀
