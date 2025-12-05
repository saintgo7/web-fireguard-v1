/**
 * GET /api/customers/[id] - Get customer by ID
 * PATCH /api/customers/[id] - Update customer
 * DELETE /api/customers/[id] - Delete customer
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateCustomerSchema } from '@/lib/api/validation';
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

    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        company: true,
        buildings: {
          include: {
            _count: {
              select: {
                facilities: true,
                inspections: true,
              },
            },
          },
        },
        inspections: {
          orderBy: { scheduledDate: 'desc' },
          take: 10,
          include: {
            building: {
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
        },
        _count: {
          select: {
            buildings: true,
            inspections: true,
          },
        },
      },
    });

    if (!customer) {
      return notFoundResponse('Customer not found');
    }

    return successResponse(customer);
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
    const validation = updateCustomerSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update customer
    const customer = await prisma.customer.update({
      where: { id },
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

    return successResponse(customer);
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

    await prisma.customer.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
