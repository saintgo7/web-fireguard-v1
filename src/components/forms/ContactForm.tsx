'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Send, CheckCircle } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';

const contactFormSchema = z.object({
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  phone: z
    .string()
    .min(10, '올바른 전화번호를 입력해주세요')
    .regex(
      /^[0-9-]+$/,
      '전화번호는 숫자와 하이픈(-)만 포함할 수 있습니다'
    ),
  company: z.string().optional(),
  subject: z.string().min(1, '문의 유형을 선택해주세요'),
  message: z.string().min(10, '메시지는 최소 10자 이상이어야 합니다'),
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: '개인정보 수집 및 이용에 동의해주세요',
  }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const subjectOptions = [
  { value: 'quote', label: '견적 문의' },
  { value: 'inspection', label: '점검 서비스' },
  { value: 'general', label: '일반 문의' },
  { value: 'complaint', label: '불만 및 건의' },
  { value: 'partnership', label: '제휴 문의' },
  { value: 'etc', label: '기타' },
];

interface ContactFormProps {
  onSuccess?: () => void;
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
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
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      agreedToTerms: false,
    },
  });

  const selectedSubject = watch('subject');

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('Form data:', data);

      setIsSuccess(true);
      toast({
        title: '문의가 접수되었습니다',
        description: '빠른 시일 내에 답변드리겠습니다.',
      });

      reset();
      onSuccess?.();

      // Reset success state after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      toast({
        title: '문의 접수에 실패했습니다',
        description: '잠시 후 다시 시도해주세요.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name">
          이름 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          placeholder="홍길동"
          {...register('name')}
          disabled={isSubmitting}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">
          이메일 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="example@email.com"
          {...register('email')}
          disabled={isSubmitting}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="phone">
          전화번호 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="010-1234-5678"
          {...register('phone')}
          disabled={isSubmitting}
        />
        {errors.phone && (
          <p className="text-sm text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Company */}
      <div className="space-y-2">
        <Label htmlFor="company">회사명 (선택)</Label>
        <Input
          id="company"
          placeholder="회사명을 입력해주세요"
          {...register('company')}
          disabled={isSubmitting}
        />
      </div>

      {/* Subject */}
      <div className="space-y-2">
        <Label htmlFor="subject">
          문의 유형 <span className="text-destructive">*</span>
        </Label>
        <Select
          value={selectedSubject}
          onValueChange={(value) => setValue('subject', value)}
          disabled={isSubmitting}
        >
          <SelectTrigger>
            <SelectValue placeholder="문의 유형을 선택해주세요" />
          </SelectTrigger>
          <SelectContent>
            {subjectOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.subject && (
          <p className="text-sm text-destructive">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">
          문의 내용 <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          placeholder="문의 내용을 상세히 입력해주세요"
          rows={6}
          {...register('message')}
          disabled={isSubmitting}
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Terms Agreement */}
      <div className="flex items-start space-x-2">
        <input
          type="checkbox"
          id="agreedToTerms"
          className="mt-1 h-4 w-4 rounded border-gray-300"
          {...register('agreedToTerms')}
          disabled={isSubmitting}
        />
        <Label htmlFor="agreedToTerms" className="text-sm cursor-pointer">
          개인정보 수집 및 이용에 동의합니다{' '}
          <span className="text-destructive">*</span>
        </Label>
      </div>
      {errors.agreedToTerms && (
        <p className="text-sm text-destructive">
          {errors.agreedToTerms.message}
        </p>
      )}

      {/* Privacy Notice */}
      <div className="rounded-lg bg-muted p-4 text-xs text-muted-foreground">
        <p className="mb-2 font-semibold">개인정보 수집 및 이용 안내</p>
        <ul className="list-disc list-inside space-y-1">
          <li>수집 항목: 이름, 이메일, 전화번호, 회사명</li>
          <li>수집 목적: 문의 접수 및 답변</li>
          <li>보유 기간: 문의 처리 완료 후 1년</li>
          <li>귀하는 개인정보 수집 및 이용을 거부할 권리가 있습니다</li>
        </ul>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting || isSuccess}
      >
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
            문의하기
          </>
        )}
      </Button>
    </form>
  );
}
