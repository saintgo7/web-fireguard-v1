'use client';

import Link from 'next/link';
import {
  Flame,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const footerLinks = {
  services: [
    { label: '정기점검', href: '/services/regular' },
    { label: '수시점검', href: '/services/occasional' },
    { label: '종합정밀점검', href: '/services/comprehensive' },
    { label: '작동기능점검', href: '/services/functional' },
  ],
  company: [
    { label: '회사소개', href: '/about' },
    { label: '오시는 길', href: '/contact' },
    { label: '채용정보', href: '/careers' },
    { label: '공지사항', href: '/notices' },
  ],
  support: [
    { label: '고객지원', href: '/support' },
    { label: '자주 묻는 질문', href: '/faq' },
    { label: '이용약관', href: '/terms' },
    { label: '개인정보처리방침', href: '/privacy' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
  { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' },
];

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Fire Guard</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              대한민국 1위 소방시설 점검 전문 기업. 안전한 환경을 위해
              최선을 다하겠습니다.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground">
                  서울특별시 강남구 테헤란로 123 ABC빌딩 5층
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a
                  href="tel:02-1234-5678"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  02-1234-5678
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a
                  href="mailto:info@fireguard.co.kr"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  info@fireguard.co.kr
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm font-semibold mb-2">뉴스레터 구독</h3>
              <div className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="이메일 주소"
                  className="max-w-[200px]"
                />
                <Button size="sm">구독</Button>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">서비스</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">회사</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">고객지원</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Fire Guard. All rights
              reserved.
            </p>
            <p className="mt-1">
              사업자등록번호: 123-45-67890 | 대표: 홍길동
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Business Info */}
        <div className="mt-4 text-xs text-muted-foreground text-center md:text-left">
          <p>
            통신판매업신고: 제2024-서울강남-12345호 | 개인정보관리책임자:
            김철수
          </p>
          <p className="mt-1">
            고객센터: 평일 09:00 - 18:00 (주말 및 공휴일 휴무)
          </p>
        </div>
      </div>
    </footer>
  );
}
