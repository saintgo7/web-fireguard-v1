# Fire Guard - 페이지 구조 요약

이 문서는 Fire Guard 소방점검 홈페이지의 전체 페이지 구조를 설명합니다.

## 생성 일시
2024년 10월 16일

## 전체 페이지 개요

총 **28개의 페이지**와 **3개의 레이아웃**이 생성되었습니다.

---

## 1. 마케팅 페이지 (Marketing Pages)

### 레이아웃
- **경로**: `/src/app/(marketing)/layout.tsx`
- **특징**: Header + Footer 포함, 모든 마케팅 페이지에 공통 적용

### 페이지 목록

#### 1.1 홈페이지
- **경로**: `/src/app/(marketing)/page.tsx`
- **URL**: `/`
- **구성**:
  - HeroSection (히어로 섹션)
  - ServicesSection (서비스 소개)
  - FeaturesSection (주요 기능)
  - TestimonialsSection (고객 후기)
  - CTASection (행동 유도)

#### 1.2 회사소개
- **경로**: `/src/app/about/page.tsx`
- **URL**: `/about`
- **구성**:
  - 회사 소개 및 통계
  - 비전과 미션
  - 핵심 가치
  - 연혁 (2015-2024)
  - 자격증 및 인증
  - 팀 소개

#### 1.3 서비스 목록
- **경로**: `/src/app/services/page.tsx`
- **URL**: `/services`
- **구성**:
  - 주요 서비스 4가지 소개
  - 서비스 프로세스
  - 추가 서비스
  - 선택 이유

#### 1.4 정기점검 서비스
- **경로**: `/src/app/services/regular-inspection/page.tsx`
- **URL**: `/services/regular-inspection`
- **구성**:
  - 서비스 개요
  - 점검 항목 (6개 카테고리)
  - 점검 프로세스
  - 가격 안내 (3가지 플랜)
  - 정기점검의 이점

#### 1.5 종합정밀점검
- **경로**: `/src/app/services/comprehensive-inspection/page.tsx`
- **URL**: `/services/comprehensive-inspection`
- **구성**:
  - 서비스 개요
  - 점검 항목 (6개 카테고리)
  - 정기점검과의 비교표

#### 1.6 작동기능점검
- **경로**: `/src/app/services/functional-inspection/page.tsx`
- **URL**: `/services/functional-inspection`
- **구성**:
  - 점검 대상 설비
  - 주요 점검 항목

#### 1.7 유지보수 서비스
- **경로**: `/src/app/services/maintenance/page.tsx`
- **URL**: `/services/maintenance`
- **구성**:
  - 예방 정비 vs 긴급 수리
  - 주요 서비스 내역

#### 1.8 가격 정책
- **경로**: `/src/app/pricing/page.tsx`
- **URL**: `/pricing`
- **구성**:
  - 3가지 가격 플랜 (기본/표준/프리미엄)
  - 추가 서비스 옵션 (6가지)
  - 가격 책정 기준
  - 자주 묻는 질문 (5개)
  - 할인 프로그램 (3가지)

#### 1.9 포트폴리오
- **경로**: `/src/app/portfolio/page.tsx`
- **URL**: `/portfolio`
- **구성**:
  - 주요 통계 (4가지)
  - 주요 프로젝트 (4개)
  - 전체 프로젝트 (6개)
  - 고객사 업종별 현황
  - 고객 후기

#### 1.10 연락처/문의
- **경로**: `/src/app/contact/page.tsx`
- **URL**: `/contact`
- **구성**:
  - 연락 방법 (4가지)
  - 일반 문의 폼
  - 견적 요청 폼
  - 본사 정보
  - 지도
  - 지사 안내 (6개 지역)
  - 빠른 FAQ

---

## 2. 인증 페이지 (Authentication Pages)

### 레이아웃
- **경로**: `/src/app/(auth)/layout.tsx`
- **특징**: 심플한 Header + Footer, 중앙 정렬 레이아웃

### 페이지 목록

#### 2.1 로그인
- **경로**: `/src/app/(auth)/login/page.tsx`
- **URL**: `/login`
- **구성**:
  - 이메일/비밀번호 입력
  - 비밀번호 찾기 링크
  - 소셜 로그인 (Google, GitHub)
  - 회원가입 링크

#### 2.2 회원가입
- **경로**: `/src/app/(auth)/register/page.tsx`
- **URL**: `/register`
- **구성**:
  - 개인정보 입력 폼
  - 약관 동의 체크박스
  - 소셜 회원가입 (Google, GitHub)
  - 로그인 링크

#### 2.3 비밀번호 찾기
- **경로**: `/src/app/(auth)/forgot-password/page.tsx`
- **URL**: `/forgot-password`
- **구성**:
  - 이메일 입력
  - 재설정 링크 발송
  - 로그인 페이지로 돌아가기

---

## 3. 대시보드 페이지 (Dashboard Pages)

### 레이아웃
- **경로**: `/src/app/dashboard/layout.tsx`
- **특징**: Sidebar + Main Content 레이아웃

### 페이지 목록

#### 3.1 대시보드 메인
- **경로**: `/src/app/dashboard/page.tsx`
- **URL**: `/dashboard`
- **구성**:
  - 통계 카드 (4개)
  - 예정된 점검
  - 월간 통계
  - 최근 활동
  - 빠른 실행

#### 3.2 점검 관리
- **경로**: `/src/app/dashboard/inspections/page.tsx`
- **URL**: `/dashboard/inspections`
- **구성**:
  - 점검 테이블
  - 필터 및 정렬
  - 새 점검 추가 버튼

