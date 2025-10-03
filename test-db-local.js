const mongoose = require('mongoose');

// Use the same connection logic as the app
const MONGODB_URI = 'mongodb://127.0.0.1:27017/event-management';

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not defined');
  process.exit(1);
}

console.log('Attempting to connect to MongoDB at:', MONGODB_URI);

async function testConnection() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Successfully connected to MongoDB!');
    
    // Try to list collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name));
    
    await mongoose.connection.close();
    console.log('Connection closed.');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error);
  }
}

testConnection();