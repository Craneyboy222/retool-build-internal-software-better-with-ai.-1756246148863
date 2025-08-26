import { useState } from 'react';

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if (permission === 'default') {
      Notification.requestPermission().then(setPermission);
    }
  };

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { permission, requestPermission, notify };
};