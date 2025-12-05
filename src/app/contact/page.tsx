import { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ContactForm from '@/components/forms/ContactForm';
import QuoteRequestForm from '@/components/forms/QuoteRequestForm';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  FileText,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '문의하기',
  description:
    'Fire Guard에 문의하세요. 전문가가 신속하게 상담해드립니다. 전화, 이메일, 온라인 문의 모두 가능합니다.',
};

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Header */}
      <section className="mb-16 text-center">
        <Badge className="mb-4">CONTACT US</Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          문의하기
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          소방점검 관련 문의사항이 있으신가요?
          <br />
          전문가가 신속하고 정확하게 답변해드립니다
        </p>
      </section>

      {/* Contact Methods */}
      <section className="mb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((method, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                    {method.icon}
                  </div>
                </div>
                <h3 className="mb-2 font-bold">{method.title}</h3>
                <p className="mb-3 text-sm text-muted-foreground">
                  {method.description}
                </p>
                <div className="text-sm font-semibold text-primary">
                  {method.value}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="mb-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div>
            <div className="mb-6">
              <div className="mb-4 flex items-center gap-2">
                <MessageCircle className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">일반 문의</h2>
              </div>
              <p className="text-muted-foreground">
                일반적인 문의사항을 남겨주시면 빠른 시일 내에 답변드리겠습니다
              </p>
            </div>
            <ContactForm />
          </div>

          {/* Quote Request Form */}
          <div>
            <div className="mb-6">
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">견적 요청</h2>
              </div>
              <p className="text-muted-foreground">
                상세한 정보를 입력하시면 맞춤 견적을 제공해드립니다
              </p>
            </div>
            <QuoteRequestForm />
          </div>
        </div>
      </section>

      {/* Office Information */}
      <section className="mb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Office Details */}
          <Card>
            <CardContent className="p-8">
              <h2 className="mb-6 text-2xl font-bold">본사 정보</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 font-semibold">주소</div>
                    <div className="text-sm text-muted-foreground">
                      서울특별시 강남구 테헤란로 123
                      <br />
                      Fire Guard 빌딩 5층
                      <br />
                      (우) 06234
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 font-semibold">전화번호</div>
                    <div className="text-sm text-muted-foreground">
                      대표: 02-1234-5678
                      <br />
                      긴급: 1588-1234 (24시간)
                      <br />
                      팩스: 02-1234-5679
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 font-semibold">이메일</div>
                    <div className="text-sm text-muted-foreground">
                      일반 문의: info@fireguard.com
                      <br />
                      기술 지원: support@fireguard.com
                      <br />
                      영업 문의: sales@fireguard.com
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="mb-1 font-semibold">운영 시간</div>
                    <div className="text-sm text-muted-foreground">
                      평일: 09:00 ~ 18:00
                      <br />
                      토요일: 09:00 ~ 13:00
                      <br />
                      일요일 및 공휴일: 휴무
                      <br />
                      (긴급 출동은 24시간 가능)
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-square w-full bg-gradient-to-br from-primary/20 to-primary/5">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-4 h-16 w-16 text-primary/40" />
                    <div className="text-lg font-semibold text-muted-foreground">
                      지도 영역
                    </div>
                    <div className="text-sm text-muted-foreground">
                      실제 지도는 여기에 표시됩니다
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Regional Offices */}
      <section className="mb-20">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold">지사 안내</h2>
          <p className="text-muted-foreground">
            전국 주요 도시에서 서비스를 제공하고 있습니다
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regionalOffices.map((office, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="mb-4 text-lg font-bold">{office.name}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      {office.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      {office.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      {office.email}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="rounded-lg bg-muted/50 p-8 md:p-12">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">자주 묻는 질문</h2>
          <p className="mb-8 text-muted-foreground">
            일반적인 질문에 대한 답변을 먼저 확인해보세요
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {quickFaqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="mb-2 font-semibold">{faq.question}</div>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const contactMethods = [
  {
    title: '전화 문의',
    description: '긴급하신가요? 전화로 빠르게 상담받으세요',
    value: '02-1234-5678',
    icon: <Phone className="h-6 w-6 text-primary" />,
  },
  {
    title: '이메일',
    description: '상세한 문의는 이메일로 보내주세요',
    value: 'info@fireguard.com',
    icon: <Mail className="h-6 w-6 text-primary" />,
  },
  {
    title: '긴급 출동',
    description: '24시간 긴급 상황 대응',
    value: '1588-1234',
    icon: <Clock className="h-6 w-6 text-primary" />,
  },
  {
    title: '카카오톡',
    description: '카카오톡으로 간편하게 문의',
    value: '@fireguard',
    icon: <MessageCircle className="h-6 w-6 text-primary" />,
  },
];

const regionalOffices = [
  {
    name: '경기 지사',
    address: '경기도 성남시 분당구 판교로 123',
    phone: '031-1234-5678',
    email: 'gyeonggi@fireguard.com',
  },
  {
    name: '부산 지사',
    address: '부산광역시 해운대구 센텀중앙로 456',
    phone: '051-1234-5678',
    email: 'busan@fireguard.com',
  },
  {
    name: '대구 지사',
    address: '대구광역시 수성구 동대구로 789',
    phone: '053-1234-5678',
    email: 'daegu@fireguard.com',
  },
  {
    name: '인천 지사',
    address: '인천광역시 연수구 송도과학로 321',
    phone: '032-1234-5678',
    email: 'incheon@fireguard.com',
  },
  {
    name: '대전 지사',
    address: '대전광역시 유성구 대학로 654',
    phone: '042-1234-5678',
    email: 'daejeon@fireguard.com',
  },
  {
    name: '광주 지사',
    address: '광주광역시 서구 상무중앙로 987',
    phone: '062-1234-5678',
    email: 'gwangju@fireguard.com',
  },
];

const quickFaqs = [
  {
    question: '점검 비용은 얼마인가요?',
    answer:
      '건물 규모와 시설에 따라 다릅니다. 무료 현장 방문 후 정확한 견적을 제공합니다.',
  },
  {
    question: '긴급 출동이 가능한가요?',
    answer:
      '24시간 긴급 출동 서비스를 운영하고 있으며, 평균 1시간 내 현장 도착합니다.',
  },
  {
    question: '계약 기간은 어떻게 되나요?',
    answer:
      '기본 1년 계약이며, 월 단위 결제가 가능합니다. 장기 계약 시 할인 혜택이 있습니다.',
  },
];
