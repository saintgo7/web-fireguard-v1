/**
 * GET /api/inspections/[id] - Get inspection by ID
 * PATCH /api/inspections/[id] - Update inspection
 * DELETE /api/inspections/[id] - Delete inspection
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateInspectionSchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, noContentResponse, validationErrorResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;

    const inspection = await prisma.inspection.findUnique({
      where: { id },
      include: {
        building: {
          include: {
            facilities: {
              select: {
                id: true,
                name: true,
                type: true,
                status: true,
              },
            },
          },
        },
        customer: true,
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
        report: {
          select: {
            id: true,
            title: true,
            status: true,
            createdAt: true,
          },
        },
        _count: {
          select: {
            inspectionItems: true,
          },
        },
      },
    });

    if (!inspection) {
      return notFoundResponse('Inspection not found');
    }

    return successResponse(inspection);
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
    const validation = updateInspectionSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update inspection
    const inspection = await prisma.inspection.update({
      where: { id },
      data: validation.data,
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
      },
    });

    return successResponse(inspection);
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

    await prisma.inspection.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
