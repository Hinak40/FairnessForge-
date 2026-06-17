import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import Toast from './Toast';

export default function ToastContainer() {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      {notifications.map((notification) => (
        <div key={notification.id} className="pointer-events-auto">
          <Toast
            id={notification.id}
            message={notification.message}
            type={notification.type}
            onClose={removeNotification}
          />
        </div>
      ))}
    </div>
  );
}
