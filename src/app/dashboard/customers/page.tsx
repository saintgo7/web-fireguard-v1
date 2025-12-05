import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/common/PageHeader';
import { Plus, User, Phone, Mail, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: '고객 관리',
  description: '고객 정보를 관리하세요.',
};

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="고객 관리"
        description="고객 정보를 확인하고 관리하세요"
      >
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          새 고객 추가
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {customers.map((customer, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{customer.name}</h3>
                    <p className="text-sm text-muted-foreground">{customer.company}</p>
                  </div>
                </div>
                <Badge>{customer.status}</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {customer.phone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {customer.email}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  {customer.buildings}개 건물
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const customers = [
  {
    name: '김영수',
    company: 'A타워 관리팀',
    phone: '02-1234-5678',
    email: 'kim@atower.com',
    buildings: 1,
    status: '활성',
  },
  {
    name: '이미경',
    company: 'B쇼핑몰 운영팀',
    phone: '031-1234-5678',
    email: 'lee@bshop.com',
    buildings: 1,
    status: '활성',
  },
  {
    name: '박준호',
    company: 'C제조 안전팀',
    phone: '032-1234-5678',
    email: 'park@cfactory.com',
    buildings: 2,
    status: '활성',
  },
];
