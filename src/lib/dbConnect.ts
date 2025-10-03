import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

// Simple caching approach without global references
let cached: { conn: any; promise: any } | null = null;

async function dbConnect() {
  // If we have a cached connection, return it
  if (cached && cached.conn) {
    return cached.conn;
  }
  
  // If we don't have a cached promise, create one
  if (!cached || !cached.promise) {
    const opts = {
      bufferCommands: false,
    };
    
    // Create the promise
    const promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      return mongoose;
    });
    
    // Cache the promise
    cached = { conn: null, promise };
  }
  
  try {
    // Wait for the connection
    cached.conn = await cached.promise;
  } catch (e) {
    // Reset the cache on error
    cached = null;
    throw e;
  }
  
  return cached.conn;
}

export default dbConnect;