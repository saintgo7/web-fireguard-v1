import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '작동기능점검',
  description:
    '소방시설의 작동 기능을 세밀하게 점검하여 비상시 정상 작동을 보장합니다.',
};

export default function FunctionalInspectionPage() {
  return (
    <div className="container py-12 md:py-24">
      <section className="mb-16">
        <Badge className="mb-4">FUNCTIONAL INSPECTION</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          작동기능점검
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          소방시설의 작동 기능을 세밀하게 점검하여 비상시 정상 작동을
          보장합니다. 각 설비의 실제 작동 상태를 확인하고 연동 시스템을
          테스트합니다.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">점검 대상 설비</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="mb-3 text-lg font-bold">{facility.title}</h3>
                <ul className="space-y-2">
                  {facility.items.map((item, idx) => (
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
        <Link href="/contact">
          <Button size="lg" className="gap-2">
            무료 상담 신청 <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}

const facilities = [
  {
    title: '자동화재탐지설비',
    items: ['감지기 작동 시험', '수신기 기능 확인', '발신기 작동 시험'],
  },
  {
    title: '소화설비',
    items: ['펌프 작동 확인', '방수 압력 시험', '밸브 개폐 시험'],
  },
  {
    title: '경보설비',
    items: ['비상경보 작동', '비상방송 시험', '사이렌 작동'],
  },
];
