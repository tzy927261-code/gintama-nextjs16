import connectDB from '@/lib/mongodb';

export async function GET() {
  try {
    // Try to connect to MongoDB
    await connectDB();
    
    return Response.json(
      { 
        message: 'MongoDB connected successfully! ✅',
        uri: process.env.MONGODB_URI ? 'URI loaded' : 'URI not found'
      },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { 
        message: 'Failed to connect to MongoDB ❌',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
