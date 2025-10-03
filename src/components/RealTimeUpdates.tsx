'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RealTimeUpdates() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  useEffect(() => {
    // Connect to SSE endpoint
    const eventSource = new EventSource('/api/sse');
    
    eventSource.onopen = () => {
      setConnectionStatus('connected');
    };
    
    eventSource.onerror = () => {
      setConnectionStatus('error');
    };
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        // Handle different types of updates
        if (data.type === 'eventChange') {
          const notification = {
            id: Date.now(),
            type: 'event',
            message: `Event updated: ${data.data.documentKey._id}`,
            timestamp: new Date().toISOString()
          };
          setNotifications(prev => [notification, ...prev.slice(0, 4)]);
        } else if (data.type === 'bookingChange') {
          const notification = {
            id: Date.now(),
            type: 'booking',
            message: `Booking updated: ${data.data.documentKey._id}`,
            timestamp: new Date().toISOString()
          };
          setNotifications(prev => [notification, ...prev.slice(0, 4)]);
        } else if (data.type === 'heartbeat') {
          // Heartbeat - do nothing
        }
      } catch (error) {
        console.error('Error parsing SSE data:', error);
      }
    };
    
    // Clean up on unmount
    return () => {
      eventSource.close();
    };
  }, []);
  
  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Connection status indicator */}
      <div className="flex items-center mb-2 text-sm">
        <div className={`w-3 h-3 rounded-full mr-2 ${
          connectionStatus === 'connected' ? 'bg-green-500' : 
          connectionStatus === 'connecting' ? 'bg-yellow-500' : 'bg-red-500'
        }`}></div>
        <span className="text-gray-600 dark:text-gray-300">
          {connectionStatus === 'connected' ? 'Live updates' : 
           connectionStatus === 'connecting' ? 'Connecting...' : 'Connection error'}
        </span>
      </div>
      
      {/* Notifications */}
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`mb-2 p-3 rounded-lg shadow-lg max-w-xs ${
              notification.type === 'event' 
                ? 'bg-blue-100 border border-blue-200 dark:bg-blue-900/30 dark:border-blue-800' 
                : 'bg-green-100 border border-green-200 dark:bg-green-900/30 dark:border-green-800'
            }`}
          >
            <p className="text-sm text-gray-800 dark:text-gray-200">{notification.message}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {new Date(notification.timestamp).toLocaleTimeString()}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}