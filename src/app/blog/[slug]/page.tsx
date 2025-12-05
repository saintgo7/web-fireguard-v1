import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '블로그 포스트',
  description: '소방안전에 관한 유용한 정보를 확인하세요.',
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  // 실제로는 params.slug를 사용하여 데이터를 가져옵니다
  const post = {
    slug: params.slug,
    title: '2024년 소방시설법 개정 주요 내용',
    excerpt:
      '올해 개정된 소방시설법의 주요 변경 사항과 건물주가 알아야 할 핵심 내용을 정리했습니다.',
    category: '법규 정보',
    date: '2024년 10월 10일',
    author: '김철수',
    readTime: '5분',
  };

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              블로그로 돌아가기
            </Button>
          </Link>
        </div>

        {/* Header */}
        <article>
          <header className="mb-8">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.readTime} 읽기
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="mb-12 aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-primary/5" />

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <p className="lead">
              {post.excerpt}
            </p>

            <h2>개정 배경</h2>
            <p>
              2024년 소방시설법 개정은 최근 증가하는 화재 사고와 건축물의
              대형화, 복잡화에 대응하기 위해 이루어졌습니다. 특히 기존 법규의
              사각지대를 보완하고, 최신 기술을 반영하여 더욱 효과적인 화재 예방
              체계를 구축하는 것을 목표로 하고 있습니다.
            </p>

            <h2>주요 변경 사항</h2>

            <h3>1. 점검 주기 조정</h3>
            <p>
              특정소방대상물의 점검 주기가 세분화되었습니다. 건물의 용도와
              규모에 따라 차등화된 점검 주기가 적용되며, 고위험 시설의 경우 더
              자주 점검을 받아야 합니다.
            </p>
            <ul>
              <li>대형 상업시설: 월 1회 이상 정기점검</li>
              <li>일반 업무시설: 분기 1회 이상 정기점검</li>
              <li>주거시설: 반기 1회 이상 정기점검</li>
            </ul>

            <h3>2. 자동화재탐지설비 기준 강화</h3>
            <p>
              자동화재탐지설비의 설치 기준이 강화되어, 더 작은 규모의 건물에도
              의무 설치가 적용됩니다. 또한 감지기의 성능 기준도 상향 조정되어
              더욱 신속하고 정확한 화재 감지가 가능해집니다.
            </p>

            <h3>3. 디지털 점검 시스템 도입</h3>
            <p>
              점검 기록의 전산화가 의무화되어, 모든 점검 내역이 디지털로
              기록되고 관리되어야 합니다. 이를 통해 점검 이력의 투명성이
              높아지고, 관리의 효율성이 크게 향상될 것으로 기대됩니다.
            </p>

            <h2>시행 시기 및 유예 기간</h2>
            <p>
              개정된 법규는 2024년 하반기부터 단계적으로 시행됩니다. 기존
              건물에 대해서는 1년의 유예 기간이 주어지며, 이 기간 동안 시설
              보완 및 시스템 구축을 완료해야 합니다.
            </p>

            <h2>건물주가 준비해야 할 사항</h2>
            <ol>
              <li>
                현재 소방시설의 현황을 파악하고, 개정 법규에 적합한지 점검
              </li>
              <li>필요한 경우 시설 보완 계획 수립 및 예산 확보</li>
              <li>
                디지털 점검 시스템 도입을 위한 관리 체계 구축
              </li>
              <li>전문 업체와 상담하여 맞춤형 대응 방안 마련</li>
            </ol>

            <h2>결론</h2>
            <p>
              이번 소방시설법 개정은 건물주에게 추가적인 부담이 될 수 있지만,
              장기적으로는 화재로부터 생명과 재산을 보호하는 데 큰 도움이 될
              것입니다. 조기에 법규를 이해하고 대응 방안을 마련하는 것이
              중요합니다.
            </p>
          </div>

          {/* Share Buttons */}
          <Separator className="my-12" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Share2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold">공유하기:</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-bold">관련 게시물</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedPosts.map((post, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="mb-3 text-lg font-bold">{post.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="link" className="h-auto p-0">
                      더 읽기 →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const relatedPosts = [
  {
    title: '소방시설 점검 체크리스트',
    excerpt: '정기점검 시 확인해야 할 주요 항목들을 정리했습니다.',
    category: '점검 가이드',
    slug: 'inspection-checklist',
  },
  {
    title: '화재안전관리자의 역할과 책임',
    excerpt: '법적으로 요구되는 화재안전관리자의 역할을 알아봅니다.',
    category: '법규 정보',
    slug: 'fire-safety-manager-role',
  },
];
