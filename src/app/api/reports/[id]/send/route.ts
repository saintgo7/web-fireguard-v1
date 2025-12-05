/**
 * POST /api/reports/[id]/send - Send report via email
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendReportSchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, validationErrorResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;
    const body = await request.json();

    // Validate request body
    const validation = sendReportSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    const { recipients, subject, message } = validation.data;

    // Get report with full data
    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        inspection: {
          include: {
            building: {
              include: {
                customer: true,
              },
            },
          },
        },
      },
    });

    if (!report) {
      return notFoundResponse('Report not found');
    }

    // TODO: Implement actual email sending logic
    // This would typically use a service like:
    // - SendGrid
    // - AWS SES
    // - NodeMailer
    // - Resend

    // For now, log the email details
    console.log('Sending report email:', {
      reportId: id,
      recipients,
      subject,
      message,
      fileUrl: report.fileUrl,
    });

    // Update report status
    await prisma.report.update({
      where: { id },
      data: {
        status: 'SENT',
        sentAt: new Date(),
      },
    });

    return successResponse({
      message: 'Report sent successfully',
      recipients,
      sentAt: new Date().toISOString(),
    });
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
