/**
 * GET /api/facilities - Get all facilities
 * POST /api/facilities - Create a new facility
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createFacilitySchema } from '@/lib/api/validation';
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
    const buildingId = searchParams.get('buildingId');
    const type = searchParams.get('type');
    const status = searchParams.get('status');

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' as const } },
        { location: { contains: search, mode: 'insensitive' as const } },
        { serialNumber: { contains: search, mode: 'insensitive' as const } },
      ];
    }

    if (buildingId) {
      where.buildingId = buildingId;
    }

    if (type) {
      where.type = type;
    }

    if (status) {
      where.status = status;
    }

    // Get facilities with pagination
    const [facilities, total] = await Promise.all([
      prisma.facility.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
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
          _count: {
            select: {
              inspectionItems: true,
              maintenanceRecords: true,
            },
          },
        },
      }),
      prisma.facility.count({ where }),
    ]);

    return paginatedResponse(facilities, page, limit, total);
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
    const validation = createFacilitySchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Create facility
    const facility = await prisma.facility.create({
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

    return createdResponse(facility);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
