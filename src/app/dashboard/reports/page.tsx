import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/common/PageHeader';
import { Plus, FileText, Download, Eye, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: '보고서 관리',
  description: '점검 보고서를 관리하고 다운로드하세요.',
};

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="보고서 관리"
        description="점검 보고서를 확인하고 다운로드하세요"
      >
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          새 보고서 작성
        </Button>
      </PageHeader>

      <div className="space-y-4">
        {reports.map((report, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{report.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {report.date}
                      </span>
                      <span>{report.building}</span>
                      <Badge variant="outline">{report.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Eye className="h-4 w-4" />
                    미리보기
                  </Button>
                  <Button size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    다운로드
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const reports = [
  {
    title: 'A타워 정기점검 보고서',
    date: '2024.10.15',
    building: 'A타워 오피스',
    type: '정기점검',
  },
  {
    title: 'B쇼핑몰 종합정밀점검 보고서',
    date: '2024.10.10',
    building: 'B복합쇼핑몰',
    type: '종합정밀점검',
  },
  {
    title: 'C공장 작동기능점검 보고서',
    date: '2024.10.05',
    building: 'C제조공장',
    type: '작동기능점검',
  },
];
