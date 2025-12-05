/**
 * GET /api/inspections/schedule - Get inspection schedule
 * Returns inspections grouped by date for calendar view
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const inspectorId = searchParams.get('inspectorId');

    // Build where clause
    const where: any = {
      status: {
        in: ['SCHEDULED', 'IN_PROGRESS'],
      },
    };

    if (startDate && endDate) {
      where.scheduledDate = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }

    if (inspectorId) {
      where.inspectorId = inspectorId;
    } else if (user.role === 'INSPECTOR') {
      where.inspectorId = user.userId;
    }

    // Get inspections
    const inspections = await prisma.inspection.findMany({
      where,
      orderBy: { scheduledDate: 'asc' },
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
          },
        },
        inspector: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Group by date
    const schedule = inspections.reduce((acc, inspection) => {
      const dateKey = inspection.scheduledDate.toISOString().split('T')[0];
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(inspection);
      return acc;
    }, {} as Record<string, typeof inspections>);

    return successResponse({
      schedule,
      total: inspections.length,
    });
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
