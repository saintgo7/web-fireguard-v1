import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/common/PageHeader';
import { Plus, Building2, MapPin, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: '건물 관리',
  description: '관리 중인 건물 정보를 확인하세요.',
};

export default function BuildingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="건물 관리"
        description="관리 중인 건물 정보를 확인하고 관리하세요"
      >
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          새 건물 추가
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {buildings.map((building, index) => (
          <Card key={index} className="transition-shadow hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <Badge variant={building.status === 'active' ? 'default' : 'secondary'}>
                  {building.statusText}
                </Badge>
              </div>
              <h3 className="mb-2 text-xl font-bold">{building.name}</h3>
              <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {building.address}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  다음 점검: {building.nextInspection}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <div className="text-2xl font-bold">{building.floors}</div>
                  <div className="text-xs text-muted-foreground">층수</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{building.inspections}</div>
                  <div className="text-xs text-muted-foreground">점검 횟수</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const buildings = [
  {
    name: 'A타워 오피스',
    address: '서울시 강남구 테헤란로 123',
    status: 'active',
    statusText: '관리중',
    floors: '25F',
    inspections: 24,
    nextInspection: '2024.10.20',
  },
  {
    name: 'B복합쇼핑몰',
    address: '경기도 성남시 분당구 판교로 456',
    status: 'active',
    statusText: '관리중',
    floors: '8F',
    inspections: 18,
    nextInspection: '2024.10.22',
  },
  {
    name: 'C제조공장',
    address: '인천시 남동구 논현동 789',
    status: 'active',
    statusText: '관리중',
    floors: '3F',
    inspections: 12,
    nextInspection: '2024.10.25',
  },
  {
    name: 'D아파트 단지',
    address: '서울시 강동구 천호대로 321',
    status: 'active',
    statusText: '관리중',
    floors: '15F',
    inspections: 36,
    nextInspection: '2024.11.01',
  },
  {
    name: 'E병원',
    address: '서울시 송파구 올림픽로 654',
    status: 'active',
    statusText: '관리중',
    floors: '10F',
    inspections: 48,
    nextInspection: '2024.10.18',
  },
  {
    name: 'F호텔',
    address: '부산시 해운대구 해운대로 987',
    status: 'active',
    statusText: '관리중',
    floors: '20F',
    inspections: 30,
    nextInspection: '2024.10.30',
  },
];
