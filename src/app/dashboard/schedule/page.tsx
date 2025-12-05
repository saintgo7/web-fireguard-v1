import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/common/PageHeader';
import ScheduleCalendar from '@/components/dashboard/ScheduleCalendar';
import { Plus } from 'lucide-react';

export const metadata: Metadata = {
  title: '일정 관리',
  description: '점검 일정을 확인하고 관리하세요.',
};

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="일정 관리"
        description="점검 일정을 캘린더에서 확인하세요"
      >
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          일정 추가
        </Button>
      </PageHeader>

      <ScheduleCalendar />
    </div>
  );
}
