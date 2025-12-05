'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  position: string;
  avatar?: string;
  rating: number;
  content: string;
  service: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: '김철수',
    company: '서울빌딩관리',
    position: '시설관리팀장',
    rating: 5,
    content:
      '10년 넘게 다양한 업체와 일했지만, Fire Guard만큼 전문적이고 체계적인 곳은 처음입니다. 점검 후 상세한 보고서와 개선 방안 제시가 특히 좋았습니다.',
    service: '정기점검',
  },
  {
    id: 2,
    name: '이영희',
    company: '글로벌 호텔',
    position: '안전관리자',
    rating: 5,
    content:
      '24시간 긴급 출동 서비스 덕분에 야간 화재경보 오작동 시에도 신속하게 대응할 수 있었습니다. 전문가의 빠른 조치에 감사드립니다.',
    service: '수시점검',
  },
  {
    id: 3,
    name: '박민수',
    company: '테크파크',
    position: '건물주',
    rating: 5,
    content:
      '종합정밀점검을 통해 미처 발견하지 못했던 문제점들을 찾아내고 해결할 수 있었습니다. 3D 도면과 장기 유지 계획까지 제공해주셔서 매우 만족합니다.',
    service: '종합정밀점검',
  },
  {
    id: 4,
    name: '최지훈',
    company: '스마트팩토리',
    position: '공장장',
    rating: 5,
    content:
      '작동기능점검을 통해 모든 소방시설이 정상 작동하는지 확인할 수 있었습니다. 즉각적인 보고 시스템으로 실시간 점검 현황을 파악할 수 있어 편리했습니다.',
    service: '작동기능점검',
  },
  {
    id: 5,
    name: '정수진',
    company: '메디컬센터',
    position: '안전담당',
    rating: 5,
    content:
      '의료시설 특성상 높은 안전 기준이 필요한데, Fire Guard의 꼼꼼한 점검과 전문적인 조언으로 모든 법규를 완벽하게 준수할 수 있었습니다.',
    service: '정기점검',
  },
  {
    id: 6,
    name: '한동욱',
    company: '쇼핑몰',
    position: '운영본부장',
    rating: 5,
    content:
      '대형 쇼핑몰이라 점검 범위가 넓었지만, 체계적인 일정 관리로 영업에 지장 없이 점검을 완료했습니다. 고객 응대도 매우 친절했습니다.',
    service: '종합정밀점검',
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 3;
  const maxIndex = Math.max(
    0,
    testimonials.length - testimonialsPerPage
  );

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">
            Customer Reviews
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            고객님들의 생생한 후기
          </h2>
          <p className="text-lg text-muted-foreground">
            실제 고객님들의 경험을 통해 Fire Guard의 전문성과 신뢰성을
            확인하세요.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
            <Button
              variant="outline"
              size="icon"
              className="pointer-events-auto -translate-x-4 md:-translate-x-12 bg-background shadow-lg"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="pointer-events-auto translate-x-4 md:translate-x-12 bg-background shadow-lg"
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Testimonials Grid */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / testimonialsPerPage)}%)`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      {/* Quote Icon */}
                      <div className="mb-4">
                        <Quote className="h-8 w-8 text-primary/20" />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>

                      {/* Content */}
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-4">
                        {testimonial.content}
                      </p>

                      {/* Service Badge */}
                      <Badge
                        variant="secondary"
                        className="mb-4 bg-primary/10 text-primary hover:bg-primary/20"
                      >
                        {testimonial.service}
                      </Badge>

                      {/* Author Info */}
                      <div className="flex items-center space-x-3 pt-4 border-t">
                        <Avatar>
                          {testimonial.avatar && (
                            <AvatarImage src={testimonial.avatar} />
                          )}
                          <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-600 text-white">
                            {getInitials(testimonial.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-sm">
                            {testimonial.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {testimonial.position}, {testimonial.company}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  'h-2 rounded-full transition-all',
                  index === currentIndex
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-lg bg-muted/50">
            <div className="text-3xl font-bold text-primary mb-2">
              1,200+
            </div>
            <div className="text-sm text-muted-foreground">
              만족한 고객
            </div>
          </div>
          <div className="text-center p-6 rounded-lg bg-muted/50">
            <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-sm text-muted-foreground">
              평균 평점
            </div>
          </div>
          <div className="text-center p-6 rounded-lg bg-muted/50">
            <div className="text-3xl font-bold text-primary mb-2">95%</div>
            <div className="text-sm text-muted-foreground">
              재이용률
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
