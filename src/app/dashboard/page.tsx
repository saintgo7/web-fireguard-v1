import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentActivities from '@/components/dashboard/RecentActivities';
import {
  ClipboardCheck,
  Building2,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Calendar,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '대시보드',
  description: '소방점검 현황을 한눈에 확인하세요.',
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
          <p className="text-muted-foreground">
            오늘의 점검 현황과 주요 지표를 확인하세요
          </p>
        </div>
        <Link href="/dashboard/inspections">
          <Button className="gap-2">
            새 점검 추가 <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="총 점검"
          value="156"
          change="+12%"
          changeType="positive"
          icon={<ClipboardCheck className="h-4 w-4" />}
        />
        <StatsCard
          title="관리 건물"
          value="48"
          change="+3"
          changeType="positive"
          icon={<Building2 className="h-4 w-4" />}
        />
        <StatsCard
          title="대기 점검"
          value="8"
          change="-2"
          changeType="negative"
          icon={<AlertTriangle className="h-4 w-4" />}
        />
        <StatsCard
          title="완료율"
          value="94%"
          change="+2%"
          changeType="positive"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Inspections */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                예정된 점검
              </CardTitle>
              <Link href="/dashboard/schedule">
                <Button variant="ghost" size="sm">
                  전체 보기
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingInspections.map((inspection, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div>
                    <div className="font-semibold">{inspection.building}</div>
                    <div className="text-sm text-muted-foreground">
                      {inspection.type}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{inspection.date}</div>
                    <div className="text-xs text-muted-foreground">
                      {inspection.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              월간 통계
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyStats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{stat.label}</span>
                    <span className="text-muted-foreground">
                      {stat.value} / {stat.target}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-primary"
                      style={{
                        width: `${(stat.value / stat.target) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>최근 활동</CardTitle>
            <Link href="/dashboard/inspections">
              <Button variant="ghost" size="sm">
                전체 보기
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <RecentActivities />
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>빠른 실행</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/dashboard/inspections">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-6">
                <ClipboardCheck className="h-8 w-8" />
                <span className="font-semibold">새 점검 등록</span>
                <span className="text-xs text-muted-foreground">
                  새로운 점검 일정 추가
                </span>
              </Button>
            </Link>
            <Link href="/dashboard/buildings">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-6">
                <Building2 className="h-8 w-8" />
                <span className="font-semibold">건물 관리</span>
                <span className="text-xs text-muted-foreground">
                  관리 건물 정보 확인
                </span>
              </Button>
            </Link>
            <Link href="/dashboard/reports">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 p-6">
                <CheckCircle2 className="h-8 w-8" />
                <span className="font-semibold">보고서 생성</span>
                <span className="text-xs text-muted-foreground">
                  점검 보고서 작성
                </span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const upcomingInspections = [
  {
    building: 'A타워 오피스',
    type: '정기점검',
    date: '2024.10.20',
    time: '10:00',
  },
  {
    building: 'B복합쇼핑몰',
    type: '종합정밀점검',
    date: '2024.10.22',
    time: '14:00',
  },
  {
    building: 'C제조공장',
    type: '작동기능점검',
    date: '2024.10.25',
    time: '09:00',
  },
];

const monthlyStats = [
  { label: '정기점검', value: 28, target: 30 },
  { label: '종합정밀점검', value: 8, target: 10 },
  { label: '작동기능점검', value: 15, target: 15 },
];
