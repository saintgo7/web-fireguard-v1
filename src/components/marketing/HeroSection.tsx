'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, CheckCircle, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  '24시간 긴급 출동 서비스',
  '전문 소방기술사 보유',
  '10년 이상 경력 전문가',
  '정부 인증 업체',
];

export default function HeroSection() {
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/50">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              <span>대한민국 1위 소방점검 전문기업</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                안전한 내일을 위한
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                  전문 소방점검
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                체계적인 점검 시스템과 전문가 팀으로 귀하의 시설을 안전하게
                보호합니다. 지금 바로 무료 견적을 받아보세요.
              </p>
            </div>

            {/* Rotating Features */}
            <div className="h-8">
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className={cn(
                    'flex items-center space-x-2 transition-all duration-500',
                    index === currentFeature
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 absolute'
                  )}
                >
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm md:text-base font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base" asChild>
                <Link href="/quote">
                  무료 견적 받기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base"
                asChild
              >
                <Link href="/services">
                  서비스 둘러보기
                </Link>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground pt-4 border-t">
              <Phone className="h-4 w-4" />
              <span>긴급 문의:</span>
              <a
                href="tel:02-1234-5678"
                className="font-semibold text-foreground hover:text-primary transition-colors"
              >
                02-1234-5678
              </a>
              <span className="text-xs">(24시간 상담 가능)</span>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Stat Card 1 */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-card border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    10+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    전문 경력 연수
                  </div>
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="relative group mt-8">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-card border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    5,000+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    완료된 점검 건수
                  </div>
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-card border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    98%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    고객 만족도
                  </div>
                </div>
              </div>

              {/* Stat Card 4 */}
              <div className="relative group mt-8">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-card border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    24/7
                  </div>
                  <div className="text-sm text-muted-foreground">
                    긴급 출동 지원
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce">
              인증된 전문가
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-auto"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="currentColor"
            className="text-background"
          />
        </svg>
      </div>
    </section>
  );
}
