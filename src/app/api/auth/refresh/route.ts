/**
 * POST /api/auth/refresh
 * Refresh access token endpoint
 */

import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { verifyRefreshToken, generateAccessToken, generateRefreshToken, setAuthCookies } from '@/lib/api/auth';
import { successResponse, unauthorizedResponse, internalServerErrorResponse } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';

export async function POST(request: NextRequest) {
  try {
    // Get refresh token from cookie or body
    const body = await request.json().catch(() => ({}));
    const cookieStore = await cookies();
    const refreshTokenFromCookie = cookieStore.get('refreshToken')?.value;
    const refreshTokenFromBody = body.refreshToken;

    const refreshTokenValue = refreshTokenFromBody || refreshTokenFromCookie;

    if (!refreshTokenValue) {
      return unauthorizedResponse('No refresh token provided');
    }

    // Verify refresh token
    const payload = await verifyRefreshToken(refreshTokenValue);

    // Generate new tokens
    const newAccessToken = await generateAccessToken({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    });

    const newRefreshToken = await generateRefreshToken({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    });

    // Set new auth cookies
    await setAuthCookies(newAccessToken, newRefreshToken);

    return successResponse({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    const errorResponse = handleApiError(error);
    return unauthorizedResponse(errorResponse.body.error.message);
  }
}
