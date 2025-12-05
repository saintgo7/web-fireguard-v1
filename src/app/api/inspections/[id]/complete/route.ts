/**
 * POST /api/inspections/[id]/complete - Complete an inspection
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { completeInspectionSchema } from '@/lib/api/validation';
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
    const validation = completeInspectionSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Verify inspection exists
    const inspection = await prisma.inspection.findUnique({
      where: { id },
      include: {
        inspectionItems: true,
      },
    });

    if (!inspection) {
      return notFoundResponse('Inspection not found');
    }

    // Check if all items are completed
    const allItemsCompleted = inspection.inspectionItems.every(
      (item) => item.status !== null
    );

    if (!allItemsCompleted) {
      return validationErrorResponse('All inspection items must be completed before completing the inspection');
    }

    // Update inspection to completed
    const updatedInspection = await prisma.inspection.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        completedDate: new Date(),
        findings: validation.data.findings,
        recommendations: validation.data.recommendations,
      },
      include: {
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
            email: true,
          },
        },
        inspector: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        inspectionItems: {
          include: {
            facility: {
              select: {
                id: true,
                name: true,
                type: true,
              },
            },
          },
        },
      },
    });

    return successResponse(updatedInspection);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
