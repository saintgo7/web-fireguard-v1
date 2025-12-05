import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '종합정밀점검',
  description:
    '연 1회 법정 의무 종합정밀점검 서비스. 소방시설 전체에 대한 심층적인 진단과 성능 평가를 제공합니다.',
};

export default function ComprehensiveInspectionPage() {
  return (
    <div className="container py-12 md:py-24">
      <section className="mb-16">
        <Badge className="mb-4">COMPREHENSIVE INSPECTION</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          종합정밀점검
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          연 1회 실시하는 법정 의무 종합정밀점검으로, 소방시설 전체에 대한
          심층적인 진단과 성능 평가를 수행합니다. 전문 장비를 활용한 정밀
          측정으로 시설의 안전성을 완벽하게 검증합니다.
        </p>
      </section>

      <section className="mb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">서비스 개요</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                종합정밀점검은 소방시설의 전반적인 상태와 성능을 종합적으로
                평가하는 법정 점검입니다. 단순한 외관 점검을 넘어 각 설비의
                성능 측정, 기능 시험, 정밀 진단을 수행합니다.
              </p>
              <p>
                전문 측정 장비를 활용하여 소방펌프 성능, 감지기 감도, 경보음
                크기 등을 정밀하게 측정하고, 관련 법규 기준에 적합한지
                확인합니다.
              </p>
            </div>
          </div>
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-xl font-bold">주요 특징</h3>
              <ul className="space-y-3">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="mb-8 text-3xl font-bold">점검 항목</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inspectionItems.map((item, index) => (
            <Card key={index}>
              <CardContent className="p-6">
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

      <section className="mb-20 rounded-lg bg-muted/50 p-8">
        <h2 className="mb-8 text-center text-3xl font-bold">
          종합정밀점검 vs 정기점검
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">구분</th>
                <th className="p-4 text-left">종합정밀점검</th>
                <th className="p-4 text-left">정기점검</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, idx) => (
                <tr key={idx} className="border-b">
                  <td className="p-4 font-semibold">{row.category}</td>
                  <td className="p-4">{row.comprehensive}</td>
                  <td className="p-4">{row.regular}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="text-center">
        <h2 className="mb-4 text-3xl font-bold">종합정밀점검 문의하기</h2>
        <p className="mb-8 text-muted-foreground">
          전문가와 상담하여 정확한 견적을 받아보세요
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

const features = [
  '전문 측정 장비를 활용한 정밀 성능 측정',
  '소방시설 전체에 대한 종합적인 평가',
  '관계기관 제출용 정밀 보고서 작성',
  '법규 기준 적합성 검증',
  '개선 및 보완 사항 상세 제시',
  '전문 엔지니어의 심층 분석',
];

const inspectionItems = [
  {
    title: '소화설비 성능 측정',
    items: [
      '소화펌프 성능 시험',
      '배관 압력 측정',
      '유수검지장치 시험',
      '방수압력 및 방수량 측정',
    ],
  },
  {
    title: '감지설비 정밀 점검',
    items: [
      '감지기 감도 측정',
      '감지기 작동 시험',
      '수신기 기능 시험',
      '배선 저항 및 절연 측정',
    ],
  },
  {
    title: '경보설비 음향 측정',
    items: [
      '경보음 음압 측정',
      '비상방송 음질 확인',
      '비상벨 작동 시험',
      '통화 기능 시험',
    ],
  },
  {
    title: '피난설비 기능 점검',
    items: [
      '유도등 조도 측정',
      '비상조명등 조도 측정',
      '피난기구 작동 시험',
      '예비전원 성능 시험',
    ],
  },
  {
    title: '제연설비 성능 시험',
    items: [
      '송풍기 풍량 측정',
      '차압 측정',
      '배출구 풍속 측정',
      '제어 기능 시험',
    ],
  },
  {
    title: '전기설비 측정',
    items: [
      '접지저항 측정',
      '절연저항 측정',
      '전압 및 전류 측정',
      '비상전원 용량 시험',
    ],
  },
];

const comparison = [
  {
    category: '점검 주기',
    comprehensive: '연 1회',
    regular: '월 1회 또는 분기 1회',
  },
  {
    category: '점검 깊이',
    comprehensive: '정밀 측정 및 성능 시험',
    regular: '외관 점검 및 기본 작동 확인',
  },
  {
    category: '소요 시간',
    comprehensive: '2~5일',
    regular: '4~8시간',
  },
  {
    category: '측정 장비',
    comprehensive: '전문 측정 장비 필수',
    regular: '기본 점검 도구',
  },
  {
    category: '보고서',
    comprehensive: '상세 측정 데이터 포함',
    regular: '점검 결과 요약',
  },
  {
    category: '비용',
    comprehensive: '₩500,000~',
    regular: '₩150,000~',
  },
];
