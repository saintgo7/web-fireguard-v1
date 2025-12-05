import { Metadata } from 'next';
import HeroSection from '@/components/marketing/HeroSection';
import ServicesSection from '@/components/marketing/ServicesSection';
import FeaturesSection from '@/components/marketing/FeaturesSection';
import TestimonialsSection from '@/components/marketing/TestimonialsSection';
import CTASection from '@/components/marketing/CTASection';

export const metadata: Metadata = {
  title: '홈',
  description:
    'Fire Guard는 소방시설 점검, 유지보수, 보고서 작성을 하나로 통합한 스마트 소방점검 관리 시스템입니다.',
  openGraph: {
    title: 'Fire Guard - 소방점검 관리의 새로운 표준',
    description:
      '효율적인 소방점검 관리를 위한 통합 솔루션. 점검 스케줄링, 보고서 자동화, 실시간 모니터링을 제공합니다.',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
