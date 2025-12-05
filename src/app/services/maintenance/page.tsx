import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wrench, CheckCircle2, ArrowRight, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: '유지보수 서비스',
  description:
    '소방시설의 지속적인 성능 유지를 위한 예방 정비 및 긴급 수리 서비스를 제공합니다.',
};

export default function MaintenancePage() {
  return (
    <div className="container py-12 md:py-24">
      <section className="mb-16">
        <Badge className="mb-4">MAINTENANCE SERVICE</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          유지보수 서비스
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          소방시설의 지속적인 성능 유지를 위한 예방 정비 및 긴급 수리
          서비스를 제공합니다. 24시간 긴급 출동으로 언제나 안심할 수 있습니다.
        </p>
      </section>

      <section className="mb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardContent className="p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Wrench className="h-7 w-7 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl font-bold">예방 정비</h2>
              <p className="mb-6 text-muted-foreground">
                정기적인 예방 정비로 고장을 사전에 방지하고 시설 수명을
                연장합니다.
              </p>
              <ul className="space-y-3">
                {preventiveMaintenance.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl font-bold">긴급 수리</h2>
              <p className="mb-6 text-muted-foreground">
                24시간 365일 긴급 출동으로 신속하게 문제를 해결합니다.
              </p>
              <ul className="space-y-3">
                {emergencyRepair.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">주요 서비스 내역</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="mb-3 text-lg font-bold">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="text-center">
        <h2 className="mb-4 text-3xl font-bold">
          유지보수 서비스 문의하기
        </h2>
        <p className="mb-8 text-muted-foreground">
          24시간 긴급 출동 서비스로 언제나 안심하세요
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

const preventiveMaintenance = [
  '정기적인 부품 점검 및 교체',
  '노후 부품 사전 교체',
  '청소 및 세척 작업',
  '윤활유 보충 및 교체',
  '배선 및 접속부 점검',
];

const emergencyRepair = [
  '24시간 긴급 출동',
  '평균 1시간 내 현장 도착',
  '즉시 응급 조치',
  '부품 즉시 교체',
  '사후 관리 지원',
];

const services = [
  {
    title: '소화설비',
    items: [
      '펌프 정비 및 수리',
      '밸브 교체',
      '배관 수리',
      '소화기 충약',
    ],
  },
  {
    title: '경보설비',
    items: [
      '수신기 수리',
      '감지기 교체',
      '배터리 교체',
      '스피커 교체',
    ],
  },
  {
    title: '피난설비',
    items: [
      '유도등 교체',
      '비상조명 수리',
      '예비전원 교체',
      '배선 수리',
    ],
  },
];
