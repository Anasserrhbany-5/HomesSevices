import { useState, useEffect, useCallback } from 'react';
import { getNotifications, getUnreadNotificationCount, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification } from '../utils/api';
import { useAuth } from '../context/AuthContext';
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user, logout } = useAuth();
  const token = localStorage.getItem('token');
  const loadNotifications = useCallback(async () => {
    if (!user || !token) {
      if (user && !token) {
        logout();
      }
      return;
    }
    try {
      setLoading(true);
      const data = await getNotifications();
      setNotifications(data);
      setError(''); 
    } catch (err) {
      console.error('Failed to load notifications:', err);
      if (err.message.includes('Invalid token') || err.message.includes('401')) {
        console.log('Authentication error detected, clearing notifications');
        setNotifications([]);
        setUnreadCount(0);
        return;
      }
      setError(err.message || 'Impossible de charger les notifications');
    } finally {
      setLoading(false);
    }
  }, [user, token, logout]);
  const loadUnreadCount = useCallback(async () => {
    if (!user || !token) {
      if (user && !token) {
        logout();
      }
      return;
    }
    try {
      const data = await getUnreadNotificationCount();
      setUnreadCount(data.count);
    } catch (err) {
      console.error('Failed to load unread count:', err);
      if (err.message.includes('Invalid token') || err.message.includes('401')) {
        console.log('Authentication error detected for unread count, setting to 0');
        setUnreadCount(0);
        return;
      }
    }
  }, [user, token, logout]);
  const markAsRead = useCallback(async (id) => {
    try {
      await markNotificationAsRead(id);
      setNotifications(prev =>
        prev.map(notif =>
          notif.id === id ? { ...notif, is_read: true } : notif
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  }, []);
  const markAllAsRead = useCallback(async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications(prev =>
        prev.map(notif => ({ ...notif, is_read: true }))
      );
      setUnreadCount(0);
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  }, []);
  const removeNotification = useCallback(async (id) => {
    try {
      await deleteNotification(id);
      setNotifications(prev => prev.filter(notif => notif.id !== id));
      const deletedNotif = notifications.find(n => n.id === id);
      if (deletedNotif && !deletedNotif.is_read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  }, [notifications]);
  const addNotification = useCallback((notification) => {
    setNotifications(prev => [notification, ...prev]);
    if (!notification.is_read) {
      setUnreadCount(prev => prev + 1);
    }
  }, []);
  useEffect(() => {
    if (user && token) {
      loadNotifications();
      loadUnreadCount();
    } else {
      if (user && !token) {
        logout();
      }
      setNotifications([]);
      setUnreadCount(0);
      setError('');
    }
  }, [user, token, logout, loadNotifications, loadUnreadCount]);
  return {
    notifications,
    unreadCount,
    loading,
    error,
    loadNotifications,
    loadUnreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    addNotification
  };
};