#### 3.3 점검 상세
- **경로**: `/src/app/dashboard/inspections/[id]/page.tsx`
- **URL**: `/dashboard/inspections/[id]`
- **구성**:
  - 점검 기본 정보
  - 점검 결과 통계
  - 상세 결과 (4개 카테고리)
  - 점검 사진
  - 수정/다운로드 기능

#### 3.4 건물 관리
- **경로**: `/src/app/dashboard/buildings/page.tsx`
- **URL**: `/dashboard/buildings`
- **구성**:
  - 건물 카드 그리드 (6개)
  - 건물별 정보 (주소, 층수, 점검횟수)
  - 다음 점검 일정

#### 3.5 보고서 관리
- **경로**: `/src/app/dashboard/reports/page.tsx`
- **URL**: `/dashboard/reports`
- **구성**:
  - 보고서 목록 (3개)
  - 미리보기/다운로드 기능
  - 새 보고서 작성 버튼

#### 3.6 고객 관리
- **경로**: `/src/app/dashboard/customers/page.tsx`
- **URL**: `/dashboard/customers`
- **구성**:
  - 고객 카드 그리드 (3개)
  - 고객 연락처 정보
  - 관리 건물 수

#### 3.7 일정 관리
- **경로**: `/src/app/dashboard/schedule/page.tsx`
- **URL**: `/dashboard/schedule`
- **구성**:
  - 캘린더 컴포넌트
  - 일정 추가 기능

#### 3.8 설정
- **경로**: `/src/app/dashboard/settings/page.tsx`
- **URL**: `/dashboard/settings`
- **구성**:
  - 프로필 설정
  - 알림 설정 (4가지)
  - 보안 설정
  - 결제 정보

---

## 4. 블로그 페이지 (Blog Pages)

#### 4.1 블로그 목록
- **경로**: `/src/app/blog/page.tsx`
- **URL**: `/blog`
- **구성**:
  - 검색 기능
  - 카테고리 필터 (7개)
  - 추천 포스트
  - 블로그 포스트 그리드 (6개)
  - 더보기 버튼

#### 4.2 블로그 포스트 상세
- **경로**: `/src/app/blog/[slug]/page.tsx`
- **URL**: `/blog/[slug]`
- **구성**:
  - 포스트 헤더 (제목, 작성자, 날짜, 읽기시간)
  - 포스트 내용 (Prose 스타일)
  - 공유 버튼
  - 관련 포스트 (2개)

---

## 5. 유틸리티 페이지 (Utility Pages)

#### 5.1 개인정보처리방침
- **경로**: `/src/app/privacy/page.tsx`
- **URL**: `/privacy`
- **구성**:
  - 10개 조항
  - 개인정보 수집/이용 목적
  - 보유 기간
  - 제3자 제공
  - 정보주체의 권리

#### 5.2 이용약관
- **경로**: `/src/app/terms/page.tsx`
- **URL**: `/terms`
- **구성**:
  - 14개 조항
  - 서비스 정의
  - 계약 성립
  - 회원 의무
  - 저작권
  - 환불 정책
  - 분쟁 해결

---

## 주요 특징

### 1. 완전한 반응형 디자인
- 모든 페이지가 모바일, 태블릿, 데스크톱에 최적화
- Tailwind CSS의 responsive breakpoints 활용

### 2. SEO 최적화
- 모든 페이지에 적절한 Metadata 설정
- 의미있는 title과 description
- OpenGraph 태그 지원

### 3. 실제 콘텐츠
- 소방점검 관련 전문 용어 사용
- 법규 정보 반영
- 실무 기반 서비스 설명

### 4. 일관된 디자인 시스템
- shadcn/ui 컴포넌트 사용
- 통일된 색상 및 타이포그래피
- 일관된 레이아웃 패턴

### 5. 사용자 경험 중심
- 명확한 네비게이션
- 직관적인 정보 구조
- 행동 유도 버튼 배치

---

## 라우팅 구조

```
/                                    → 홈페이지
/about                              → 회사소개
/services                           → 서비스 목록
  /regular-inspection              → 정기점검
  /comprehensive-inspection        → 종합정밀점검
  /functional-inspection           → 작동기능점검
  /maintenance                     → 유지보수
/pricing                            → 가격정책
/portfolio                          → 포트폴리오
/contact                            → 문의하기
/login                              → 로그인
/register                           → 회원가입
/forgot-password                    → 비밀번호 찾기
/dashboard                          → 대시보드 메인
  /inspections                     → 점검 관리
    /[id]                          → 점검 상세
  /buildings                       → 건물 관리
  /reports                         → 보고서 관리
  /customers                       → 고객 관리
  /schedule                        → 일정 관리
  /settings                        → 설정
/blog                               → 블로그 목록
  /[slug]                          → 블로그 포스트
/privacy                            → 개인정보처리방침
/terms                              → 이용약관
```

---

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

---

## 다음 단계

1. **백엔드 연동**: API 라우트 구현 및 실제 데이터 연동
2. **인증 구현**: NextAuth.js를 사용한 실제 인증 로직
3. **데이터베이스**: Prisma + PostgreSQL 연동
4. **파일 업로드**: 점검 사진 업로드 기능
5. **PDF 생성**: 보고서 PDF 다운로드 기능
6. **이메일**: 알림 이메일 발송
7. **결제**: 실제 결제 시스템 연동

---

## 파일 통계

- **총 페이지 수**: 28개
- **레이아웃 파일**: 3개
- **마케팅 페이지**: 10개
- **인증 페이지**: 3개
- **대시보드 페이지**: 8개
- **블로그 페이지**: 2개
- **유틸리티 페이지**: 2개

---

## 업데이트 이력

- **2024-10-16**: 전체 페이지 구조 생성 완료
