/**
 * POST /api/auth/logout
 * User logout endpoint
 */

import { NextRequest } from 'next/server';
import { clearAuthCookies } from '@/lib/api/auth';
import { successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  // Clear auth cookies
  await clearAuthCookies();

  return successResponse({ message: 'Logged out successfully' });
}
