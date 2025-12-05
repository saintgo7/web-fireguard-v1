/**
 * GET /api/customers - Get all customers
 * POST /api/customers - Create a new customer
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { paginationSchema, createCustomerSchema } from '@/lib/api/validation';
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
    const companyId = searchParams.get('companyId');

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' as const } },
        { email: { contains: search, mode: 'insensitive' as const } },
        { phone: { contains: search, mode: 'insensitive' as const } },
      ];
    }

    if (companyId) {
      where.companyId = companyId;
    }

    // Get customers with pagination
    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          company: {
            select: {
              id: true,
              name: true,
            },
          },
          _count: {
            select: {
              buildings: true,
              inspections: true,
            },
          },
        },
      }),
      prisma.customer.count({ where }),
    ]);

    return paginatedResponse(customers, page, limit, total);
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
    const validation = createCustomerSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Create customer
    const customer = await prisma.customer.create({
      data: validation.data,
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return createdResponse(customer);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
