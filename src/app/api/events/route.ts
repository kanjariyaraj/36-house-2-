import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Event from '@/models/Event';
import { withAuth, withRole } from '@/lib/auth';

// Get all events
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    
    const events = await Event.find({ status: 'published' })
      .populate('organizerId', 'name email')
      .sort({ startDate: 1 });
    
    return NextResponse.json(events, { status: 200 });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Create a new event (organizer only)
export const POST = withRole(['organizer'])(async (req: NextRequest) => {
  try {
    const { title, description, startDate, endDate, venue, capacity, budget, imageUrl } = await req.json();
    const user = (req as any).user;

    await dbConnect();

    const event = await Event.create({
      title,
      description,
      startDate,
      endDate,
      venue,
      capacity,
      budget,
      organizerId: user.id,
      imageUrl
    });

    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
});