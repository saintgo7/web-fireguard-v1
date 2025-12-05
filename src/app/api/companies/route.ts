/**
 * GET /api/companies - Get all companies
 * POST /api/companies - Create a new company
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createCompanySchema } from '@/lib/api/validation';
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

    // Get search query
    const search = searchParams.get('search') || '';

    // Build where clause
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { businessNumber: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    // Get companies with pagination
    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: {
              customers: true,
              buildings: true,
            },
          },
        },
      }),
      prisma.company.count({ where }),
    ]);

    return paginatedResponse(companies, page, limit, total);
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
    const validation = createCompanySchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Create company
    const company = await prisma.company.create({
      data: validation.data,
      include: {
        _count: {
          select: {
            customers: true,
            buildings: true,
          },
        },
      },
    });

    return createdResponse(company);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
