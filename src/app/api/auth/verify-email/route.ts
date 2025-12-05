/**
 * POST /api/auth/verify-email
 * Email verification endpoint
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyEmailVerificationToken } from '@/lib/api/auth';
import { successResponse, unauthorizedResponse, notFoundResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return unauthorizedResponse('Verification token is required');
    }

    // Verify token
    const email = await verifyEmailVerificationToken(token);

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return notFoundResponse('User not found');
    }

    // Update user email verification status
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true },
    });

    return successResponse({
      message: 'Email verified successfully',
      emailVerified: true,
    });
  } catch (error) {
    const errorResponse = handleApiError(error);
    return unauthorizedResponse(errorResponse.body.error.message);
  }
}
