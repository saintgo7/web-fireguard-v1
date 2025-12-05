/**
 * GET /api/companies/[id] - Get company by ID
 * PATCH /api/companies/[id] - Update company
 * DELETE /api/companies/[id] - Delete company
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateCompanySchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, noContentResponse, validationErrorResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError, NotFoundError } from '@/lib/api/errors';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;

    const company = await prisma.company.findUnique({
      where: { id },
      include: {
        customers: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        buildings: {
          select: {
            id: true,
            name: true,
            address: true,
          },
        },
        _count: {
          select: {
            customers: true,
            buildings: true,
          },
        },
      },
    });

    if (!company) {
      return notFoundResponse('Company not found');
    }

    return successResponse(company);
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
    const validation = updateCompanySchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update company
    const company = await prisma.company.update({
      where: { id },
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

    return successResponse(company);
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

    await prisma.company.delete({
      where: { id },
    });

    return noContentResponse();
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
