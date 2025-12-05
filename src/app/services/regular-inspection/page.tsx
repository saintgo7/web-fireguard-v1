import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ClipboardCheck,
  CheckCircle2,
  Calendar,
  FileText,
  Shield,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '정기점검 서비스',
  description:
    '법정 의무사항인 소방시설 정기점검을 전문적으로 수행합니다. 월별 또는 분기별 정기점검으로 안전을 보장하세요.',
};

export default function RegularInspectionPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16">
        <Badge className="mb-4">REGULAR INSPECTION</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          정기점검 서비스
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          법정 의무사항인 소방시설 정기점검을 전문적으로 수행합니다. 체계적인
          점검 시스템으로 귀하의 소방시설이 항상 최상의 상태를 유지하도록
          관리합니다.
        </p>
      </section>

      {/* Overview */}
      <section className="mb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">서비스 개요</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                정기점검은 소방시설법에 따라 의무적으로 실시해야 하는 점검으로,
                소방시설의 정상 작동 여부를 주기적으로 확인하는 서비스입니다.
              </p>
              <p className="text-muted-foreground">
                Fire Guard의 정기점검 서비스는 단순한 법적 요구사항 충족을
                넘어, 화재 예방과 시설 안전을 위한 종합적인 관리 솔루션을
                제공합니다.
              </p>
              <div className="mt-6 space-y-3">
                {overview.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-bold">점검 주기</h3>
                <p className="mb-4 text-muted-foreground">
                  시설 규모와 용도에 따라 월 1회 또는 분기 1회 실시
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>특정소방대상물: 월 1회</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>일반 건축물: 분기 1회</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-bold">점검 보고서</h3>
                <p className="mb-4 text-muted-foreground">
                  관계기관 제출용 점검 결과 보고서 작성
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>법규에 맞는 표준 양식</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>사진 및 데이터 포함</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Inspection Items */}
      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">점검 항목</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inspectionItems.map((item, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ClipboardCheck className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((subItem, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{subItem}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">점검 프로세스</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
              {index < processSteps.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:block">
                  <ArrowRight className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">가격 안내</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={plan.popular ? 'border-primary shadow-lg' : ''}
            >
              <CardContent className="p-6">
                {plan.popular && (
                  <Badge className="mb-4">가장 인기있는</Badge>
                )}
                <h3 className="mb-2 text-2xl font-bold">{plan.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <div className="text-3xl font-bold text-primary">
                    {plan.price}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {plan.unit}
                  </div>
                </div>
                <ul className="mb-6 space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    문의하기
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          * 가격은 건물 규모, 시설 수량, 점검 범위에 따라 달라질 수 있습니다.
          정확한 견적은 무료 상담을 통해 확인하세요.
        </p>
      </section>

      {/* Benefits */}
      <section className="mb-20 rounded-lg bg-muted/50 p-8 md:p-12">
        <h2 className="mb-8 text-center text-3xl font-bold">
          정기점검의 이점
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 font-bold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="mb-4 text-3xl font-bold">정기점검 서비스를 시작하세요</h2>
        <p className="mb-8 text-muted-foreground">
          전문가와 상담하여 귀하의 시설에 최적화된 점검 계획을 수립하세요
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/contact">
            <Button size="lg" className="gap-2">
              무료 상담 신청 <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/services">
            <Button size="lg" variant="outline">
              다른 서비스 보기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

const overview = [
  '소방시설법에 따른 법정 의무 점검',
  '자격을 갖춘 전문 점검자의 현장 점검',
  '체계적인 점검 체크리스트 활용',
  '상세한 점검 결과 보고서 제공',
  '부적합 사항 개선 컨설팅',
  '관계기관 제출 대행 서비스',
];

const inspectionItems = [
  {
    title: '소화설비',
    items: [
      '소화기 배치 및 상태',
      '옥내/외 소화전',
      '스프링클러 설비',
      '물분무 소화설비',
    ],
  },
  {
    title: '경보설비',
    items: [
      '자동화재탐지설비',
      '비상경보설비',
      '비상방송설비',
      '자동화재속보설비',
    ],
  },
  {
    title: '피난설비',
    items: [
      '피난기구 설치 상태',
      '유도등 및 유도표지',
      '비상조명등',
      '비상구 출입문',
    ],
  },
  {
    title: '소화활동설비',
    items: [
      '제연설비',
      '연결송수관',
      '연결살수설비',
      '비상콘센트',
    ],
  },
  {
    title: '전기설비',
    items: [
      '수신반 작동 상태',
      '비상전원 설비',
      '배선 및 접속 상태',
      '접지 상태',
    ],
  },
  {
    title: '기타설비',
    items: [
      '방화문 작동 상태',
      '방화셔터',
      '비상발전기',
      '급수설비',
    ],
  },
];

const processSteps = [
  {
    title: '사전 준비',
    description: '점검 일정 조율 및 필요 자료 확인',
  },
  {
    title: '현장 점검',
    description: '전문가의 체계적인 현장 점검 수행',
  },
  {
    title: '결과 분석',
    description: '점검 결과 분석 및 개선사항 도출',
  },
  {
    title: '보고서 제출',
    description: '상세 보고서 작성 및 관계기관 제출',
  },
];

const pricingPlans = [
  {
    title: '기본형',
    description: '소규모 건물에 적합',
    price: '₩150,000',
    unit: '월 (분기 점검)',
    features: [
      '분기 1회 정기점검',
      '기본 점검 항목',
      '간소화된 보고서',
      '이메일 지원',
      '평일 점검',
    ],
    popular: false,
  },
  {
    title: '표준형',
    description: '중소규모 건물에 최적',
    price: '₩300,000',
    unit: '월 (월간 점검)',
    features: [
      '월 1회 정기점검',
      '전체 점검 항목',
      '상세 점검 보고서',
      '전화/이메일 지원',
      '평일 점검',
      '간단한 정비 포함',
    ],
    popular: true,
  },
  {
    title: '프리미엄',
    description: '대형 건물 및 특수시설',
    price: '맞춤 견적',
    unit: '',
    features: [
      '맞춤형 점검 주기',
      '전체 점검 항목',
      '상세 점검 보고서',
      '24시간 긴급 지원',
      '주말/공휴일 점검 가능',
      '정비 및 보수 포함',
      '전담 매니저 배정',
    ],
    popular: false,
  },
];

const benefits = [
  {
    title: '법적 의무 준수',
    description: '소방시설법에 따른 법정 의무사항을 충실히 이행합니다',
  },
  {
    title: '화재 예방',
    description: '정기적인 점검으로 화재 위험 요소를 사전에 발견하고 제거합니다',
  },
  {
    title: '시설 수명 연장',
    description: '체계적인 관리로 소방시설의 수명을 연장하고 교체 비용을 절감합니다',
  },
  {
    title: '보험료 절감',
    description: '정기점검 이력으로 화재보험료 할인 혜택을 받을 수 있습니다',
  },
  {
    title: '관리 효율화',
    description: '디지털 플랫폼을 통한 점검 이력 관리로 업무 효율성이 향상됩니다',
  },
  {
    title: '안심 보장',
    description: '전문가의 점검으로 시설 안전에 대한 확신을 가질 수 있습니다',
  },
];
