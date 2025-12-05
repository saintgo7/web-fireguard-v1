'use client';

import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card className={cn('border-dashed', className)}>
      <CardContent className="flex flex-col items-center justify-center text-center py-12">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm">
          {description}
        </p>
        {action && (
          <Button onClick={action.onClick}>{action.label}</Button>
        )}
      </CardContent>
    </Card>
  );
}

// Preset Empty States
import {
  FileX,
  Users,
  Calendar,
  ClipboardList,
  Search,
  Inbox,
  FolderOpen,
} from 'lucide-react';

export function NoDataFound({
  onReset,
  className,
}: {
  onReset?: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={Search}
      title="검색 결과 없음"
      description="검색 조건과 일치하는 항목이 없습니다. 다른 검색어를 시도해보세요."
      action={
        onReset
          ? {
              label: '검색 초기화',
              onClick: onReset,
            }
          : undefined
      }
      className={className}
    />
  );
}

export function NoInspections({
  onCreate,
  className,
}: {
  onCreate?: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={ClipboardList}
      title="점검 내역이 없습니다"
      description="아직 등록된 점검이 없습니다. 첫 번째 점검을 등록해보세요."
      action={
        onCreate
          ? {
              label: '점검 등록',
              onClick: onCreate,
            }
          : undefined
      }
      className={className}
    />
  );
}

export function NoSchedule({
  onSchedule,
  className,
}: {
  onSchedule?: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={Calendar}
      title="예정된 일정이 없습니다"
      description="이 기간에 예정된 점검 일정이 없습니다."
      action={
        onSchedule
          ? {
              label: '일정 추가',
              onClick: onSchedule,
            }
          : undefined
      }
      className={className}
    />
  );
}

export function NoCustomers({
  onAdd,
  className,
}: {
  onAdd?: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={Users}
      title="고객이 없습니다"
      description="아직 등록된 고객이 없습니다. 첫 번째 고객을 추가해보세요."
      action={
        onAdd
          ? {
              label: '고객 추가',
              onClick: onAdd,
            }
          : undefined
      }
      className={className}
    />
  );
}

export function NoReports({
  className,
}: {
  className?: string;
}) {
  return (
    <EmptyState
      icon={FileX}
      title="보고서가 없습니다"
      description="아직 생성된 보고서가 없습니다. 점검 완료 후 보고서가 자동으로 생성됩니다."
      className={className}
    />
  );
}

export function NoActivities({
  className,
}: {
  className?: string;
}) {
  return (
    <EmptyState
      icon={Inbox}
      title="활동 내역이 없습니다"
      description="최근 활동 내역이 없습니다."
      className={className}
    />
  );
}

export function NoFiles({
  onUpload,
  className,
}: {
  onUpload?: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={FolderOpen}
      title="파일이 없습니다"
      description="업로드된 파일이 없습니다. 파일을 업로드해보세요."
      action={
        onUpload
          ? {
              label: '파일 업로드',
              onClick: onUpload,
            }
          : undefined
      }
      className={className}
    />
  );
}
