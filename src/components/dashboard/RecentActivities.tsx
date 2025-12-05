'use client';

import {
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  User,
  Calendar,
  Building,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Activity {
  id: string;
  type:
    | 'inspection_completed'
    | 'inspection_scheduled'
    | 'report_generated'
    | 'issue_found'
    | 'customer_contacted';
  title: string;
  description: string;
  timestamp: Date;
  user?: {
    name: string;
    avatar?: string;
  };
  metadata?: {
    facilityName?: string;
    inspectionId?: string;
  };
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'inspection_completed',
    title: '점검 완료',
    description: '서울 ABC 빌딩 정기점검이 완료되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    user: {
      name: '김철수',
    },
    metadata: {
      facilityName: '서울 ABC 빌딩',
      inspectionId: 'INS-001',
    },
  },
  {
    id: '2',
    type: 'report_generated',
    title: '보고서 생성',
    description: '강남 XYZ 호텔 점검 보고서가 생성되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    user: {
      name: '이영희',
    },
    metadata: {
      facilityName: '강남 XYZ 호텔',
      inspectionId: 'INS-002',
    },
  },
  {
    id: '3',
    type: 'issue_found',
    title: '문제 발견',
    description: '판교 테크 센터에서 소화기 압력 부족이 발견되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    user: {
      name: '박민수',
    },
    metadata: {
      facilityName: '판교 테크 센터',
      inspectionId: 'INS-003',
    },
  },
  {
    id: '4',
    type: 'inspection_scheduled',
    title: '점검 예약',
    description: '인천 로지스틱 센터 수시점검이 예약되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    user: {
      name: '최지훈',
    },
    metadata: {
      facilityName: '인천 로지스틱 센터',
      inspectionId: 'INS-004',
    },
  },
  {
    id: '5',
    type: 'customer_contacted',
    title: '고객 연락',
    description: '부산 메디컬 센터 담당자에게 연락했습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    user: {
      name: '김철수',
    },
    metadata: {
      facilityName: '부산 메디컬 센터',
    },
  },
];

const activityIcons = {
  inspection_completed: CheckCircle,
  inspection_scheduled: Calendar,
  report_generated: FileText,
  issue_found: AlertCircle,
  customer_contacted: User,
};

const activityColors = {
  inspection_completed: 'text-green-600 bg-green-50',
  inspection_scheduled: 'text-blue-600 bg-blue-50',
  report_generated: 'text-purple-600 bg-purple-50',
  issue_found: 'text-orange-600 bg-orange-50',
  customer_contacted: 'text-cyan-600 bg-cyan-50',
};

const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return '방금 전';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}분 전`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}시간 전`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays}일 전`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks}주 전`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  return `${diffInMonths}개월 전`;
};

interface RecentActivitiesProps {
  activities?: Activity[];
  maxHeight?: string;
}

export default function RecentActivities({
  activities = mockActivities,
  maxHeight = '600px',
}: RecentActivitiesProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>최근 활동</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="pr-4" style={{ maxHeight }}>
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = activityIcons[activity.type];
              const isLast = index === activities.length - 1;

              return (
                <div key={activity.id} className="relative">
                  {/* Timeline Line */}
                  {!isLast && (
                    <div className="absolute left-5 top-11 bottom-0 w-px bg-border" />
                  )}

                  <div className="flex space-x-3">
                    {/* Icon */}
                    <div
                      className={cn(
                        'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center z-10',
                        activityColors[activity.type]
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-2 pb-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold">
                            {activity.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {activity.description}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                          {formatRelativeTime(activity.timestamp)}
                        </span>
                      </div>

                      {/* Metadata */}
                      {activity.metadata && (
                        <div className="flex flex-wrap gap-2">
                          {activity.metadata.facilityName && (
                            <Badge
                              variant="outline"
                              className="text-xs font-normal"
                            >
                              <Building className="h-3 w-3 mr-1" />
                              {activity.metadata.facilityName}
                            </Badge>
                          )}
                          {activity.metadata.inspectionId && (
                            <Badge
                              variant="outline"
                              className="text-xs font-normal"
                            >
                              {activity.metadata.inspectionId}
                            </Badge>
                          )}
                        </div>
                      )}

                      {/* User */}
                      {activity.user && (
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            {activity.user.avatar && (
                              <AvatarImage src={activity.user.avatar} />
                            )}
                            <AvatarFallback className="text-xs bg-primary/10">
                              {getInitials(activity.user.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">
                            {activity.user.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {activities.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              최근 활동이 없습니다.
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
