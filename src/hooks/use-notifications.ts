
"use client";

import { useEffect, useState, useCallback } from 'react';
import { notifications as mockNotifications } from '@/lib/data';
import type { Notification } from '@/lib/data';

// This is a simple hook to simulate real-time notifications.
// In a real application, you would use a WebSocket or Server-Sent Events.
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const showBrowserNotification = useCallback((notification: Notification) => {
    if (!('Notification' in window)) {
      console.error('This browser does not support desktop notification');
      return;
    }

    if (Notification.permission === 'granted') {
      new Notification('CampusConnect', {
        body: notification.message,
        icon: '/favicon.ico', // You can replace this with a proper logo
        silent: false,
      });
      // Vibrate on mobile devices
      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]); // Vibrate pattern
      }
    }
  }, []);

  useEffect(() => {
    // Request permission on component mount
    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          console.log('Notification permission granted.');
        }
      });
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // This is a mock check for new notifications.
      // In a real app, this logic would be replaced by a push from a server.
      if (mockNotifications.length > notifications.length) {
        const newNotification = mockNotifications[0]; // The newest is at the top
        showBrowserNotification(newNotification);
        setNotifications([...mockNotifications]);
      }
    }, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [notifications, showBrowserNotification]);
}
