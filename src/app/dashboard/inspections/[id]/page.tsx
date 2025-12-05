import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Edit,
  Download,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
  Building2,
  Calendar,
  FileText,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '점검 상세',
  description: '소방점검 상세 정보를 확인하세요.',
};

interface InspectionDetailPageProps {
  params: {
    id: string;
  };
}

export default function InspectionDetailPage({
  params,
}: InspectionDetailPageProps) {
  // 실제로는 params.id를 사용하여 데이터를 가져옵니다
  const inspection = {
    id: params.id,
    building: 'A타워 오피스',
    type: '정기점검',
    status: 'completed',
    date: '2024.10.15',
    inspector: '김철수',
    duration: '4시간',
    findings: 12,
    issues: 2,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/inspections">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              점검 상세 #{inspection.id}
            </h1>
            <p className="text-muted-foreground">{inspection.building}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Edit className="h-4 w-4" />
            수정
          </Button>
          <Button size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            보고서 다운로드
          </Button>
        </div>
      </div>

      {/* Status Card */}
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">건물</div>
                <div className="font-semibold">{inspection.building}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">점검 유형</div>
                <div className="font-semibold">{inspection.type}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">점검일</div>
                <div className="font-semibold">{inspection.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">점검자</div>
                <div className="font-semibold">{inspection.inspector}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inspection Results */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              점검 항목
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{inspection.findings}</div>
            <p className="text-sm text-muted-foreground">전체 점검 완료</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              문제 발견
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-500">
              {inspection.issues}
            </div>
            <p className="text-sm text-muted-foreground">조치 필요</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5 text-blue-500" />
              소요 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{inspection.duration}</div>
            <p className="text-sm text-muted-foreground">점검 시간</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Findings */}
      <Card>
        <CardHeader>
          <CardTitle>점검 결과 상세</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {findings.map((finding, index) => (
              <div key={index}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="font-semibold">{finding.category}</h3>
                      <Badge
                        variant={
                          finding.status === 'pass'
                            ? 'default'
                            : finding.status === 'warning'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {finding.statusText}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {finding.description}
                    </p>
                    {finding.notes && (
                      <p className="mt-2 text-sm italic text-muted-foreground">
                        비고: {finding.notes}
                      </p>
                    )}
                  </div>
                </div>
                {index < findings.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      <Card>
        <CardHeader>
          <CardTitle>점검 사진</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="aspect-video rounded-lg bg-gradient-to-br from-muted to-muted/50"
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const findings = [
  {
    category: '소화설비',
    status: 'pass',
    statusText: '정상',
    description: '소화기 및 소화전 정상 작동 확인',
    notes: null,
  },
  {
    category: '경보설비',
    status: 'warning',
    statusText: '주의',
    description: '2층 감지기 1개 감도 저하',
    notes: '조기 교체 권장',
  },
  {
    category: '피난설비',
    status: 'pass',
    statusText: '정상',
    description: '유도등 및 비상조명 정상 작동',
    notes: null,
  },
  {
    category: '제연설비',
    status: 'fail',
    statusText: '부적합',
    description: '지하주차장 제연팬 작동 불량',
    notes: '긴급 수리 필요',
  },
];
