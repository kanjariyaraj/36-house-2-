import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import mongoose from 'mongoose';

export async function GET(req: NextRequest) {
  try {
    console.log('Attempting to connect to MongoDB...');
    
    // Test database connection
    await dbConnect();
    console.log('Connected to MongoDB successfully');
    
    // Try to fetch a user count
    const userCount = await User.countDocuments();
    console.log('User count:', userCount);
    
    // Get database name
    const dbName = mongoose.connection.db.databaseName;
    console.log('Database name:', dbName);
    
    // List collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    return NextResponse.json({ 
      message: 'Database connection successful',
      database: dbName,
      userCount: userCount,
      collections: collections.map(c => c.name)
    }, { status: 200 });
  } catch (error) {
    console.error('Database test error:', error);
    return NextResponse.json({ 
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}