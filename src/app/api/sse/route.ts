import { NextRequest } from 'next/server';
import { EventEmitter } from 'events';
import changeStreamManager from '@/lib/changeStream';

// Extend the global object to store our event emitter
declare global {
  var sseEmitter: EventEmitter | undefined;
}

// Create a global event emitter for SSE
if (!global.sseEmitter) {
  global.sseEmitter = new EventEmitter();
  global.sseEmitter.setMaxListeners(0); // Remove listener limit
}

const sseEmitter = global.sseEmitter;

// Initialize change streams
changeStreamManager.initialize().catch(console.error);

// Listen for changes and emit them
changeStreamManager.on('eventChange', (change) => {
  sseEmitter.emit('eventChange', change);
});

changeStreamManager.on('bookingChange', (change) => {
  sseEmitter.emit('bookingChange', change);
});

export async function GET(req: NextRequest) {
  // Set up SSE headers
  const headers = {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  };

  // Create a new Response with ReadableStream
  const stream = new ReadableStream({
    start(controller) {
      // Send a heartbeat every 30 seconds to keep the connection alive
      const heartbeat = setInterval(() => {
        controller.enqueue(`data: ${JSON.stringify({ type: 'heartbeat' })}\n\n`);
      }, 30000);

      // Handle event changes
      const handleEventChange = (change: any) => {
        controller.enqueue(`data: ${JSON.stringify({ type: 'eventChange', data: change })}\n\n`);
      };

      // Handle booking changes
      const handleBookingChange = (change: any) => {
        controller.enqueue(`data: ${JSON.stringify({ type: 'bookingChange', data: change })}\n\n`);
      };

      // Add listeners
      sseEmitter.on('eventChange', handleEventChange);
      sseEmitter.on('bookingChange', handleBookingChange);

      // Handle client disconnect
      req.signal.addEventListener('abort', () => {
        clearInterval(heartbeat);
        sseEmitter.removeListener('eventChange', handleEventChange);
        sseEmitter.removeListener('bookingChange', handleBookingChange);
        controller.close();
      });
    },
  });

  return new Response(stream, { headers });
}