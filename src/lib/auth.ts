import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = '1d';

export interface JwtPayload {
  id: string;
  role: string;
}

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch (error) {
    return null;
  }
}

export async function getCurrentUser() {
  // Only run on server side
  if (typeof window !== 'undefined') {
    return null;
  }
  
  // Dynamically import the User model to avoid client-side issues
  const { default: User } = await import('@/models/User');
  
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return null;
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return null;
  }

  await dbConnect();
  const user = await User.findById(decoded.id).select('-password');
  return user;
}

export function withAuth(handler: Function) {
  return async (req: NextRequest) => {
    // Only run on server side
    if (typeof window !== 'undefined') {
      return NextResponse.json({ message: 'Server-side only' }, { status: 500 });
    }
    
    const token = req.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ message: 'Authentication required' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    (req as any).user = decoded;
    return handler(req);
  };
}

export function withRole(allowedRoles: string[]) {
  return (handler: Function) => {
    return withAuth(async (req: NextRequest) => {
      // Only run on server side
      if (typeof window !== 'undefined') {
        return NextResponse.json({ message: 'Server-side only' }, { status: 500 });
      }
      
      const user = (req as any).user;
      
      if (!allowedRoles.includes(user.role)) {
        return NextResponse.json({ message: 'Insufficient permissions' }, { status: 403 });
      }
      
      return handler(req);
    });
  };
}

// Helper function to get user from middleware headers
export function getUserFromRequest(req: NextRequest) {
  const userId = req.headers.get('x-user-id');
  const userRole = req.headers.get('x-user-role');
  
  if (!userId || !userRole) {
    return null;
  }
  
  return { id: userId, role: userRole };
}