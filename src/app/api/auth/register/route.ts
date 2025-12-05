/**
 * POST /api/auth/register
 * User registration endpoint
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { registerSchema } from '@/lib/api/validation';
import { hashPassword, generateAccessToken, generateRefreshToken, setAuthCookies, generateEmailVerificationToken } from '@/lib/api/auth';
import { successResponse, validationErrorResponse, conflictResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse('Validation failed', validation.error.flatten());
    }

    const { email, password, name, phone, role } = validation.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return conflictResponse('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        phone,
        role,
        emailVerified: false,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        emailVerified: true,
        createdAt: true,
      },
    });

    // Generate tokens
    const accessToken = await generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = await generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Set auth cookies
    await setAuthCookies(accessToken, refreshToken);

    // Generate email verification token
    const verificationToken = await generateEmailVerificationToken(user.email);

    // TODO: Send verification email
    // await sendVerificationEmail(user.email, verificationToken);

    return successResponse({
      user,
      accessToken,
      refreshToken,
      verificationToken, // Remove in production, send via email only
    }, 201);
  } catch (error) {
    const errorResponse = handleApiError(error);
    return internalServerErrorResponse(errorResponse.body.error.message);
  }
}
