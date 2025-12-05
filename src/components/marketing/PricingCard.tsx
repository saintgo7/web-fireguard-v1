'use client';

import Link from 'next/link';
import { Check, X, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Feature {
  name: string;
  included: boolean;
}

export interface PricingPlan {
  name: string;
  description: string;
  price: string;
  period: string;
  features: Feature[];
  highlighted?: boolean;
  badge?: string;
  color: string;
}

interface PricingCardProps {
  plan: PricingPlan;
  className?: string;
}

export default function PricingCard({ plan, className }: PricingCardProps) {
  return (
    <Card
      className={cn(
        'relative overflow-hidden transition-all duration-300 hover:shadow-xl',
        plan.highlighted &&
          'border-primary shadow-lg scale-105 md:scale-110 z-10',
        className
      )}
    >
      {/* Highlight Badge */}
      {plan.badge && (
        <div className="absolute top-0 right-0">
          <Badge
            className={`rounded-none rounded-bl-lg bg-gradient-to-r ${plan.color} text-white border-0`}
          >
            {plan.badge}
          </Badge>
        </div>
      )}

      {/* Popular Banner */}
      {plan.highlighted && (
        <div className={`bg-gradient-to-r ${plan.color} text-white py-2 px-4`}>
          <div className="flex items-center justify-center space-x-2">
            <Star className="h-4 w-4" />
            <span className="text-sm font-semibold">가장 인기있는 플랜</span>
            <Star className="h-4 w-4" />
          </div>
        </div>
      )}

      <CardHeader className="text-center pb-8 pt-10">
        {/* Plan Name */}
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <p className="text-sm text-muted-foreground mb-6">
          {plan.description}
        </p>

        {/* Price */}
        <div className="space-y-2">
          <div className="flex items-end justify-center">
            {plan.price === '문의' ? (
              <div className="text-4xl font-bold">문의</div>
            ) : (
              <>
                <span className="text-4xl md:text-5xl font-bold">
                  {plan.price}
                </span>
                <span className="text-xl text-muted-foreground ml-1">원</span>
              </>
            )}
          </div>
          <div className="text-sm text-muted-foreground">{plan.period}</div>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-8">
        {/* Features List */}
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              {feature.included ? (
                <div
                  className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center mt-0.5`}
                >
                  <Check className="h-3 w-3 text-white" />
                </div>
              ) : (
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-muted flex items-center justify-center mt-0.5">
                  <X className="h-3 w-3 text-muted-foreground" />
                </div>
              )}
              <span
                className={cn(
                  'text-sm',
                  feature.included
                    ? 'text-foreground'
                    : 'text-muted-foreground line-through'
                )}
              >
                {feature.name}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <Button
          className={cn(
            'w-full',
            plan.highlighted && `bg-gradient-to-r ${plan.color} hover:opacity-90`
          )}
          variant={plan.highlighted ? 'default' : 'outline'}
          size="lg"
          asChild
        >
          <Link href="/quote">
            {plan.price === '문의' ? '상담 신청' : '시작하기'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>

      {/* Decorative Element */}
      {plan.highlighted && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-red-600" />
      )}
    </Card>
  );
}

// Example usage component
export function PricingSection() {
  const plans: PricingPlan[] = [
    {
      name: '기본',
      description: '소규모 시설을 위한 기본 점검',
      price: '300,000',
      period: '/ 회',
      color: 'from-blue-500 to-cyan-500',
      features: [
        { name: '정기점검 (반기 1회)', included: true },
        { name: '기본 보고서 제공', included: true },
        { name: '이메일 지원', included: true },
        { name: '수시점검', included: false },
        { name: '24시간 긴급 출동', included: false },
        { name: '전담 매니저', included: false },
        { name: '3D 도면 작성', included: false },
      ],
    },
    {
      name: '프로',
      description: '중규모 시설을 위한 전문 점검',
      price: '700,000',
      period: '/ 회',
      highlighted: true,
      badge: '추천',
      color: 'from-orange-500 to-red-600',
      features: [
        { name: '정기점검 (분기 1회)', included: true },
        { name: '상세 보고서 제공', included: true },
        { name: '전화/이메일 지원', included: true },
        { name: '수시점검 (연 2회)', included: true },
        { name: '24시간 긴급 출동', included: true },
        { name: '전담 매니저', included: false },
        { name: '3D 도면 작성', included: false },
      ],
    },
    {
      name: '엔터프라이즈',
      description: '대규모 시설을 위한 맞춤형 솔루션',
      price: '문의',
      period: '맞춤 제공',
      color: 'from-purple-500 to-pink-500',
      features: [
        { name: '정기점검 (월 1회)', included: true },
        { name: '종합정밀점검', included: true },
        { name: '24/7 프리미엄 지원', included: true },
        { name: '무제한 수시점검', included: true },
        { name: '24시간 긴급 출동', included: true },
        { name: '전담 매니저', included: true },
        { name: '3D 도면 작성', included: true },
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">
            Pricing Plans
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            합리적인 가격의 점검 서비스
          </h2>
          <p className="text-lg text-muted-foreground">
            시설 규모와 요구사항에 맞는 최적의 플랜을 선택하세요.
            모든 플랜은 전문가의 직접 점검을 포함합니다.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center text-sm text-muted-foreground max-w-2xl mx-auto">
          <p className="mb-2">
            * 모든 가격은 VAT 별도이며, 시설 규모와 조건에 따라 조정될 수
            있습니다.
          </p>
          <p>
            정확한 견적은{' '}
            <Link href="/quote" className="text-primary hover:underline">
              무료 견적 신청
            </Link>
            을 통해 확인하실 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
