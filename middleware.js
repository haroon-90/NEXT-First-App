import { NextResponse } from 'next/server';

// Middleware disabled - using client-side authentication instead
// Admin pages check authentication via /api/admin/check on mount

export function middleware(request) {
  return NextResponse.next();
}
