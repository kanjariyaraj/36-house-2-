import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const user = (req as any).user;
    
    // Log the user data for debugging
    console.log('Authenticated user:', user);
    
    return NextResponse.json({ 
      message: 'Authentication successful',
      user: user
    }, { status: 200 });
  } catch (error) {
    console.error('Test auth error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
});