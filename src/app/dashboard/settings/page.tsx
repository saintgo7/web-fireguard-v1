import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import PageHeader from '@/components/common/PageHeader';
import { User, Bell, Lock, CreditCard } from 'lucide-react';

export const metadata: Metadata = {
  title: '설정',
  description: '계정 및 시스템 설정을 관리하세요.',
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="설정"
        description="계정 및 시스템 설정을 관리하세요"
      />

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <CardTitle>프로필 설정</CardTitle>
            </div>
            <CardDescription>
              개인 정보와 프로필을 관리하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">이름</Label>
                <Input id="firstName" defaultValue="홍길동" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">성</Label>
                <Input id="lastName" defaultValue="홍" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" defaultValue="hong@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">전화번호</Label>
              <Input id="phone" defaultValue="010-1234-5678" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">회사명</Label>
              <Input id="company" defaultValue="Fire Guard" />
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button>저장하기</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <CardTitle>알림 설정</CardTitle>
            </div>
            <CardDescription>
              알림 수신 방법을 설정하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              {notificationSettings.map((setting, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{setting.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {setting.description}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    {setting.enabled ? '켜짐' : '꺼짐'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              <CardTitle>보안 설정</CardTitle>
            </div>
            <CardDescription>
              비밀번호와 보안 옵션을 관리하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">현재 비밀번호</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">새 비밀번호</Label>
              <Input id="newPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">비밀번호 확인</Label>
              <Input id="confirmPassword" type="password" />
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button>비밀번호 변경</Button>
            </div>
          </CardContent>
        </Card>

        {/* Billing Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              <CardTitle>결제 정보</CardTitle>
            </div>
            <CardDescription>
              구독 및 결제 정보를 관리하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-semibold">현재 플랜</div>
                <Button variant="outline" size="sm">
                  업그레이드
                </Button>
              </div>
              <div className="text-2xl font-bold">표준형</div>
              <div className="text-sm text-muted-foreground">
                ₩350,000 / 월
              </div>
            </div>
            <Separator />
            <div className="rounded-lg border p-4">
              <div className="mb-2 font-semibold">결제 수단</div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  신용카드 •••• 1234
                </div>
                <Button variant="outline" size="sm">
                  변경
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const notificationSettings = [
  {
    title: '이메일 알림',
    description: '점검 일정 및 결과를 이메일로 받습니다',
    enabled: true,
  },
  {
    title: 'SMS 알림',
    description: '긴급 알림을 문자로 받습니다',
    enabled: true,
  },
  {
    title: '푸시 알림',
    description: '모바일 앱에서 알림을 받습니다',
    enabled: false,
  },
  {
    title: '마케팅 정보',
    description: '프로모션 및 업데이트 정보를 받습니다',
    enabled: false,
  },
];
