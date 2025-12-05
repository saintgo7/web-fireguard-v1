import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/common/PageHeader';
import InspectionTable from '@/components/dashboard/InspectionTable';
import { Plus, Filter, Download } from 'lucide-react';

export const metadata: Metadata = {
  title: '점검 관리',
  description: '소방점검 일정과 이력을 관리하세요.',
};

export default function InspectionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="점검 관리"
        description="소방점검 일정과 이력을 확인하고 관리하세요"
      >
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            필터
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            내보내기
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            새 점검
          </Button>
        </div>
      </PageHeader>

      <InspectionTable />
    </div>
  );
}
