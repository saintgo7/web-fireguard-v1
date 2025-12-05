# Fire Guard UI Components

소방점검 홈페이지를 위한 shadcn/ui 기반 UI 컴포넌트 라이브러리

## 목차

- [레이아웃 컴포넌트](#레이아웃-컴포넌트)
- [마케팅 컴포넌트](#마케팅-컴포넌트)
- [폼 컴포넌트](#폼-컴포넌트)
- [대시보드 컴포넌트](#대시보드-컴포넌트)
- [공통 컴포넌트](#공통-컴포넌트)

---

## 레이아웃 컴포넌트

### Header

메인 네비게이션 바 컴포넌트

**위치**: `/src/components/layout/Header.tsx`

**특징**:
- 반응형 디자인 (모바일 햄버거 메뉴)
- Sticky header with scroll effect
- 드롭다운 메뉴 지원
- 로그인/회원가입 버튼

**사용 예시**:
```tsx
import { Header } from '@/components/layout';

export default function Layout() {
  return (
    <>
      <Header />
      {/* Page content */}
    </>
  );
}
```

### Footer

푸터 컴포넌트

**위치**: `/src/components/layout/Footer.tsx`

**특징**:
- 회사 정보 및 연락처
- 소셜 미디어 링크
- 뉴스레터 구독 폼
- 다중 링크 섹션

**사용 예시**:
```tsx
import { Footer } from '@/components/layout';

export default function Layout() {
  return (
    <>
      {/* Page content */}
      <Footer />
    </>
  );
}
```

### Sidebar

대시보드용 사이드바

**위치**: `/src/components/layout/Sidebar.tsx`

**특징**:
- 접기/펴기 기능
- 중첩 메뉴 지원
- 아이콘과 배지
- Active state 표시

**사용 예시**:
```tsx
import { Sidebar } from '@/components/layout';

export default function DashboardLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        {/* Dashboard content */}
      </main>
    </div>
  );
}
```

---

## 마케팅 컴포넌트

### HeroSection

메인 히어로 섹션

**위치**: `/src/components/marketing/HeroSection.tsx`

**특징**:
- 애니메이션 효과
- 통계 카드
- CTA 버튼
- Gradient 배경

**사용 예시**:
```tsx
import { HeroSection } from '@/components/marketing';

export default function HomePage() {
  return <HeroSection />;
}
```

### ServicesSection

서비스 소개 섹션

**위치**: `/src/components/marketing/ServicesSection.tsx`

**특징**:
- 4가지 서비스 카드
- 호버 효과
- 아이콘과 배지
- 반응형 그리드

**사용 예시**:
```tsx
import { ServicesSection } from '@/components/marketing';

export default function HomePage() {
  return <ServicesSection />;
}
```

### FeaturesSection

특징 소개 섹션

**위치**: `/src/components/marketing/FeaturesSection.tsx`

**특징**:
- 8가지 주요 특징
- Gradient 아이콘
- 통계 표시
- 애니메이션 효과

**사용 예시**:
```tsx
import { FeaturesSection } from '@/components/marketing';

export default function HomePage() {
  return <FeaturesSection />;
}
```

### TestimonialsSection

고객 후기 캐러셀

**위치**: `/src/components/marketing/TestimonialsSection.tsx`

**특징**:
- 캐러셀 슬라이더
- 별점 표시
- 아바타와 사용자 정보
- 페이지네이션 dots

**사용 예시**:
```tsx
import { TestimonialsSection } from '@/components/marketing';

export default function HomePage() {
  return <TestimonialsSection />;
}
```

### CTASection

Call to Action 섹션

**위치**: `/src/components/marketing/CTASection.tsx`

**특징**:
- Gradient 배경
- 연락처 카드
- Wave SVG 디자인
- 반응형 레이아웃

**사용 예시**:
```tsx
import { CTASection } from '@/components/marketing';

export default function HomePage() {
  return <CTASection />;
}
```

### PricingCard / PricingSection

가격표 컴포넌트

**위치**: `/src/components/marketing/PricingCard.tsx`

**특징**:
- 3가지 플랜
- 기능 체크리스트
- 하이라이트 표시
- 반응형 그리드

**사용 예시**:
```tsx
import { PricingSection } from '@/components/marketing';

export default function PricingPage() {
  return <PricingSection />;
}
```

---

## 폼 컴포넌트

### ContactForm

문의하기 폼

**위치**: `/src/components/forms/ContactForm.tsx`

**특징**:
- Zod 스키마 검증
- React Hook Form
- 개인정보 동의
- 로딩 상태

**사용 예시**:
```tsx
import { ContactForm } from '@/components/forms';

export default function ContactPage() {
  return (
    <ContactForm
      onSuccess={() => console.log('Success!')}
    />
  );
}
```

### QuoteRequestForm

견적 요청 다단계 폼

**위치**: `/src/components/forms/QuoteRequestForm.tsx`

**특징**:
- 3단계 폼
- Progress bar
- 단계별 검증
- 건물 및 서비스 정보 입력

**사용 예시**:
```tsx
import { QuoteRequestForm } from '@/components/forms';

export default function QuotePage() {
  return (
    <QuoteRequestForm
      onSuccess={() => router.push('/thank-you')}
    />
  );
}
```

### InspectionForm

점검 등록 폼

**위치**: `/src/components/forms/InspectionForm.tsx`

**특징**:
- 시설 및 점검 정보
- 일정 선택
- 담당자 배정
- 우선순위 설정

**사용 예시**:
```tsx
import { InspectionForm } from '@/components/forms';

export default function NewInspectionPage() {
  return (
    <InspectionForm
      onSuccess={(data) => console.log(data)}
    />
  );
}
```

---

## 대시보드 컴포넌트

### StatsCard / StatsGrid

통계 카드

**위치**: `/src/components/dashboard/StatsCard.tsx`

**특징**:
- 아이콘과 숫자
- 트렌드 표시
- Gradient 색상
- 반응형 그리드

**사용 예시**:
```tsx
import { StatsGrid } from '@/components/dashboard';

export default function DashboardPage() {
  return <StatsGrid />;
}
```

### InspectionTable

점검 목록 테이블

**위치**: `/src/components/dashboard/InspectionTable.tsx`

**특징**:
- 정렬 및 필터링
- 페이지네이션
- 액션 메뉴
- 검색 기능

**사용 예시**:
```tsx
import { InspectionTable } from '@/components/dashboard';

export default function InspectionsPage() {
  return (
    <InspectionTable
      data={inspections}
      onView={(id) => router.push(`/inspections/${id}`)}
      onEdit={(id) => router.push(`/inspections/${id}/edit`)}
      onDelete={(id) => handleDelete(id)}
    />
  );
}
```

### ScheduleCalendar

점검 일정 캘린더

**위치**: `/src/components/dashboard/ScheduleCalendar.tsx`

**특징**:
- 월간 뷰
- 이벤트 표시
- 색상 코딩
- 오늘 날짜 하이라이트

**사용 예시**:
```tsx
import { ScheduleCalendar } from '@/components/dashboard';

export default function SchedulePage() {
  return (
    <ScheduleCalendar
      events={events}
      onEventClick={(id) => console.log(id)}
    />
  );
}
```

### RecentActivities

최근 활동 타임라인

**위치**: `/src/components/dashboard/RecentActivities.tsx`

**특징**:
- 타임라인 UI
- 아이콘과 색상
- 상대 시간 표시
- 스크롤 영역

**사용 예시**:
```tsx
import { RecentActivities } from '@/components/dashboard';

export default function DashboardPage() {
  return (
    <RecentActivities
      activities={activities}
      maxHeight="600px"
    />
  );
}
```

---

## 공통 컴포넌트

### LoadingSpinner

로딩 스피너

**위치**: `/src/components/common/LoadingSpinner.tsx`

**특징**:
- 다양한 크기
- 전체 화면 모드
- 텍스트 표시
- 스켈레톤 컴포넌트

**사용 예시**:
```tsx
import {
  LoadingSpinner,
  PageLoading,
  CardSkeleton,
  TableSkeleton,
} from '@/components/common';

// Basic spinner
<LoadingSpinner size="md" text="Loading..." />

// Full screen
<LoadingSpinner size="lg" fullScreen />

// Page loading
<PageLoading />

// Skeletons
<CardSkeleton />
<TableSkeleton rows={5} />
```

### ErrorBoundary

에러 바운더리

**위치**: `/src/components/common/ErrorBoundary.tsx`

**특징**:
- 에러 캐치
- 사용자 친화적 UI
- 개발 모드 스택 트레이스
- 재시도 버튼

**사용 예시**:
```tsx
import { ErrorBoundary, ErrorDisplay } from '@/components/common';

// Wrap components
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>

// Simple error display
<ErrorDisplay
  message="Failed to load data"
  onRetry={() => refetch()}
/>
```

### EmptyState

빈 상태 UI

**위치**: `/src/components/common/EmptyState.tsx`

**특징**:
- 다양한 프리셋
- 아이콘과 메시지
- 액션 버튼
- 재사용 가능

**사용 예시**:
```tsx
import {
  NoDataFound,
  NoInspections,
  NoSchedule,
  NoCustomers,
} from '@/components/common';

// No search results
<NoDataFound onReset={() => clearFilters()} />

// No inspections
<NoInspections onCreate={() => router.push('/new')} />

// No schedule
<NoSchedule onSchedule={() => openDialog()} />
```

### PageHeader

페이지 헤더

**위치**: `/src/components/common/PageHeader.tsx`

**특징**:
- Breadcrumbs
- 타이틀과 설명
- 액션 버튼 영역
- 프리셋 헤더

**사용 예시**:
```tsx
import {
  PageHeader,
  DashboardPageHeader,
  InspectionsPageHeader,
} from '@/components/common';

// Custom header
<PageHeader
  title="점검 관리"
  description="모든 점검 내역을 관리하세요"
  breadcrumbs={[
    { label: '대시보드', href: '/dashboard' },
    { label: '점검 관리' },
  ]}
  actions={
    <Button>새 점검 등록</Button>
  }
/>

// Preset headers
<DashboardPageHeader />
<InspectionsPageHeader actions={<Button>New</Button>} />
```

---

## 스타일링

모든 컴포넌트는 다음을 사용합니다:
- **Tailwind CSS**: 유틸리티 클래스
- **shadcn/ui**: 기본 UI 컴포넌트
- **CVA (Class Variance Authority)**: 변형 관리
- **clsx & tailwind-merge**: 조건부 클래스

## 접근성

모든 컴포넌트는 다음을 준수합니다:
- **WCAG 2.1 AA**: 웹 접근성 표준
- **키보드 네비게이션**: 전체 키보드 지원
- **ARIA 속성**: 스크린 리더 지원
- **포커스 관리**: 명확한 포커스 표시

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 라이센스

MIT License
