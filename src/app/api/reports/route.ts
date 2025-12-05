/**
 * GET /api/reports - Get all reports
 * POST /api/reports - Create a new report
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createReportSchema } from '@/lib/api/validation';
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
    const inspectionId = searchParams.get('inspectionId');
    const customerId = searchParams.get('customerId');
    const status = searchParams.get('status');
    const type = searchParams.get('type');

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' as const } },
        { content: { contains: search, mode: 'insensitive' as const } },
      ];
    }

    if (inspectionId) {
      where.inspectionId = inspectionId;
    }

    if (customerId) {
      where.inspection = {
        customerId: customerId,
      };
    }

    if (status) {
      where.status = status;
    }

    if (type) {
      where.type = type;
    }

    // Get reports with pagination
    const [reports, total] = await Promise.all([
      prisma.report.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          inspection: {
            select: {
              id: true,
              scheduledDate: true,
              status: true,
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
      }),
      prisma.report.count({ where }),
    ]);

    return paginatedResponse(reports, page, limit, total);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    const body = await request.json();

    // Validate request body
    const validation = createReportSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Create report
    const report = await prisma.report.create({
      data: {
        ...validation.data,
        createdById: user.userId,
        status: 'DRAFT',
      },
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

    return createdResponse(report);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
