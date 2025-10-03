import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Event from '@/models/Event';
import { withAuth, withRole } from '@/lib/auth';
import mongoose from 'mongoose';

// Get a specific event
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ message: 'Invalid event ID' }, { status: 400 });
    }
    
    const event = await Event.findById(params.id)
      .populate('organizerId', 'name email');
    
    if (!event) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 });
    }
    
    return NextResponse.json(event, { status: 200 });
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Update an event (organizer only)
export const PUT = withRole(['organizer'])(async (req: NextRequest, { params }: { params: { id: string } }) => {
  try {
    const { title, description, startDate, endDate, venue, capacity, budget, status, imageUrl } = await req.json();
    const user = (req as any).user;

    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ message: 'Invalid event ID' }, { status: 400 });
    }

    const event = await Event.findById(params.id);
    
    if (!event) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 });
    }

    // Check if user is the organizer of this event
    if (event.organizerId.toString() !== user.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      params.id,
      {
        title,
        description,
        startDate,
        endDate,
        venue,
        capacity,
        budget,
        status,
        imageUrl
      },
      { new: true }
    );

    return NextResponse.json(updatedEvent, { status: 200 });
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
});

// Delete an event (organizer only)
export const DELETE = withRole(['organizer'])(async (req: NextRequest, { params }: { params: { id: string } }) => {
  try {
    const user = (req as any).user;

    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ message: 'Invalid event ID' }, { status: 400 });
    }

    const event = await Event.findById(params.id);
    
    if (!event) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 });
    }

    // Check if user is the organizer of this event
    if (event.organizerId.toString() !== user.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await Event.findByIdAndDelete(params.id);

    return NextResponse.json({ message: 'Event deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
});