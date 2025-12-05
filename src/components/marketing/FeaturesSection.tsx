'use client';

import {
  Shield,
  Award,
  Clock,
  Users,
  FileCheck,
  HeadphonesIcon,
  TrendingUp,
  Lock,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const features: Feature[] = [
  {
    title: '전문 인증 기술진',
    description:
      '소방기술사 및 소방설비기사 자격을 보유한 전문가들이 직접 점검을 수행합니다.',
    icon: Award,
    color: 'from-amber-500 to-orange-500',
  },
  {
    title: '신속한 대응',
    description:
      '24시간 긴급 출동 시스템으로 언제든지 빠르게 대응하여 안전을 지켜드립니다.',
    icon: Clock,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: '체계적인 관리',
    description:
      '디지털 점검 시스템으로 모든 점검 내역을 체계적으로 관리하고 추적합니다.',
    icon: FileCheck,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: '10년 이상 경력',
    description:
      '풍부한 경험과 노하우로 다양한 시설의 소방점검을 완벽하게 수행합니다.',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: '맞춤형 솔루션',
    description:
      '각 시설의 특성에 맞는 최적화된 점검 계획과 안전 관리 방안을 제공합니다.',
    icon: Users,
    color: 'from-indigo-500 to-blue-500',
  },
  {
    title: '완벽한 보안',
    description:
      '고객 정보와 점검 데이터를 철저하게 보호하며 보안을 최우선으로 합니다.',
    icon: Lock,
    color: 'from-red-500 to-rose-500',
  },
  {
    title: '정부 인증 업체',
    description:
      '소방청 정식 등록 업체로서 법규에 완벽하게 준수하는 점검을 제공합니다.',
    icon: Shield,
    color: 'from-teal-500 to-cyan-500',
  },
  {
    title: '365일 고객지원',
    description:
      '연중무휴 고객 상담 센터를 통해 언제든지 문의하고 지원받을 수 있습니다.',
    icon: HeadphonesIcon,
    color: 'from-violet-500 to-purple-500',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fire Guard를 선택해야 하는 이유
          </h2>
          <p className="text-lg text-muted-foreground">
            전문성, 신뢰성, 그리고 고객 만족을 최우선으로 하는
            Fire Guard의 차별화된 강점을 확인하세요.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-card/50 backdrop-blur"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />

                <CardHeader>
                  {/* Icon Container */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold">{feature.title}</h3>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 translate-x-10 -translate-y-10 opacity-10">
                  <div
                    className={`w-full h-full rounded-full bg-gradient-to-br ${feature.color}`}
                  />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              10+
            </div>
            <div className="text-sm text-muted-foreground">
              전문 경력 연수
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              5,000+
            </div>
            <div className="text-sm text-muted-foreground">
              완료된 점검
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              98%
            </div>
            <div className="text-sm text-muted-foreground">
              고객 만족도
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              24/7
            </div>
            <div className="text-sm text-muted-foreground">
              긴급 출동
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
