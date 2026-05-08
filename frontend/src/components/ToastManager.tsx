import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export default function ToastManager() {
  const notifications = useAppStore((state) => state.notifications);
  const clearNotifications = useAppStore((state) => state.clearNotifications);

  useEffect(() => {
    if (!notifications.length) return;
    const timeout = window.setTimeout(() => clearNotifications(), 6000);
    return () => window.clearTimeout(timeout);
  }, [notifications]);

  if (!notifications.length) return null;
  return (
    <div className="toast-stack">
      {notifications.map((note) => (
        <div key={note.id} className="toast-card">
          {note.message}
        </div>
      ))}
    </div>
  );
}
