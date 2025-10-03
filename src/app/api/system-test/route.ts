import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Check if required environment variables are set
    const requiredEnvVars = [
      'MONGODB_URI',
      'JWT_SECRET',
      'NEXT_PUBLIC_APP_URL'
    ];
    
    const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);
    
    if (missingEnvVars.length > 0) {
      return NextResponse.json({ 
        message: 'Missing environment variables',
        missing: missingEnvVars
      }, { status: 500 });
    }
    
    // Check environment variable values
    const envInfo = {
      MONGODB_URI: process.env.MONGODB_URI ? 'Set' : 'Not set',
      JWT_SECRET: process.env.JWT_SECRET ? 'Set' : 'Not set',
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'Not set'
    };
    
    return NextResponse.json({ 
      message: 'Environment variables are properly configured',
      envInfo
    }, { status: 200 });
  } catch (error) {
    console.error('System test error:', error);
    return NextResponse.json({ 
      message: 'System test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
