import { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Award,
  Users,
  Target,
  TrendingUp,
  Shield,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '회사소개',
  description:
    'Fire Guard는 소방안전 분야의 전문가들이 모여 만든 혁신적인 소방점검 관리 솔루션입니다.',
};

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Company Introduction */}
      <section className="mb-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <Badge className="mb-4">ABOUT US</Badge>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                안전한 대한민국을 만드는
                <br />
                <span className="text-primary">소방안전 파트너</span>
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Fire Guard는 2015년 설립 이래 소방안전 분야에서 축적한 전문성과
              최첨단 기술을 결합하여, 대한민국의 소방안전 관리 수준을 한 단계
              높이는 데 기여하고 있습니다.
            </p>
            <p className="text-lg text-muted-foreground">
              우리는 단순한 점검 서비스를 넘어, 고객의 안전을 최우선으로
              생각하며 체계적이고 효율적인 소방안전 관리 솔루션을 제공합니다.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div>
                <div className="text-3xl font-bold text-primary">1,500+</div>
                <div className="text-sm text-muted-foreground">
                  누적 점검 건수
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">신뢰 고객사</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">99.8%</div>
                <div className="text-sm text-muted-foreground">고객 만족도</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">긴급 지원</div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] overflow-hidden rounded-lg lg:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="h-64 w-64 text-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <Badge className="mb-4">VISION & MISSION</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            비전과 미션
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">비전</h3>
              <p className="text-muted-foreground">
                대한민국 최고의 소방안전 관리 플랫폼이 되어, 모든 건물과
                시설이 안전하게 관리되는 세상을 만듭니다.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">미션</h3>
              <p className="text-muted-foreground">
                혁신적인 기술과 전문성을 바탕으로 효율적이고 신뢰할 수 있는
                소방점검 서비스를 제공하여, 화재로부터 생명과 재산을 보호합니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <Badge className="mb-4">CORE VALUES</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            핵심 가치
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {coreValues.map((value, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  {value.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Company History */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <Badge className="mb-4">HISTORY</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            연혁
          </h2>
        </div>
        <div className="space-y-8">
          {history.map((item, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.year.slice(-2)}
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-2 text-xl font-bold">{item.year}</div>
                <ul className="space-y-2">
                  {item.events.map((event, eventIndex) => (
                    <li
                      key={eventIndex}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-20">
        <div className="mb-12 text-center">
          <Badge className="mb-4">CERTIFICATIONS</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            자격증 및 인증
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fire Guard는 다양한 자격증과 인증을 보유한 전문 인력으로 구성되어
            있습니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 font-bold">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {cert.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <div className="mb-12 text-center">
          <Badge className="mb-4">TEAM</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            전문가 팀
          </h2>
          <p className="mt-4 text-muted-foreground">
            풍부한 경험과 전문성을 갖춘 소방안전 전문가들이 함께 합니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((member, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <h3 className="mb-1 text-xl font-bold">{member.name}</h3>
                <p className="mb-3 text-sm text-primary">{member.position}</p>
                <p className="text-sm text-muted-foreground">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

const coreValues = [
  {
    icon: <Shield className="h-6 w-6 text-primary" />,
    title: '안전 최우선',
    description:
      '모든 결정과 행동에서 안전을 최우선으로 고려하며, 타협하지 않는 품질 기준을 유지합니다.',
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: '고객 중심',
    description:
      '고객의 니즈를 깊이 이해하고, 맞춤형 솔루션을 제공하여 최고의 만족도를 실현합니다.',
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-primary" />,
    title: '혁신과 발전',
    description:
      '끊임없는 연구개발과 기술 혁신을 통해 업계를 선도하는 서비스를 제공합니다.',
  },
];

const history = [
  {
    year: '2024',
    events: [
      'AI 기반 화재 위험도 예측 시스템 도입',
      '누적 점검 건수 1,500건 돌파',
      'ISO 9001 품질경영시스템 인증 획득',
    ],
  },
  {
    year: '2022',
    events: [
      '모바일 앱 출시 및 실시간 점검 시스템 구축',
      '신규 고객사 200개 돌파',
      '우수 소방안전 관리업체 선정',
    ],
  },
  {
    year: '2020',
    events: [
      'Fire Guard 플랫폼 정식 론칭',
      '대기업 및 공공기관 납품 실적 확대',
      '24시간 긴급 대응 시스템 구축',
    ],
  },
  {
    year: '2018',
    events: [
      '소방점검 자동화 시스템 개발 시작',
      '전문 인력 20명 규모로 확대',
      '주요 산업단지 점검 계약 체결',
    ],
  },
  {
    year: '2015',
    events: [
      '회사 설립 및 소방시설관리업 등록',
      '첫 고객사 소방점검 서비스 제공',
      '전문 점검팀 구성',
    ],
  },
];

const certifications = [
  {
    title: '소방시설관리업',
    description: '소방청 등록',
  },
  {
    title: '소방안전관리자',
    description: '1급/2급 보유',
  },
  {
    title: '전기안전관리자',
    description: '전기 분야 전문',
  },
  {
    title: 'ISO 9001',
    description: '품질경영시스템',
  },
];

const team = [
  {
    name: '김철수',
    position: '대표이사',
    description:
      '20년 경력의 소방안전 전문가. 대형 건축물 소방시설 설계 및 감리 경험 보유',
  },
  {
    name: '이영희',
    position: '기술이사',
    description:
      '소방기술사 자격 보유. 15년간 소방시설 점검 및 유지보수 분야 전문',
  },
  {
    name: '박민수',
    position: '운영본부장',
    description:
      '소방안전관리자 1급. 산업시설 및 특수건축물 점검 전문가',
  },
];
