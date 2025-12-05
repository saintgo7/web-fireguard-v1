import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ClipboardCheck,
  Search,
  Settings,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '서비스',
  description:
    'Fire Guard가 제공하는 전문 소방점검 및 유지보수 서비스를 확인하세요.',
};

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16 text-center">
        <Badge className="mb-4">SERVICES</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          전문 소방점검 서비스
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Fire Guard는 소방시설의 안전과 신뢰성을 보장하는
          <br />
          다양한 전문 서비스를 제공합니다
        </p>
      </section>

      {/* Main Services */}
      <section className="mb-20">
        <div className="grid gap-8 md:grid-cols-2">
          {mainServices.map((service, index) => (
            <Card
              key={index}
              className="transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{service.description}</p>
                <div className="space-y-2">
                  <div className="text-sm font-semibold">주요 포함 사항:</div>
                  <ul className="space-y-2">
                    {service.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {service.price}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {service.priceUnit}
                    </div>
                  </div>
                  <Link href={service.href} className="ml-auto">
                    <Button className="gap-2">
                      자세히 보기 <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Service Process */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            서비스 프로세스
          </h2>
          <p className="text-muted-foreground">
            체계적인 절차를 통해 최고 품질의 서비스를 제공합니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            추가 서비스
          </h2>
          <p className="text-muted-foreground">
            기본 점검 외에도 다양한 부가 서비스를 제공합니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {additionalServices.map((service, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  {service.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold">{service.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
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

      {/* Why Choose Us */}
      <section className="rounded-lg bg-muted/50 p-8 md:p-12">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Fire Guard를 선택해야 하는 이유
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {index + 1}
              </div>
              <div>
                <h3 className="mb-2 font-bold">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            전문 상담이 필요하신가요?
          </h2>
          <p className="mb-8 text-muted-foreground">
            전문가와 상담하여 귀하의 시설에 최적화된 서비스를 찾아보세요
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                무료 상담 신청 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline">
                가격 정책 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const mainServices = [
  {
    title: '정기점검 서비스',
    description:
      '법정 의무사항인 정기점검을 전문적으로 수행합니다. 소방시설의 정상 작동 여부를 확인하고 상세한 보고서를 제공합니다.',
    icon: <ClipboardCheck className="h-7 w-7 text-primary" />,
    includes: [
      '월 1회 또는 분기 1회 정기점검',
      '전문 점검자의 현장 방문',
      '상세 점검 보고서 작성 및 제출',
      '부적합 사항 개선 컨설팅',
      '관련 법규 준수 확인',
    ],
    price: '₩150,000',
    priceUnit: '월 (기본)',
    href: '/services/regular-inspection',
  },
  {
    title: '종합정밀점검',
    description:
      '연 1회 실시하는 법정 의무 종합정밀점검입니다. 소방시설 전체에 대한 심층적인 진단과 성능 평가를 수행합니다.',
    icon: <Search className="h-7 w-7 text-primary" />,
    includes: [
      '전체 소방시설 종합 진단',
      '성능시험 및 측정',
      '관계기관 제출용 보고서 작성',
      '개선 방안 제시 및 컨설팅',
      '법적 책임 보험 가입',
    ],
    price: '₩500,000',
    priceUnit: '회당 (기본)',
    href: '/services/comprehensive-inspection',
  },
  {
    title: '작동기능점검',
    description:
      '소방시설의 작동 기능을 세밀하게 점검하여 비상시 정상 작동을 보장합니다. 법규에 따라 연 1회 실시합니다.',
    icon: <Settings className="h-7 w-7 text-primary" />,
    includes: [
      '각 소방시설별 작동 테스트',
      '감지기 및 경보설비 점검',
      '스프링클러 및 소화설비 점검',
      '비상전원 및 제어반 점검',
      '점검 결과 보고서 제공',
    ],
    price: '₩300,000',
    priceUnit: '회당 (기본)',
    href: '/services/functional-inspection',
  },
  {
    title: '유지보수 서비스',
    description:
      '소방시설의 지속적인 성능 유지를 위한 예방 정비 및 긴급 수리 서비스를 제공합니다.',
    icon: <Wrench className="h-7 w-7 text-primary" />,
    includes: [
      '정기적인 예방 정비',
      '고장 및 불량 부품 교체',
      '24시간 긴급 출동 서비스',
      '소모품 정기 교체',
      '시설 개선 및 업그레이드',
    ],
    price: '₩200,000',
    priceUnit: '월 (기본)',
    href: '/services/maintenance',
  },
];

const process = [
  {
    title: '문의 및 상담',
    description: '전화, 이메일, 온라인으로 간편하게 문의하세요',
  },
  {
    title: '현장 방문',
    description: '전문가가 직접 방문하여 시설을 확인합니다',
  },
  {
    title: '견적 제시',
    description: '맞춤형 서비스 계획과 투명한 견적을 제공합니다',
  },
  {
    title: '점검 수행',
    description: '계약 후 전문 팀이 체계적으로 점검을 수행합니다',
  },
];

const additionalServices = [
  {
    title: '긴급 출동 서비스',
    description: '24시간 365일 긴급 상황에 신속하게 대응합니다',
    icon: <Settings className="h-6 w-6 text-primary" />,
    features: [
      '24/7 긴급 출동',
      '평균 1시간 내 현장 도착',
      '임시 조치 및 응급 수리',
      '사후 관리 지원',
    ],
  },
  {
    title: '컨설팅 서비스',
    description: '소방안전 관련 전문 컨설팅을 제공합니다',
    icon: <Search className="h-6 w-6 text-primary" />,
    features: [
      '법규 준수 컨설팅',
      '시설 개선 방안 제시',
      '비용 최적화 전략',
      '안전관리 교육',
    ],
  },
  {
    title: '교육 프로그램',
    description: '소방안전 교육 및 훈련 프로그램을 운영합니다',
    icon: <ClipboardCheck className="h-6 w-6 text-primary" />,
    features: [
      '소화기 사용법 교육',
      '대피 훈련 실시',
      '안전관리자 교육',
      '맞춤형 교육 프로그램',
    ],
  },
];

const reasons = [
  {
    title: '풍부한 경험',
    description: '10년 이상의 현장 경험과 1,500건 이상의 점검 실적',
  },
  {
    title: '전문 인력',
    description: '소방기술사, 안전관리자 등 자격을 갖춘 전문가 팀',
  },
  {
    title: '체계적 관리',
    description: '최신 디지털 플랫폼을 통한 효율적인 점검 관리',
  },
  {
    title: '신속한 대응',
    description: '24시간 긴급 출동 서비스로 언제나 안심',
  },
  {
    title: '합리적 가격',
    description: '투명하고 합리적인 가격 정책으로 비용 부담 최소화',
  },
  {
    title: '높은 만족도',
    description: '99.8%의 고객 만족도와 높은 재계약율',
  },
];
