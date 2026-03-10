import React, { useState, useEffect } from 'react';
import './NotificationSystem.css';

const NotificationSystem = () => {
    const [notifications, setNotifications] = useState([]);
    const [showPanel, setShowPanel] = useState(false);

    useEffect(() => {
        // Mock real-time notifications
        const mockNotifications = [
            {
                id: 1,
                type: 'application',
                title: 'New Application Received',
                message: 'John Doe applied for Frontend Developer position',
                timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
                read: false,
                priority: 'high'
            },
            {
                id: 2,
                type: 'task',
                title: 'Task Completed',
                message: 'Jane Smith completed the Database Design task',
                timestamp: new Date(Date.now() - 15 * 60000), // 15 minutes ago
                read: false,
                priority: 'medium'
            },
            {
                id: 3,
                type: 'submission',
                title: 'Submission Pending Review',
                message: 'Mike Johnson submitted work for API Integration task',
                timestamp: new Date(Date.now() - 30 * 60000), // 30 minutes ago
                read: true,
                priority: 'medium'
            },
            {
                id: 4,
                type: 'deadline',
                title: 'Deadline Approaching',
                message: 'Frontend Development task deadline is tomorrow',
                timestamp: new Date(Date.now() - 60 * 60000), // 1 hour ago
                read: false,
                priority: 'high'
            },
            {
                id: 5,
                type: 'message',
                title: 'New Message',
                message: 'Sarah Wilson sent you a message',
                timestamp: new Date(Date.now() - 2 * 60 * 60000), // 2 hours ago
                read: true,
                priority: 'low'
            }
        ];

        setNotifications(mockNotifications);

        // Simulate real-time notifications
        const interval = setInterval(() => {
            const newNotification = {
                id: Date.now(),
                type: ['application', 'task', 'submission', 'message'][Math.floor(Math.random() * 4)],
                title: 'New Activity',
                message: 'A new activity occurred in your dashboard',
                timestamp: new Date(),
                read: false,
                priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)]
            };

            setNotifications(prev => [newNotification, ...prev.slice(0, 9)]); // Keep only 10 notifications
        }, 30000); // New notification every 30 seconds

        return () => clearInterval(interval);
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const getNotificationIcon = (type) => {
        const icons = {
            application: '👤',
            task: '✅',
            submission: '📋',
            deadline: '⏰',
            message: '💬'
        };
        return icons[type] || '📢';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            low: 'blue',
            medium: 'orange',
            high: 'red'
        };
        return colors[priority] || 'gray';
    };

    const formatTimeAgo = (timestamp) => {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return 'Just now';
    };

    return (
        <div className="notification-system">
            <button 
                className="notification-trigger"
                onClick={() => setShowPanel(!showPanel)}
            >
                <span className="notification-icon">🔔</span>
                {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                )}
            </button>

            {showPanel && (
                <div className="notification-panel">
                    <div className="notification-header">
                        <h3>Notifications</h3>
                        <div className="notification-actions">
                            {unreadCount > 0 && (
                                <button 
                                    onClick={markAllAsRead}
                                    className="mark-all-read"
                                >
                                    Mark all read
                                </button>
                            )}
                            <button 
                                onClick={() => setShowPanel(false)}
                                className="close-panel"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    <div className="notification-list">
                        {notifications.length === 0 ? (
                            <div className="no-notifications">
                                <span className="no-notifications-icon">🔕</span>
                                <p>No notifications yet</p>
                            </div>
                        ) : (
                            notifications.map(notification => (
                                <div 
                                    key={notification.id}
                                    className={`notification-item ${!notification.read ? 'unread' : ''} ${getPriorityColor(notification.priority)}`}
                                    onClick={() => markAsRead(notification.id)}
                                >
                                    <div className="notification-content">
                                        <div className="notification-icon-wrapper">
                                            <span className="notification-type-icon">
                                                {getNotificationIcon(notification.type)}
                                            </span>
                                        </div>
                                        <div className="notification-details">
                                            <h4 className="notification-title">
                                                {notification.title}
                                            </h4>
                                            <p className="notification-message">
                                                {notification.message}
                                            </p>
                                            <span className="notification-time">
                                                {formatTimeAgo(notification.timestamp)}
                                            </span>
                                        </div>
                                        <div className="notification-controls">
                                            {!notification.read && (
                                                <div className="unread-indicator"></div>
                                            )}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteNotification(notification.id);
                                                }}
                                                className="delete-notification"
                                                title="Delete notification"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {notifications.length > 0 && (
                        <div className="notification-footer">
                            <button className="view-all-notifications">
                                View All Notifications
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Overlay to close panel when clicking outside */}
            {showPanel && (
                <div 
                    className="notification-overlay"
                    onClick={() => setShowPanel(false)}
                ></div>
            )}
        </div>
    );
};

export default NotificationSystem;