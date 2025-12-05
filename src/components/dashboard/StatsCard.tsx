'use client';

import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
    direction: 'up' | 'down' | 'neutral';
  };
  color?: string;
  className?: string;
}

export default function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  color = 'from-blue-500 to-cyan-500',
  className,
}: StatsCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null;

    switch (trend.direction) {
      case 'up':
        return <TrendingUp className="h-4 w-4" />;
      case 'down':
        return <TrendingDown className="h-4 w-4" />;
      case 'neutral':
        return <Minus className="h-4 w-4" />;
    }
  };

  const getTrendColor = () => {
    if (!trend) return '';

    switch (trend.direction) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      case 'neutral':
        return 'text-muted-foreground';
    }
  };

  return (
    <Card className={cn('hover:shadow-lg transition-shadow', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div
          className={cn(
            'h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center',
            color
          )}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {/* Value */}
          <div className="text-2xl md:text-3xl font-bold">{value}</div>

          {/* Description */}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}

          {/* Trend */}
          {trend && (
            <div
              className={cn(
                'flex items-center space-x-1 text-xs font-medium',
                getTrendColor()
              )}
            >
              {getTrendIcon()}
              <span>
                {trend.value > 0 && '+'}
                {trend.value}%
              </span>
              <span className="text-muted-foreground">{trend.label}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Example usage component with multiple stats
interface StatsGridProps {
  className?: string;
}

export function StatsGrid({ className }: StatsGridProps) {
  const stats: StatsCardProps[] = [
    {
      title: '총 점검 건수',
      value: '156',
      description: '이번 달',
      icon: require('lucide-react').ClipboardCheck,
      trend: {
        value: 12.5,
        label: '지난 달 대비',
        direction: 'up',
      },
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: '진행 중',
      value: '24',
      description: '현재 진행중인 점검',
      icon: require('lucide-react').Clock,
      trend: {
        value: -5.2,
        label: '지난 주 대비',
        direction: 'down',
      },
      color: 'from-orange-500 to-red-500',
    },
    {
      title: '완료율',
      value: '94%',
      description: '이번 달 완료율',
      icon: require('lucide-react').CheckCircle,
      trend: {
        value: 2.1,
        label: '지난 달 대비',
        direction: 'up',
      },
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: '고객 만족도',
      value: '4.8',
      description: '5점 만점',
      icon: require('lucide-react').Star,
      trend: {
        value: 0,
        label: '변동 없음',
        direction: 'neutral',
      },
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div
      className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4', className)}
    >
      {stats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
