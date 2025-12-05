'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Loader2,
  Save,
  CheckCircle,
  Calendar as CalendarIcon,
  User,
  Building,
  FileText,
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
import { useToast } from '@/hooks/use-toast';

const inspectionFormSchema = z.object({
  facilityId: z.string().min(1, '시설을 선택해주세요'),
  inspectionType: z.string().min(1, '점검 유형을 선택해주세요'),
  scheduledDate: z.string().min(1, '점검 일자를 선택해주세요'),
  scheduledTime: z.string().min(1, '점검 시간을 선택해주세요'),
  assignedTo: z.string().min(1, '담당자를 선택해주세요'),
  priority: z.string().min(1, '우선순위를 선택해주세요'),
  estimatedDuration: z.string().min(1, '예상 소요시간을 입력해주세요'),
  checklistItems: z.string().optional(),
  notes: z.string().optional(),
  notifyCustomer: z.boolean().default(true),
});

type InspectionFormData = z.infer<typeof inspectionFormSchema>;

const inspectionTypes = [
  { value: 'regular', label: '정기점검' },
  { value: 'occasional', label: '수시점검' },
  { value: 'comprehensive', label: '종합정밀점검' },
  { value: 'functional', label: '작동기능점검' },
  { value: 'emergency', label: '긴급점검' },
];

const priorities = [
  { value: 'low', label: '낮음', color: 'text-blue-600' },
  { value: 'medium', label: '보통', color: 'text-yellow-600' },
  { value: 'high', label: '높음', color: 'text-orange-600' },
  { value: 'urgent', label: '긴급', color: 'text-red-600' },
];

const durations = [
  { value: '1', label: '1시간' },
  { value: '2', label: '2시간' },
  { value: '3', label: '3시간' },
  { value: '4', label: '4시간' },
  { value: '8', label: '8시간 (전일)' },
];

// Mock data - Replace with actual API calls
const mockFacilities = [
  { id: '1', name: '서울 ABC 빌딩' },
  { id: '2', name: '강남 XYZ 호텔' },
  { id: '3', name: '판교 테크 센터' },
  { id: '4', name: '인천 로지스틱 센터' },
];

const mockInspectors = [
  { id: '1', name: '김철수 (소방기술사)' },
  { id: '2', name: '이영희 (소방설비기사)' },
  { id: '3', name: '박민수 (소방설비기사)' },
  { id: '4', name: '최지훈 (소방설비기사)' },
];

interface InspectionFormProps {
  onSuccess?: (data: InspectionFormData) => void;
  defaultValues?: Partial<InspectionFormData>;
}

export default function InspectionForm({
  onSuccess,
  defaultValues,
}: InspectionFormProps) {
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
  } = useForm<InspectionFormData>({
    resolver: zodResolver(inspectionFormSchema),
    defaultValues: {
      notifyCustomer: true,
      ...defaultValues,
    },
  });

  const formData = watch();

  const onSubmit = async (data: InspectionFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Inspection form data:', data);

      setIsSuccess(true);
      toast({
        title: '점검이 등록되었습니다',
        description: '점검 일정이 성공적으로 생성되었습니다.',
      });

      onSuccess?.(data);

      setTimeout(() => {
        setIsSuccess(false);
        reset();
      }, 2000);
    } catch (error) {
      toast({
        title: '점검 등록에 실패했습니다',
        description: '잠시 후 다시 시도해주세요.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Facility & Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>시설 및 점검 정보</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="facilityId">
                시설 <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.facilityId}
                onValueChange={(value) => setValue('facilityId', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="시설을 선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  {mockFacilities.map((facility) => (
                    <SelectItem key={facility.id} value={facility.id}>
                      {facility.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.facilityId && (
                <p className="text-sm text-destructive">
                  {errors.facilityId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="inspectionType">
                점검 유형 <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.inspectionType}
                onValueChange={(value) => setValue('inspectionType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="점검 유형을 선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  {inspectionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.inspectionType && (
                <p className="text-sm text-destructive">
                  {errors.inspectionType.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="priority">
                우선순위 <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setValue('priority', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="우선순위를 선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      <span className={priority.color}>
                        {priority.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.priority && (
                <p className="text-sm text-destructive">
                  {errors.priority.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="estimatedDuration">
                예상 소요시간 <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.estimatedDuration}
                onValueChange={(value) =>
                  setValue('estimatedDuration', value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="소요시간을 선택해주세요" />
                </SelectTrigger>
                <SelectContent>
                  {durations.map((duration) => (
                    <SelectItem key={duration.value} value={duration.value}>
                      {duration.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.estimatedDuration && (
                <p className="text-sm text-destructive">
                  {errors.estimatedDuration.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CalendarIcon className="h-5 w-5" />
            <span>일정</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="scheduledDate">
                점검 일자 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="scheduledDate"
                type="date"
                {...register('scheduledDate')}
              />
              {errors.scheduledDate && (
                <p className="text-sm text-destructive">
                  {errors.scheduledDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="scheduledTime">
                점검 시간 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="scheduledTime"
                type="time"
                {...register('scheduledTime')}
              />
              {errors.scheduledTime && (
                <p className="text-sm text-destructive">
                  {errors.scheduledTime.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inspector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>담당자</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="assignedTo">
              담당 점검자 <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.assignedTo}
              onValueChange={(value) => setValue('assignedTo', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="담당자를 선택해주세요" />
              </SelectTrigger>
              <SelectContent>
                {mockInspectors.map((inspector) => (
                  <SelectItem key={inspector.id} value={inspector.id}>
                    {inspector.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.assignedTo && (
              <p className="text-sm text-destructive">
                {errors.assignedTo.message}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="notifyCustomer"
              className="h-4 w-4 rounded border-gray-300"
              {...register('notifyCustomer')}
            />
            <Label htmlFor="notifyCustomer" className="text-sm cursor-pointer">
              고객에게 점검 일정 알림 발송
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>추가 정보</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="checklistItems">점검 항목 (선택)</Label>
            <Textarea
              id="checklistItems"
              placeholder="점검할 특정 항목을 입력해주세요&#10;예: 소화기, 스프링클러, 화재경보기"
              rows={4}
              {...register('checklistItems')}
            />
            <p className="text-xs text-muted-foreground">
              각 항목을 줄바꿈으로 구분해주세요
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">메모 (선택)</Label>
            <Textarea
              id="notes"
              placeholder="점검 관련 추가 메모를 입력해주세요"
              rows={4}
              {...register('notes')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end space-x-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => reset()}
          disabled={isSubmitting}
        >
          초기화
        </Button>
        <Button type="submit" disabled={isSubmitting || isSuccess}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              등록 중...
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle className="mr-2 h-5 w-5" />
              등록 완료
            </>
          ) : (
            <>
              <Save className="mr-2 h-5 w-5" />
              점검 등록
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
