import React, { useState } from 'react';
import './NotificationsCenter.css';

const NotificationsCenter = ({ notifications, setNotifications }) => {
    const [filter, setFilter] = useState('all');
    const [selectedNotifications, setSelectedNotifications] = useState([]);

    const handleMarkAsRead = (notificationId) => {
        setNotifications(prev => 
            prev.map(notif => 
                notif._id === notificationId 
                    ? { ...notif, read: true }
                    : notif
            )
        );
    };

    const handleMarkAllAsRead = () => {
        setNotifications(prev => 
            prev.map(notif => ({ ...notif, read: true }))
        );
    };

    const handleDeleteNotification = (notificationId) => {
        setNotifications(prev => 
            prev.filter(notif => notif._id !== notificationId)
        );
    };

    const handleBulkAction = (action) => {
        if (action === 'markRead') {
            setNotifications(prev => 
                prev.map(notif => 
                    selectedNotifications.includes(notif._id)
                        ? { ...notif, read: true }
                        : notif
                )
            );
        } else if (action === 'delete') {
            setNotifications(prev => 
                prev.filter(notif => !selectedNotifications.includes(notif._id))
            );
        }
        setSelectedNotifications([]);
    };

    const handleSelectNotification = (notificationId) => {
        setSelectedNotifications(prev => 
            prev.includes(notificationId)
                ? prev.filter(id => id !== notificationId)
                : [...prev, notificationId]
        );
    };

    const filteredNotifications = notifications.filter(notif => {
        switch (filter) {
            case 'unread':
                return !notif.read;
            case 'application_update':
                return notif.type === 'application_update';
            case 'new_opportunity':
                return notif.type === 'new_opportunity';
            case 'message':
                return notif.type === 'message';
            default:
                return true;
        }
    });

    const getNotificationIcon = (type) => {
        const icons = {
            application_update: '📄',
            new_opportunity: '💼',
            message: '💬',
            interview: '🎯',
            reminder: '⏰',
            system: '⚙️'
        };
        return icons[type] || '📢';
    };

    const getNotificationColor = (type) => {
        const colors = {
            application_update: 'blue',
            new_opportunity: 'green',
            message: 'purple',
            interview: 'orange',
            reminder: 'yellow',
            system: 'gray'
        };
        return colors[type] || 'gray';
    };

    const formatTimeAgo = (dateString) => {
        const now = new Date();
        const notifDate = new Date(dateString);
        const diffInMinutes = Math.floor((now - notifDate) / (1000 * 60));
        
        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays}d ago`;
        
        return notifDate.toLocaleDateString();
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="notifications-center">
            <div className="notifications-header">
                <div className="header-content">
                    <h2>Notifications Center</h2>
                    <p>Stay updated with your applications and opportunities</p>
                </div>
                <div className="header-stats">
                    <div className="stat-item">
                        <span className="stat-value">{notifications.length}</span>
                        <span className="stat-label">Total</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value unread">{unreadCount}</span>
                        <span className="stat-label">Unread</span>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <button 
                    onClick={handleMarkAllAsRead}
                    className="action-btn"
                    disabled={unreadCount === 0}
                >
                    <span>✓</span>
                    Mark All Read
                </button>
                
                {selectedNotifications.length > 0 && (
                    <div className="bulk-actions">
                        <span className="selection-count">
                            {selectedNotifications.length} selected
                        </span>
                        <button 
                            onClick={() => handleBulkAction('markRead')}
                            className="bulk-btn"
                        >
                            Mark Read
                        </button>
                        <button 
                            onClick={() => handleBulkAction('delete')}
                            className="bulk-btn delete"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs">
                {[
                    { id: 'all', label: 'All Notifications', count: notifications.length },
                    { id: 'unread', label: 'Unread', count: unreadCount },
                    { id: 'application_update', label: 'Applications', count: notifications.filter(n => n.type === 'application_update').length },
                    { id: 'new_opportunity', label: 'Opportunities', count: notifications.filter(n => n.type === 'new_opportunity').length },
                    { id: 'message', label: 'Messages', count: notifications.filter(n => n.type === 'message').length }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setFilter(tab.id)}
                        className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
                    >
                        {tab.label}
                        <span className="tab-count">({tab.count})</span>
                    </button>
                ))}
            </div>

            {/* Notifications List */}
            <div className="notifications-list">
                {filteredNotifications.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔔</div>
                        <h3>No notifications</h3>
                        <p>
                            {filter === 'unread' 
                                ? 'All caught up! No unread notifications.'
                                : 'You don\'t have any notifications yet.'
                            }
                        </p>
                    </div>
                ) : (
                    filteredNotifications.map(notification => (
                        <div 
                            key={notification._id}
                            className={`notification-item ${!notification.read ? 'unread' : ''} ${getNotificationColor(notification.type)}`}
                        >
                            <div className="notification-checkbox">
                                <input
                                    type="checkbox"
                                    checked={selectedNotifications.includes(notification._id)}
                                    onChange={() => handleSelectNotification(notification._id)}
                                />
                            </div>
                            
                            <div className="notification-icon">
                                {getNotificationIcon(notification.type)}
                            </div>
                            
                            <div className="notification-content">
                                <div className="notification-header">
                                    <h4 className="notification-title">{notification.title}</h4>
                                    <span className="notification-time">
                                        {formatTimeAgo(notification.createdAt)}
                                    </span>
                                </div>
                                <p className="notification-message">{notification.message}</p>
                                <div className="notification-type-badge">
                                    {notification.type.replace('_', ' ')}
                                </div>
                            </div>
                            
                            <div className="notification-actions">
                                {!notification.read && (
                                    <button
                                        onClick={() => handleMarkAsRead(notification._id)}
                                        className="mark-read-btn"
                                        title="Mark as read"
                                    >
                                        ✓
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDeleteNotification(notification._id)}
                                    className="delete-btn"
                                    title="Delete notification"
                                >
                                    🗑️
                                </button>
                            </div>
                            
                            {!notification.read && <div className="unread-indicator"></div>}
                        </div>
                    ))
                )}
            </div>

            {/* Notification Settings */}
            <div className="notification-settings">
                <h3>Notification Preferences</h3>
                <div className="settings-grid">
                    <div className="setting-item">
                        <div className="setting-info">
                            <h4>Application Updates</h4>
                            <p>Get notified when your application status changes</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                    
                    <div className="setting-item">
                        <div className="setting-info">
                            <h4>New Opportunities</h4>
                            <p>Receive alerts for new matching opportunities</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                    
                    <div className="setting-item">
                        <div className="setting-info">
                            <h4>Messages</h4>
                            <p>Get notified of new messages from recruiters</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                    
                    <div className="setting-item">
                        <div className="setting-info">
                            <h4>Interview Reminders</h4>
                            <p>Receive reminders for upcoming interviews</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotificationsCenter;