/**
 * GET /api/inspections/[id]/items - Get inspection items
 * POST /api/inspections/[id]/items - Create inspection item
 * PATCH /api/inspections/[id]/items - Batch update inspection items
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createInspectionItemSchema } from '@/lib/api/validation';
import { requireAuth } from '@/lib/api/auth';
import { successResponse, createdResponse, validationErrorResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';
import { z } from 'zod';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;

    // Verify inspection exists
    const inspection = await prisma.inspection.findUnique({
      where: { id },
    });

    if (!inspection) {
      return notFoundResponse('Inspection not found');
    }

    // Get inspection items
    const items = await prisma.inspectionItem.findMany({
      where: { inspectionId: id },
      include: {
        facility: {
          select: {
            id: true,
            name: true,
            type: true,
            location: true,
          },
        },
        checklistItem: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    return successResponse(items);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    const { id } = await params;
    const body = await request.json();

    // Verify inspection exists
    const inspection = await prisma.inspection.findUnique({
      where: { id },
    });

    if (!inspection) {
      return notFoundResponse('Inspection not found');
    }

    // Validate request body
    const validation = createInspectionItemSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Create inspection item
    const item = await prisma.inspectionItem.create({
      data: {
        ...validation.data,
        inspectionId: id,
      },
      include: {
        facility: {
          select: {
            id: true,
            name: true,
            type: true,
            location: true,
          },
        },
        checklistItem: true,
      },
    });

    return createdResponse(item);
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

    // Validate batch update
    const batchSchema = z.object({
      items: z.array(
        z.object({
          id: z.string().uuid(),
          status: z.enum(['PASS', 'FAIL', 'NA']).optional(),
          notes: z.string().optional(),
          photoUrls: z.array(z.string().url()).optional(),
        })
      ),
    });

    const validation = batchSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    // Update items in transaction
    const updatedItems = await prisma.$transaction(
      validation.data.items.map((item) =>
        prisma.inspectionItem.update({
          where: { id: item.id, inspectionId: id },
          data: {
            status: item.status,
            notes: item.notes,
            photoUrls: item.photoUrls,
          },
          include: {
            facility: {
              select: {
                id: true,
                name: true,
                type: true,
                location: true,
              },
            },
            checklistItem: true,
          },
        })
      )
    );

    return successResponse(updatedItems);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
