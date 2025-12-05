/**
 * GET /api/buildings - Get all buildings
 * POST /api/buildings - Create a new building
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createBuildingSchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { paginatedResponse, createdResponse, validationErrorResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function GET(request: NextRequest) {
  try {
    await requireAuth(request);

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
    const search = searchParams.get('search') || '';
    const customerId = searchParams.get('customerId');
    const buildingType = searchParams.get('buildingType');

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' as const } },
        { address: { contains: search, mode: 'insensitive' as const } },
      ];
    }

    if (customerId) {
      where.customerId = customerId;
    }

    if (buildingType) {
      where.buildingType = buildingType;
    }

    // Get buildings with pagination
    const [buildings, total] = await Promise.all([
      prisma.building.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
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
          _count: {
            select: {
              facilities: true,
              inspections: true,
            },
          },
        },
      }),
      prisma.building.count({ where }),
    ]);

    return paginatedResponse(buildings, page, limit, total);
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
    const validation = createBuildingSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Get customer's company ID
    const customer = await prisma.customer.findUnique({
      where: { id: validation.data.customerId },
      select: { companyId: true },
    });

    // Create building
    const building = await prisma.building.create({
      data: {
        ...validation.data,
        companyId: customer?.companyId,
      },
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

    return createdResponse(building);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
