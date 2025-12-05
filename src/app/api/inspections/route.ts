/**
 * GET /api/inspections - Get all inspections
 * POST /api/inspections - Create a new inspection
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createInspectionSchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { paginatedResponse, createdResponse, validationErrorResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    const searchParams = request.nextUrl.searchParams;
    const validation = paginationSchema.safeParse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });

    if (!validation.success) {
      return validationErrorResponse('Invalid pagination parameters', validation.error.flatten());
    }

    const { page, limit } = validation.data;
    const skip = (page - 1) * limit;

    // Get filters
    const buildingId = searchParams.get('buildingId');
    const customerId = searchParams.get('customerId');
    const inspectorId = searchParams.get('inspectorId');
    const status = searchParams.get('status');
    const type = searchParams.get('type');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    // Build where clause
    const where: any = {};

    if (buildingId) {
      where.buildingId = buildingId;
    }

    if (customerId) {
      where.customerId = customerId;
    }

    if (inspectorId) {
      where.inspectorId = inspectorId;
    } else if (user.role === 'INSPECTOR') {
      where.inspectorId = user.userId;
    }

    if (status) {
      where.status = status;
    }

    if (type) {
      where.type = type;
    }

    if (dateFrom || dateTo) {
      where.scheduledDate = {};
      if (dateFrom) where.scheduledDate.gte = new Date(dateFrom);
      if (dateTo) where.scheduledDate.lte = new Date(dateTo);
    }

    // Get inspections with pagination
    const [inspections, total] = await Promise.all([
      prisma.inspection.findMany({
        where,
        skip,
        take: limit,
        orderBy: { scheduledDate: 'desc' },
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
          _count: {
            select: {
              inspectionItems: true,
            },
          },
        },
      }),
      prisma.inspection.count({ where }),
    ]);

    return paginatedResponse(inspections, page, limit, total);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);

    const body = await request.json();

    // Validate request body
    const validation = createInspectionSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Get building's customer ID
    const building = await prisma.building.findUnique({
      where: { id: validation.data.buildingId },
      select: { customerId: true },
    });

    // Create inspection
    const inspection = await prisma.inspection.create({
      data: {
        ...validation.data,
        customerId: building?.customerId,
        status: 'SCHEDULED',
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
      },
    });

    return createdResponse(inspection);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
