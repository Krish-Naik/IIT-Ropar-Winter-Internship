import React from 'react';
import { useDesignHubStore } from '../store';

export const NotificationsPanel: React.FC = () => {
  const notifications = useDesignHubStore((s) => s.notifications);
  const addNotification = useDesignHubStore((s) => s.addNotification);
  const markAsRead = useDesignHubStore((s) => s.markAsRead);
  const clearNotifications = useDesignHubStore((s) => s.clearNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc' }}>
      <h2>Notifications ({unreadCount})</h2>

      <ul>
        {notifications
          .filter((n) => !n.read) // only show unread
          .map((n) => (
            <li key={n.id}>
              {n.message}{' '}
              <button onClick={() => markAsRead(n.id)}>Mark as Read</button>
            </li>
          ))}
      </ul>

      <button
        onClick={() =>
          addNotification({
            id: Date.now().toString(),
            message: 'New notification!',
            read: false,
          })
        }
      >
        Add Notification
      </button>

      <button onClick={clearNotifications}>Clear All</button>
    </div>
  );
};
