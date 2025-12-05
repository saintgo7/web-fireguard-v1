/**
 * GET /api/buildings/[id] - Get building by ID
 * PATCH /api/buildings/[id] - Update building
 * DELETE /api/buildings/[id] - Delete building
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateBuildingSchema } from '@/lib/api/validation';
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

    const building = await prisma.building.findUnique({
      where: { id },
      include: {
        customer: true,
        company: true,
        facilities: {
          orderBy: { createdAt: 'desc' },
          include: {
            _count: {
              select: {
                inspectionItems: true,
                maintenanceRecords: true,
              },
            },
          },
        },
        inspections: {
          orderBy: { scheduledDate: 'desc' },
          take: 10,
          include: {
            inspector: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            facilities: true,
            inspections: true,
          },
        },
      },
    });

    if (!building) {
      return notFoundResponse('Building not found');
    }

    return successResponse(building);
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
    const validation = updateBuildingSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update building
    const building = await prisma.building.update({
      where: { id },
      data: validation.data,
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return successResponse(building);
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

    await prisma.building.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
