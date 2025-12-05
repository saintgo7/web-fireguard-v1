/**
 * GET /api/facilities/[id] - Get facility by ID
 * PATCH /api/facilities/[id] - Update facility
 * DELETE /api/facilities/[id] - Delete facility
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateFacilitySchema } from '@/lib/api/validation';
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

    const facility = await prisma.facility.findUnique({
      where: { id },
      include: {
        building: {
          include: {
            customer: true,
            company: true,
          },
        },
        inspectionItems: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            inspection: {
              select: {
                id: true,
                scheduledDate: true,
                status: true,
              },
            },
          },
        },
        maintenanceRecords: {
          orderBy: { scheduledDate: 'desc' },
          take: 10,
        },
        _count: {
          select: {
            inspectionItems: true,
            maintenanceRecords: true,
          },
        },
      },
    });

    if (!facility) {
      return notFoundResponse('Facility not found');
    }

    return successResponse(facility);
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
    const validation = updateFacilitySchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update facility
    const facility = await prisma.facility.update({
      where: { id },
      data: validation.data,
      include: {
        building: {
          select: {
            id: true,
            name: true,
            address: true,
            customer: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return successResponse(facility);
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

    await prisma.facility.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
