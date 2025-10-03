import { EventEmitter } from 'events';
import dbConnect from '@/lib/dbConnect';
import Event from '@/models/Event';
import Booking from '@/models/Booking';

class ChangeStreamManager extends EventEmitter {
  private changeStreams: any[] = [];

  async initialize() {
    await dbConnect();
    
    // Watch for event changes
    const eventStream = Event.watch();
    eventStream.on('change', (change) => {
      this.emit('eventChange', change);
    });
    this.changeStreams.push(eventStream);
    
    // Watch for booking changes
    const bookingStream = Booking.watch();
    bookingStream.on('change', (change) => {
      this.emit('bookingChange', change);
    });
    this.changeStreams.push(bookingStream);
  }

  close() {
    this.changeStreams.forEach(stream => {
      stream.close();
    });
    this.changeStreams = [];
  }
}

export default new ChangeStreamManager();