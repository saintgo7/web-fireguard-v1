import { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: '블로그',
  description: '소방안전에 관한 유용한 정보와 팁을 확인하세요.',
};

export default function BlogPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16 text-center">
        <Badge className="mb-4">BLOG</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          소방안전 블로그
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          소방안전에 관한 유용한 정보, 업계 트렌드, 전문가 팁을 공유합니다
        </p>
      </section>

      {/* Search */}
      <section className="mb-12">
        <div className="mx-auto max-w-2xl">
          <div className="flex gap-2">
            <Input
              type="search"
              placeholder="블로그 검색..."
              className="flex-1"
            />
            <Button className="gap-2">
              <Search className="h-4 w-4" />
              검색
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mb-12">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category, index) => (
            <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              {category}
            </Badge>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      <section className="mb-20">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 lg:aspect-auto" />
            <CardContent className="p-8 lg:p-12">
              <Badge className="mb-4">Featured</Badge>
              <h2 className="mb-4 text-3xl font-bold">
                2024년 소방시설법 개정 주요 내용
              </h2>
              <p className="mb-6 text-muted-foreground">
                올해 개정된 소방시설법의 주요 변경 사항과 건물주가 알아야 할
                핵심 내용을 정리했습니다. 법규 준수를 위해 꼭 확인하세요.
              </p>
              <div className="mb-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  2024년 10월 10일
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  김철수
                </span>
              </div>
              <Link href="/blog/fire-safety-law-2024">
                <Button className="gap-2">
                  자세히 읽기 <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </div>
        </Card>
      </section>

      {/* Blog Posts Grid */}
      <section>
        <div className="mb-8">
          <h2 className="text-2xl font-bold">최근 게시물</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-muted to-muted/50" />
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-3">
                  {post.category}
                </Badge>
                <h3 className="mb-3 text-xl font-bold">{post.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {post.author}
                  </span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="link" className="h-auto p-0 gap-2">
                    더 읽기 <ArrowRight className="h-3 w-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Load More */}
      <section className="mt-12 text-center">
        <Button variant="outline" size="lg">
          더 보기
        </Button>
      </section>
    </div>
  );
}

const categories = [
  '전체',
  '법규 정보',
  '점검 가이드',
  '안전 교육',
  '사례 연구',
  '기술 동향',
  '유지보수',
];

const blogPosts = [
  {
    title: '소화기 사용법 완벽 가이드',
    excerpt:
      '화재 발생 시 소화기를 올바르게 사용하는 방법을 단계별로 설명합니다.',
    category: '안전 교육',
    date: '2024.10.08',
    author: '이영희',
    slug: 'fire-extinguisher-guide',
  },
  {
    title: '겨울철 화재 예방 체크리스트',
    excerpt:
      '난방기 사용이 증가하는 겨울철, 화재를 예방하기 위한 필수 체크리스트입니다.',
    category: '점검 가이드',
    date: '2024.10.05',
    author: '박민수',
    slug: 'winter-fire-prevention',
  },
  {
    title: '상업시설 소방점검 사례 연구',
    excerpt:
      '대형 쇼핑몰의 소방점검 과정과 발견된 문제점, 해결 방법을 공유합니다.',
    category: '사례 연구',
    date: '2024.10.01',
    author: '김철수',
    slug: 'commercial-inspection-case',
  },
  {
    title: 'AI 기반 화재 감지 시스템 동향',
    excerpt:
      '최신 인공지능 기술을 활용한 화재 감지 시스템의 발전 동향을 살펴봅니다.',
    category: '기술 동향',
    date: '2024.09.28',
    author: '이영희',
    slug: 'ai-fire-detection',
  },
  {
    title: '스프링클러 유지보수 가이드',
    excerpt:
      '스프링클러 설비의 올바른 유지보수 방법과 주의사항을 알아봅니다.',
    category: '유지보수',
    date: '2024.09.25',
    author: '박민수',
    slug: 'sprinkler-maintenance',
  },
  {
    title: '화재 대피 훈련 실시 방법',
    excerpt:
      '효과적인 화재 대피 훈련을 실시하는 방법과 체크포인트를 소개합니다.',
    category: '안전 교육',
    date: '2024.09.20',
    author: '김철수',
    slug: 'fire-drill-guide',
  },
];
