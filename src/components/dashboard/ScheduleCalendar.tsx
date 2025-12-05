'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'regular' | 'occasional' | 'comprehensive' | 'functional';
  status: 'scheduled' | 'in-progress' | 'completed';
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: '서울 ABC 빌딩 - 정기점검',
    date: new Date(2025, 9, 15),
    type: 'regular',
    status: 'completed',
  },
  {
    id: '2',
    title: '강남 XYZ 호텔 - 종합정밀점검',
    date: new Date(2025, 9, 16),
    type: 'comprehensive',
    status: 'in-progress',
  },
  {
    id: '3',
    title: '판교 테크 센터 - 작동기능점검',
    date: new Date(2025, 9, 18),
    type: 'functional',
    status: 'scheduled',
  },
  {
    id: '4',
    title: '인천 로지스틱 센터 - 수시점검',
    date: new Date(2025, 9, 20),
    type: 'occasional',
    status: 'scheduled',
  },
  {
    id: '5',
    title: '부산 메디컬 센터 - 정기점검',
    date: new Date(2025, 9, 22),
    type: 'regular',
    status: 'scheduled',
  },
];

const typeColors = {
  regular: 'bg-blue-500',
  occasional: 'bg-orange-500',
  comprehensive: 'bg-purple-500',
  functional: 'bg-green-500',
};

const statusColors = {
  scheduled: 'border-blue-500 bg-blue-50',
  'in-progress': 'border-orange-500 bg-orange-50',
  completed: 'border-green-500 bg-green-50',
};

interface ScheduleCalendarProps {
  events?: CalendarEvent[];
  onEventClick?: (eventId: string) => void;
}

export default function ScheduleCalendar({
  events = mockEvents,
  onEventClick,
}: ScheduleCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');

  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  const monthNames = [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const getEventsForDate = (date: Date | null) => {
    if (!date) return [];

    return events.filter(
      (event) =>
        event.date.getDate() === date.getDate() &&
        event.date.getMonth() === date.getMonth() &&
        event.date.getFullYear() === date.getFullYear()
    );
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const handlePreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const days = getDaysInMonth(currentDate);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <CalendarIcon className="h-5 w-5" />
            <span>점검 일정</span>
          </CardTitle>

          <div className="flex items-center space-x-2">
            {/* View Toggle */}
            <div className="flex rounded-lg border">
              <Button
                variant={view === 'month' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('month')}
                className="rounded-r-none"
              >
                월간
              </Button>
              <Button
                variant={view === 'week' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('week')}
                className="rounded-l-none"
              >
                주간
              </Button>
            </div>

            {/* Navigation */}
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={handleToday}>
                오늘
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handlePreviousMonth}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-sm font-medium min-w-[100px] text-center">
                {currentDate.getFullYear()}년 {monthNames[currentDate.getMonth()]}
              </div>
              <Button variant="outline" size="icon" onClick={handleNextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {view === 'month' ? (
          <div className="space-y-4">
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Day Headers */}
              {daysOfWeek.map((day, index) => (
                <div
                  key={day}
                  className={cn(
                    'text-center text-sm font-medium py-2',
                    index === 0 ? 'text-red-600' : 'text-muted-foreground'
                  )}
                >
                  {day}
                </div>
              ))}

              {/* Calendar Days */}
              {days.map((date, index) => {
                const dayEvents = getEventsForDate(date);
                const today = isToday(date);

                return (
                  <div
                    key={index}
                    className={cn(
                      'min-h-[100px] border rounded-lg p-2 transition-colors',
                      date ? 'bg-background hover:bg-muted/50' : 'bg-muted/20',
                      today && 'border-primary border-2'
                    )}
                  >
                    {date && (
                      <>
                        <div
                          className={cn(
                            'text-sm font-medium mb-1',
                            today && 'text-primary'
                          )}
                        >
                          {date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.map((event) => (
                            <button
                              key={event.id}
                              onClick={() => onEventClick?.(event.id)}
                              className={cn(
                                'w-full text-left text-xs p-1 rounded border-l-2 transition-colors hover:bg-accent',
                                statusColors[event.status]
                              )}
                            >
                              <div className="flex items-center space-x-1">
                                <div
                                  className={cn(
                                    'w-2 h-2 rounded-full',
                                    typeColors[event.type]
                                  )}
                                />
                                <span className="truncate">{event.title}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 pt-4 border-t">
              <div className="text-sm font-medium">범례:</div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs">정기점검</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-xs">수시점검</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-xs">종합정밀점검</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs">작동기능점검</span>
              </div>
            </div>
          </div>
        ) : (
          // Week View
          <div className="text-center py-8 text-muted-foreground">
            주간 뷰는 개발 중입니다.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
