'use client';

import Link from 'next/link';
import {
  Calendar,
  Clock,
  Search,
  Zap,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  href: string;
  badge?: string;
  color: string;
}

const services: Service[] = [
  {
    title: '정기점검',
    description:
      '법정 의무 점검으로 반기별 또는 연간 정기적인 소방시설 점검을 실시합니다.',
    icon: Calendar,
    features: [
      '반기별 정기 점검',
      '법규 준수 확인',
      '상세한 점검 보고서',
      '개선 사항 제안',
    ],
    href: '/services/regular',
    badge: '필수',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: '수시점검',
    description:
      '시설 변경, 증축 등 필요시 즉시 실시하는 맞춤형 소방점검 서비스입니다.',
    icon: Clock,
    features: [
      '24시간 긴급 출동',
      '신속한 점검 진행',
      '즉시 개선 지원',
      '유연한 일정 조율',
    ],
    href: '/services/occasional',
    badge: '긴급',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: '종합정밀점검',
    description:
      '소방시설의 전반적인 상태를 면밀히 검사하는 전문적인 종합 점검입니다.',
    icon: Search,
    features: [
      '전문가 종합 진단',
      '정밀 성능 측정',
      '3D 도면 작성',
      '장기 유지 계획',
    ],
    href: '/services/comprehensive',
    badge: '전문',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: '작동기능점검',
    description:
      '소방시설의 실제 작동 상태를 확인하고 성능을 테스트하는 점검입니다.',
    icon: Zap,
    features: [
      '실제 작동 테스트',
      '성능 검증',
      '작동 오류 수정',
      '즉시 보고 시스템',
    ],
    href: '/services/functional',
    color: 'from-green-500 to-emerald-500',
  },
];

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            전문 소방점검 서비스
          </h2>
          <p className="text-lg text-muted-foreground">
            다양한 점검 서비스로 귀하의 시설을 안전하게 보호합니다.
            각 서비스는 전문가가 직접 수행하며, 법규 준수와 안전을
            보장합니다.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />

                <CardHeader className="space-y-4">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Title & Badge */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{service.title}</h3>
                      {service.badge && (
                        <Badge
                          variant="secondary"
                          className={`bg-gradient-to-r ${service.color} text-white border-0`}
                        >
                          {service.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start space-x-2 text-sm"
                      >
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-primary/10 group-hover:text-primary"
                    asChild
                  >
                    <Link href={service.href}>
                      자세히 보기
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            어떤 점검이 필요한지 잘 모르시겠나요?
          </p>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">
              전문가 상담받기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
