/**
 * GET /api/reports/[id] - Get report by ID
 * PATCH /api/reports/[id] - Update report
 * DELETE /api/reports/[id] - Delete report
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, noContentResponse, validationErrorResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';
import { z } from 'zod';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;

    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        inspection: {
          include: {
            building: {
              include: {
                customer: true,
                company: true,
              },
            },
            inspector: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
              },
            },
            inspectionItems: {
              include: {
                facility: {
                  select: {
                    id: true,
                    name: true,
                    type: true,
                    location: true,
                  },
                },
                checklistItem: true,
              },
            },
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!report) {
      return notFoundResponse('Report not found');
    }

    return successResponse(report);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;
    const body = await request.json();

    // Validate request body
    const updateSchema = z.object({
      title: z.string().optional(),
      content: z.string().optional(),
      status: z.enum(['DRAFT', 'FINALIZED', 'SENT']).optional(),
    });

    const validation = updateSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update report
    const report = await prisma.report.update({
      where: { id },
      data: validation.data,
      include: {
        inspection: {
          select: {
            id: true,
            scheduledDate: true,
            building: {
              select: {
                id: true,
                name: true,
                address: true,
              },
            },
            customer: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return successResponse(report);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;

    await prisma.report.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
