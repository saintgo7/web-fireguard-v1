'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Loader2,
  Send,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Building,
  ClipboardList,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const quoteFormSchema = z.object({
  // Step 1: Personal Info
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  phone: z
    .string()
    .min(10, '올바른 전화번호를 입력해주세요')
    .regex(/^[0-9-]+$/, '전화번호는 숫자와 하이픈(-)만 포함할 수 있습니다'),
  company: z.string().optional(),

  // Step 2: Building Info
  buildingType: z.string().min(1, '건물 유형을 선택해주세요'),
  buildingAddress: z.string().min(5, '건물 주소를 입력해주세요'),
  buildingFloors: z.string().min(1, '층수를 입력해주세요'),
  buildingArea: z.string().min(1, '면적을 입력해주세요'),

  // Step 3: Service Info
  serviceType: z.string().min(1, '점검 유형을 선택해주세요'),
  inspectionFrequency: z.string().min(1, '점검 주기를 선택해주세요'),
  preferredDate: z.string().min(1, '희망 일정을 입력해주세요'),
  additionalRequests: z.string().optional(),

  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: '개인정보 수집 및 이용에 동의해주세요',
  }),
});

type QuoteFormData = z.infer<typeof quoteFormSchema>;

const buildingTypes = [
  { value: 'office', label: '사무실/오피스' },
  { value: 'commercial', label: '상업시설' },
  { value: 'residential', label: '주거시설' },
  { value: 'factory', label: '공장/창고' },
  { value: 'hospital', label: '의료시설' },
  { value: 'school', label: '교육시설' },
  { value: 'hotel', label: '숙박시설' },
  { value: 'etc', label: '기타' },
];

const serviceTypes = [
  { value: 'regular', label: '정기점검' },
  { value: 'occasional', label: '수시점검' },
  { value: 'comprehensive', label: '종합정밀점검' },
  { value: 'functional', label: '작동기능점검' },
];

const inspectionFrequencies = [
  { value: 'monthly', label: '매월' },
  { value: 'quarterly', label: '분기별' },
  { value: 'semi-annual', label: '반기별' },
  { value: 'annual', label: '연간' },
  { value: 'one-time', label: '1회성' },
];

const steps = [
  { id: 1, title: '개인 정보', icon: User },
  { id: 2, title: '건물 정보', icon: Building },
  { id: 3, title: '서비스 정보', icon: ClipboardList },
];

interface QuoteRequestFormProps {
  onSuccess?: () => void;
}

export default function QuoteRequestForm({
  onSuccess,
}: QuoteRequestFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
    trigger,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      agreedToTerms: false,
    },
  });

  const formData = watch();
  const progress = (currentStep / steps.length) * 100;

  const validateStep = async (step: number) => {
    let fieldsToValidate: (keyof QuoteFormData)[] = [];

    switch (step) {
      case 1:
        fieldsToValidate = ['name', 'email', 'phone'];
        break;
      case 2:
        fieldsToValidate = [
          'buildingType',
          'buildingAddress',
          'buildingFloors',
          'buildingArea',
        ];
        break;
      case 3:
        fieldsToValidate = [
          'serviceType',
          'inspectionFrequency',
          'preferredDate',
          'agreedToTerms',
        ];
        break;
    }

    return await trigger(fieldsToValidate);
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('Quote form data:', data);

      setIsSuccess(true);
      toast({
        title: '견적 요청이 접수되었습니다',
        description: '1시간 이내에 담당자가 연락드리겠습니다.',
      });

      reset();
      setCurrentStep(1);
      onSuccess?.();

      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      toast({
        title: '견적 요청에 실패했습니다',
        description: '잠시 후 다시 시도해주세요.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="flex items-center flex-1"
              >
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                      currentStep >= step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs mt-2 text-center">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-4 bg-muted">
                    <div
                      className={cn(
                        'h-full transition-all',
                        currentStep > step.id ? 'bg-primary' : 'bg-transparent'
                      )}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>
              {steps[currentStep - 1]?.title || ''}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    이름 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="홍길동"
                    {...register('name')}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    이메일 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    전화번호 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">회사명 (선택)</Label>
                  <Input
                    id="company"
                    placeholder="회사명을 입력해주세요"
                    {...register('company')}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Building Info */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="buildingType">
                    건물 유형 <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.buildingType}
                    onValueChange={(value) =>
                      setValue('buildingType', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="건물 유형을 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {buildingTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.buildingType && (
                    <p className="text-sm text-destructive">
                      {errors.buildingType.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="buildingAddress">
                    건물 주소 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="buildingAddress"
                    placeholder="서울특별시 강남구..."
                    {...register('buildingAddress')}
                  />
                  {errors.buildingAddress && (
                    <p className="text-sm text-destructive">
                      {errors.buildingAddress.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="buildingFloors">
                      층수 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="buildingFloors"
                      placeholder="예: 지하 1층, 지상 5층"
                      {...register('buildingFloors')}
                    />
                    {errors.buildingFloors && (
                      <p className="text-sm text-destructive">
                        {errors.buildingFloors.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buildingArea">
                      면적 (㎡) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="buildingArea"
                      placeholder="예: 1000"
                      {...register('buildingArea')}
                    />
                    {errors.buildingArea && (
                      <p className="text-sm text-destructive">
                        {errors.buildingArea.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Service Info */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceType">
                    점검 유형 <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => setValue('serviceType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="점검 유형을 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.serviceType && (
                    <p className="text-sm text-destructive">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inspectionFrequency">
                    점검 주기 <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.inspectionFrequency}
                    onValueChange={(value) =>
                      setValue('inspectionFrequency', value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="점검 주기를 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {inspectionFrequencies.map((freq) => (
                        <SelectItem key={freq.value} value={freq.value}>
                          {freq.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.inspectionFrequency && (
                    <p className="text-sm text-destructive">
                      {errors.inspectionFrequency.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredDate">
                    희망 일정 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="preferredDate"
                    type="date"
                    {...register('preferredDate')}
                  />
                  {errors.preferredDate && (
                    <p className="text-sm text-destructive">
                      {errors.preferredDate.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalRequests">
                    추가 요청사항 (선택)
                  </Label>
                  <Textarea
                    id="additionalRequests"
                    placeholder="기타 요청사항을 입력해주세요"
                    rows={4}
                    {...register('additionalRequests')}
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    id="agreedToTerms"
                    className="mt-1 h-4 w-4 rounded border-gray-300"
                    {...register('agreedToTerms')}
                  />
                  <Label htmlFor="agreedToTerms" className="text-sm">
                    개인정보 수집 및 이용에 동의합니다{' '}
                    <span className="text-destructive">*</span>
                  </Label>
                </div>
                {errors.agreedToTerms && (
                  <p className="text-sm text-destructive">
                    {errors.agreedToTerms.message}
                  </p>
                )}

                <div className="rounded-lg bg-muted p-4 text-xs text-muted-foreground">
                  <p className="mb-2 font-semibold">
                    개인정보 수집 및 이용 안내
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>수집 항목: 이름, 이메일, 전화번호, 건물 정보</li>
                    <li>수집 목적: 견적 제공 및 상담</li>
                    <li>보유 기간: 견적 처리 완료 후 1년</li>
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1 || isSubmitting}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            이전
          </Button>

          {currentStep < steps.length ? (
            <Button type="button" onClick={handleNext}>
              다음
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting || isSuccess}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  전송 중...
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  전송 완료
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  견적 요청
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
