'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Link
            href="/"
            className="flex items-center hover:text-foreground transition-colors"
          >
            <Home className="h-4 w-4" />
          </Link>
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center space-x-1">
              <ChevronRight className="h-4 w-4" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-foreground font-medium">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </nav>
      )}

      {/* Header Content */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center space-x-2">{actions}</div>}
      </div>

      <Separator />
    </div>
  );
}

// Preset Page Headers
interface DashboardPageHeaderProps {
  actions?: ReactNode;
}

export function DashboardPageHeader({ actions }: DashboardPageHeaderProps) {
  return (
    <PageHeader
      title="대시보드"
      description="전체 점검 현황과 주요 지표를 확인하세요"
      breadcrumbs={[{ label: '대시보드' }]}
      actions={actions}
    />
  );
}

interface InspectionsPageHeaderProps {
  actions?: ReactNode;
}

export function InspectionsPageHeader({ actions }: InspectionsPageHeaderProps) {
  return (
    <PageHeader
      title="점검 관리"
      description="모든 점검 내역을 관리하고 확인하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '점검 관리' },
      ]}
      actions={actions}
    />
  );
}

interface SchedulePageHeaderProps {
  actions?: ReactNode;
}

export function SchedulePageHeader({ actions }: SchedulePageHeaderProps) {
  return (
    <PageHeader
      title="점검 일정"
      description="점검 일정을 확인하고 관리하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '점검 일정' },
      ]}
      actions={actions}
    />
  );
}

interface ReportsPageHeaderProps {
  actions?: ReactNode;
}

export function ReportsPageHeader({ actions }: ReportsPageHeaderProps) {
  return (
    <PageHeader
      title="보고서"
      description="점검 보고서를 확인하고 다운로드하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '보고서' },
      ]}
      actions={actions}
    />
  );
}

interface CustomersPageHeaderProps {
  actions?: ReactNode;
}

export function CustomersPageHeader({ actions }: CustomersPageHeaderProps) {
  return (
    <PageHeader
      title="고객 관리"
      description="고객 정보를 관리하고 확인하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '고객 관리' },
      ]}
      actions={actions}
    />
  );
}

interface FacilitiesPageHeaderProps {
  actions?: ReactNode;
}

export function FacilitiesPageHeader({ actions }: FacilitiesPageHeaderProps) {
  return (
    <PageHeader
      title="시설 관리"
      description="시설 정보를 관리하고 확인하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '시설 관리' },
      ]}
      actions={actions}
    />
  );
}

interface AnalyticsPageHeaderProps {
  actions?: ReactNode;
}

export function AnalyticsPageHeader({ actions }: AnalyticsPageHeaderProps) {
  return (
    <PageHeader
      title="통계"
      description="상세한 점검 통계와 분석 정보를 확인하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '통계' },
      ]}
      actions={actions}
    />
  );
}

interface SettingsPageHeaderProps {
  actions?: ReactNode;
}

export function SettingsPageHeader({ actions }: SettingsPageHeaderProps) {
  return (
    <PageHeader
      title="설정"
      description="시스템 설정을 관리하세요"
      breadcrumbs={[
        { label: '대시보드', href: '/dashboard' },
        { label: '설정' },
      ]}
      actions={actions}
    />
  );
}
