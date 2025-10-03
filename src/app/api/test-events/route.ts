import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';

export async function GET(req: NextRequest) {
  try {
    // Test database connection
    await dbConnect();
    
    // Return a simple response
    return NextResponse.json({ 
      message: 'Events API test successful',
      timestamp: new Date().toISOString()
    }, { status: 200 });
  } catch (error) {
    console.error('Events API test error:', error);
    return NextResponse.json({ 
      message: 'Events API test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}