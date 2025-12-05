'use client';

import Link from 'next/link';
import { ArrowRight, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-orange-500 via-red-500 to-red-600 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Content */}
          <div className="text-center mb-12 text-white">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              지금 바로 무료 견적을 받아보세요
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              전문가가 직접 상담해드리며, 귀하의 시설에 최적화된
              점검 계획을 제안해드립니다.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              variant="secondary"
              className="text-base bg-white hover:bg-white/90 text-primary shadow-xl"
              asChild
            >
              <Link href="/quote">
                무료 견적 받기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/contact">문의하기</Link>
            </Button>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Phone */}
            <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
              <CardContent className="p-6 text-center text-white">
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm mb-2 text-white/80">전화 상담</div>
                <a
                  href="tel:02-1234-5678"
                  className="text-lg font-bold hover:underline"
                >
                  02-1234-5678
                </a>
                <div className="text-xs text-white/60 mt-1">
                  평일 09:00 - 18:00
                </div>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
              <CardContent className="p-6 text-center text-white">
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm mb-2 text-white/80">이메일 문의</div>
                <a
                  href="mailto:info@fireguard.co.kr"
                  className="text-lg font-bold hover:underline break-all"
                >
                  info@fireguard.co.kr
                </a>
                <div className="text-xs text-white/60 mt-1">
                  24시간 이내 답변
                </div>
              </CardContent>
            </Card>

            {/* Live Chat */}
            <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
              <CardContent className="p-6 text-center text-white">
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                </div>
                <div className="text-sm mb-2 text-white/80">
                  실시간 채팅
                </div>
                <button className="text-lg font-bold hover:underline">
                  채팅 상담 시작
                </button>
                <div className="text-xs text-white/60 mt-1">
                  즉시 응답 가능
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Text */}
          <div className="text-center mt-12 text-white/80 text-sm">
            <p className="mb-2">
              <strong className="text-white">긴급 출동:</strong> 24시간
              365일 대기 중
            </p>
            <p>
              견적 요청 후 <strong className="text-white">1시간 이내</strong>{' '}
              전문가가 연락드립니다
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-auto"
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 43.3C840 46.7 960 53.3 1080 56.7C1200 60 1320 60 1380 60L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
