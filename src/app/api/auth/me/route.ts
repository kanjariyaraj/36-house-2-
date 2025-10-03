import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const user = (req as any).user;
    
    await dbConnect();
    
    const fullUser = await User.findById(user.id).select('-password');
    
    if (!fullUser) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json({ user: fullUser }, { status: 200 });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
});