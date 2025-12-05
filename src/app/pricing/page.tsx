import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: '가격 정책',
  description:
    'Fire Guard의 투명하고 합리적인 가격 정책을 확인하세요. 다양한 패키지와 맞춤형 옵션을 제공합니다.',
};

export default function PricingPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16 text-center">
        <Badge className="mb-4">PRICING</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          투명하고 합리적인 가격
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          귀하의 시설 규모와 요구사항에 맞는 최적의 플랜을 선택하세요
          <br />
          모든 플랜은 전문 서비스와 기술 지원을 포함합니다
        </p>
      </section>

      {/* Pricing Plans */}
      <section className="mb-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${
                plan.popular
                  ? 'border-primary shadow-xl lg:scale-105'
                  : 'border-muted'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="px-4 py-1">가장 인기있는</Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <div className="mb-4">
                  <div className="text-sm font-medium text-muted-foreground">
                    {plan.category}
                  </div>
                  <CardTitle className="mt-2 text-2xl">{plan.title}</CardTitle>
                </div>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-primary">
                    {plan.price}
                  </span>
                  {plan.unit && (
                    <span className="ml-2 text-sm text-muted-foreground">
                      {plan.unit}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="block">
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          * 표시된 가격은 기본 요금이며, 건물 규모, 시설 복잡도, 점검 범위에
          따라 달라질 수 있습니다.
        </p>
      </section>

      {/* Service Add-ons */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            추가 서비스 옵션
          </h2>
          <p className="text-muted-foreground">
            기본 플랜에 추가할 수 있는 다양한 서비스를 제공합니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {addOns.map((addon, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="text-lg font-bold">{addon.title}</h3>
                  <Badge variant="outline">{addon.price}</Badge>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  {addon.description}
                </p>
                <ul className="space-y-2">
                  {addon.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Factors */}
      <section className="mb-20 rounded-lg bg-muted/50 p-8 md:p-12">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            가격 책정 기준
          </h2>
          <p className="text-muted-foreground">
            다음 요소들을 종합적으로 고려하여 최적의 견적을 제공합니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricingFactors.map((factor, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {factor.icon}
                </div>
              </div>
              <h3 className="mb-2 font-bold">{factor.title}</h3>
              <p className="text-sm text-muted-foreground">
                {factor.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            자주 묻는 질문
          </h2>
          <p className="text-muted-foreground">
            가격과 서비스에 대해 자주 묻는 질문들입니다
          </p>
        </div>
        <div className="mx-auto max-w-3xl space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-3 flex items-start gap-3">
                  <HelpCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <h3 className="text-lg font-bold">{faq.question}</h3>
                </div>
                <p className="pl-8 text-muted-foreground">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Discount Programs */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            할인 프로그램
          </h2>
          <p className="text-muted-foreground">
            다양한 할인 혜택으로 더욱 경제적으로 이용하세요
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {discounts.map((discount, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-4">
                  <Badge className="text-lg font-bold" variant="secondary">
                    {discount.rate}
                  </Badge>
                </div>
                <h3 className="mb-2 text-xl font-bold">{discount.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {discount.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-lg bg-primary p-8 text-center text-primary-foreground md:p-12">
        <h2 className="mb-4 text-3xl font-bold">
          정확한 견적이 필요하신가요?
        </h2>
        <p className="mb-8 opacity-90">
          전문가와 무료 상담을 통해 귀하의 시설에 최적화된 맞춤 견적을
          받아보세요
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 bg-white text-primary hover:bg-white/90"
            >
              무료 견적 받기 <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/services">
            <Button
              size="lg"
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/10"
            >
              서비스 더보기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

const pricingPlans = [
  {
    category: '소규모 건물',
    title: '기본형',
    price: '₩150,000',
    unit: '/ 월',
    description: '소규모 사무실 및 근린생활시설',
    features: [
      '분기 1회 정기점검',
      '기본 소방시설 점검',
      '점검 보고서 제공',
      '이메일 지원',
      '연 1회 종합정밀점검',
      '평일 점검 (09:00~18:00)',
    ],
    buttonText: '시작하기',
    popular: false,
  },
  {
    category: '중소규모 건물',
    title: '표준형',
    price: '₩350,000',
    unit: '/ 월',
    description: '중소규모 사무실, 상가, 다세대주택',
    features: [
      '월 1회 정기점검',
      '전체 소방시설 점검',
      '상세 점검 보고서',
      '전화/이메일 지원',
      '연 1회 종합정밀점검',
      '연 1회 작동기능점검',
      '간단한 정비 서비스',
      '평일/토요일 점검',
    ],
    buttonText: '가장 인기있는',
    popular: true,
  },
  {
    category: '대형 건물',
    title: '프리미엄',
    price: '맞춤 견적',
    unit: '',
    description: '대형 건물, 복합시설, 특수용도 시설',
    features: [
      '맞춤형 점검 주기',
      '전문 점검팀 배정',
      '실시간 모니터링',
      '24시간 긴급 지원',
      '전담 매니저 배정',
      '전체 점검 및 정비',
      '법규 컨설팅 포함',
      '주말/공휴일 점검 가능',
      '연간 유지보수 계약',
    ],
    buttonText: '상담 신청',
    popular: false,
  },
];

const addOns = [
  {
    title: '24시간 긴급 출동',
    price: '₩100,000/월',
    description: '언제든지 긴급 상황에 신속하게 대응합니다',
    features: [
      '24/7 긴급 출동',
      '평균 1시간 내 도착',
      '임시 조치 및 응급 수리',
      '무제한 출동',
    ],
  },
  {
    title: '교육 프로그램',
    price: '₩200,000/회',
    description: '직원 대상 소방안전 교육 및 훈련',
    features: [
      '소화기 사용법 교육',
      '대피 훈련 실시',
      '2시간 교육 과정',
      '교육 자료 제공',
    ],
  },
  {
    title: '컨설팅 서비스',
    price: '₩300,000/회',
    description: '법규 준수 및 시설 개선 컨설팅',
    features: [
      '법규 준수 검토',
      '시설 개선 방안 제시',
      '비용 최적화 전략',
      '상세 보고서 제공',
    ],
  },
  {
    title: '정밀 진단',
    price: '₩400,000/회',
    description: '고급 장비를 활용한 정밀 진단',
    features: [
      '열화상 카메라 진단',
      '전기 회로 분석',
      '배관 누수 탐지',
      '진단 보고서',
    ],
  },
  {
    title: '부품 교체 패키지',
    price: '₩150,000/월',
    description: '정기적인 소모품 교체 서비스',
    features: [
      '감지기 정기 교체',
      '배터리 교체',
      '필터 교체',
      '소모품 무상 제공',
    ],
  },
  {
    title: '리포트 대시보드',
    price: '₩50,000/월',
    description: '실시간 점검 현황 모니터링',
    features: [
      '웹 대시보드 제공',
      '실시간 알림',
      '점검 이력 관리',
      '분석 리포트',
    ],
  },
];

const pricingFactors = [
  {
    title: '건물 규모',
    description: '연면적, 층수, 점검 면적',
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
  },
  {
    title: '시설 복잡도',
    description: '소방시설 종류 및 수량',
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
  },
  {
    title: '점검 주기',
    description: '월간, 분기, 반기 점검',
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
  },
  {
    title: '추가 서비스',
    description: '정비, 교육, 컨설팅 등',
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
  },
];

const faqs = [
  {
    question: '계약 기간은 어떻게 되나요?',
    answer:
      '기본 계약 기간은 1년이며, 월 단위 결제가 가능합니다. 장기 계약 시 할인 혜택을 받으실 수 있습니다.',
  },
  {
    question: '중도 해지가 가능한가요?',
    answer:
      '3개월 전 사전 통보 시 위약금 없이 해지 가능합니다. 단, 6개월 미만 이용 시 초기 할인 혜택이 회수될 수 있습니다.',
  },
  {
    question: '추가 비용이 발생할 수 있나요?',
    answer:
      '기본 점검 범위 내에서는 추가 비용이 없습니다. 부품 교체, 수리, 추가 점검이 필요한 경우 사전 견적 후 진행됩니다.',
  },
  {
    question: '여러 건물을 관리하는 경우 할인이 있나요?',
    answer:
      '네, 2개 이상의 건물을 계약하시는 경우 10~20%의 다현장 할인이 적용됩니다.',
  },
  {
    question: '결제 방법은 어떻게 되나요?',
    answer:
      '법인카드, 계좌이체, 자동이체를 지원합니다. 세금계산서는 자동으로 발행됩니다.',
  },
];

const discounts = [
  {
    rate: '최대 20%',
    title: '장기 계약 할인',
    description: '2년 이상 계약 시 최대 20% 할인',
  },
  {
    rate: '최대 15%',
    title: '다현장 할인',
    description: '2개 이상 건물 동시 계약 시',
  },
  {
    rate: '최대 10%',
    title: '신규 고객 할인',
    description: '첫 3개월 10% 할인 혜택',
  },
];
