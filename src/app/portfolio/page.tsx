import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Calendar,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '포트폴리오',
  description:
    'Fire Guard가 수행한 소방점검 프로젝트와 성공 사례를 확인하세요.',
};

export default function PortfolioPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16 text-center">
        <Badge className="mb-4">PORTFOLIO</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          프로젝트 포트폴리오
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Fire Guard가 다양한 건물과 시설에서 수행한
          <br />
          전문적인 소방점검 서비스 사례를 소개합니다
        </p>
      </section>

      {/* Statistics */}
      <section className="mb-20">
        <div className="grid gap-6 md:grid-cols-4">
          {statistics.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-2 text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            주요 프로젝트
          </h2>
          <p className="text-muted-foreground">
            대표적인 소방점검 프로젝트를 소개합니다
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5">
                <div className="flex h-full items-center justify-center">
                  <Building2 className="h-24 w-24 text-primary/20" />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <Badge className="mb-2">{project.category}</Badge>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                  </div>
                </div>
                <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{project.date}</span>
                  </div>
                </div>
                <p className="mb-4 text-muted-foreground">
                  {project.description}
                </p>
                <div className="mb-4">
                  <div className="mb-2 text-sm font-semibold">주요 작업:</div>
                  <ul className="space-y-2">
                    {project.services.map((service, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <div className="mb-2 text-sm font-semibold">프로젝트 성과</div>
                  <p className="text-sm text-muted-foreground">
                    {project.result}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* All Projects */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            전체 프로젝트
          </h2>
          <p className="text-muted-foreground">
            다양한 업종과 규모의 프로젝트 경험을 보유하고 있습니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4">
                  <Badge variant="outline" className="mb-2">
                    {project.category}
                  </Badge>
                  <h3 className="text-lg font-bold">{project.title}</h3>
                </div>
                <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3 w-3" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    <span>{project.date}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Client Types */}
      <section className="mb-20 rounded-lg bg-muted/50 p-8 md:p-12">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            고객사 업종
          </h2>
          <p className="text-muted-foreground">
            다양한 업종의 고객사에 서비스를 제공하고 있습니다
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {clientTypes.map((type, index) => (
            <div
              key={index}
              className="rounded-lg bg-background p-4 text-center"
            >
              <div className="mb-2 text-2xl font-bold text-primary">
                {type.count}+
              </div>
              <div className="font-semibold">{type.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            고객 후기
          </h2>
          <p className="text-muted-foreground">
            Fire Guard와 함께한 고객들의 생생한 후기입니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="mb-1 font-bold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </div>
                </div>
                <p className="text-sm italic text-muted-foreground">
                  "{testimonial.content}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold">
            귀하의 프로젝트를 시작하세요
          </h2>
          <p className="mb-8 text-muted-foreground">
            전문가와 상담하여 귀하의 시설에 최적화된 소방점검 서비스를
            제공받으세요
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                무료 상담 신청 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">
                서비스 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const statistics = [
  { value: '1,500+', label: '완료 프로젝트' },
  { value: '500+', label: '신뢰 고객사' },
  { value: '99.8%', label: '고객 만족도' },
  { value: '24/7', label: '긴급 지원' },
];

const featuredProjects = [
  {
    category: '오피스',
    title: 'A타워 종합소방점검',
    location: '서울시 강남구',
    date: '2024. 09',
    description:
      '지상 25층 규모의 업무시설에 대한 종합소방점검 및 유지보수 프로젝트',
    services: [
      '종합정밀점검 수행',
      '노후 감지기 200개 교체',
      '소화펌프 성능 개선',
      '비상발전기 정비',
    ],
    result:
      '전체 소방시설의 정상 작동 확인 및 관계기관 적합 판정. 3년 장기 유지보수 계약 체결',
  },
  {
    category: '복합시설',
    title: 'B복합쇼핑몰 소방시스템 개선',
    location: '경기도 성남시',
    date: '2024. 07',
    description:
      '대형 복합쇼핑몰의 소방시설 전면 점검 및 시스템 개선 프로젝트',
    services: [
      '전체 소방시설 정밀진단',
      '스프링클러 헤드 500개 교체',
      '화재감지 시스템 업그레이드',
      '비상방송설비 신규 설치',
    ],
    result:
      '화재 대응 능력 50% 향상. 소방청 우수시설 인증 획득',
  },
  {
    category: '제조시설',
    title: 'C산업단지 소방안전관리',
    location: '인천시 남동구',
    date: '2024. 05',
    description: '대규모 제조시설의 종합 소방안전관리 서비스 제공',
    services: [
      '월간 정기점검 실시',
      '위험물 저장시설 특별점검',
      '직원 소방안전교육',
      '비상대응 매뉴얼 작성',
    ],
    result:
      '무사고 운영 달성. 산업안전보건공단 안전관리 우수사업장 선정',
  },
  {
    category: '의료시설',
    title: 'D병원 소방시설 현대화',
    location: '서울시 송파구',
    date: '2024. 03',
    description: '종합병원의 노후 소방시설 교체 및 현대화 프로젝트',
    services: [
      '전체 감지설비 교체',
      '소화설비 성능 개선',
      '24시간 모니터링 시스템 구축',
      '의료진 대상 소방교육',
    ],
    result:
      '의료기관 인증 평가 만점. 환자 안전 수준 대폭 향상',
  },
];

const allProjects = [
  {
    category: '호텔',
    title: 'E호텔 정기점검',
    location: '부산시 해운대구',
    date: '2024. 08',
    highlights: [
      '15층 규모 호텔 전체 점검',
      '객실 감지기 300개 점검',
      '비상구 유도등 교체',
    ],
  },
  {
    category: '학교',
    title: 'F대학교 소방시설 관리',
    location: '대전시 유성구',
    date: '2024. 06',
    highlights: [
      '캠퍼스 전체 소방시설 점검',
      '기숙사 안전점검',
      '학생 대상 소방교육',
    ],
  },
  {
    category: '아파트',
    title: 'G아파트 단지 점검',
    location: '서울시 강동구',
    date: '2024. 04',
    highlights: [
      '1,000세대 규모 단지',
      '지하주차장 소화설비 점검',
      '각 동별 순차 점검',
    ],
  },
  {
    category: '물류센터',
    title: 'H물류센터 점검',
    location: '경기도 이천시',
    date: '2024. 02',
    highlights: [
      '대형 물류창고 점검',
      '자동화 설비 연동 확인',
      '위험물 저장구역 특별점검',
    ],
  },
  {
    category: '문화시설',
    title: 'I공연장 소방관리',
    location: '서울시 중구',
    date: '2024. 01',
    highlights: [
      '대형 공연장 점검',
      '무대 설비 안전점검',
      '관람객 대피 시스템 점검',
    ],
  },
  {
    category: '체육시설',
    title: 'J스포츠센터 점검',
    location: '경기도 수원시',
    date: '2023. 12',
    highlights: [
      '종합 체육시설 점검',
      '수영장 소방설비 점검',
      '관중석 안전설비 점검',
    ],
  },
];

const clientTypes = [
  { count: '150', label: '오피스 빌딩' },
  { count: '100', label: '상업시설' },
  { count: '80', label: '제조/물류' },
  { count: '170', label: '기타 시설' },
];

const testimonials = [
  {
    author: '김영수 차장',
    company: 'A타워 관리팀',
    content:
      '체계적이고 꼼꼼한 점검으로 항상 만족하고 있습니다. 문제 발생 시 신속한 대응도 인상적입니다.',
  },
  {
    author: '이미경 부장',
    company: 'B쇼핑몰 운영팀',
    content:
      '복잡한 복합시설을 완벽하게 관리해주셔서 감사합니다. 전문성과 책임감이 느껴집니다.',
  },
  {
    author: '박준호 대표',
    company: 'C제조 안전팀',
    content:
      '산업시설의 특성을 잘 이해하고 맞춤형 서비스를 제공해주십니다. 믿고 맡길 수 있습니다.',
  },
];
