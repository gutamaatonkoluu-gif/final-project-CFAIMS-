import React, { useState } from 'react';
import './AdminHeader.css';

const AdminHeader = ({ adminData, onToggleSidebar }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const notifications = [
        {
            id: 1,
            type: 'approval',
            title: 'New Recruiter Registration',
            message: 'TechCorp Inc. requires approval',
            time: '5 minutes ago',
            unread: true
        },
        {
            id: 2,
            type: 'alert',
            title: 'System Alert',
            message: 'High server load detected',
            time: '15 minutes ago',
            unread: true
        },
        {
            id: 3,
            type: 'report',
            title: 'Content Report',
            message: 'Inappropriate job posting reported',
            time: '1 hour ago',
            unread: false
        }
    ];

    const getNotificationIcon = (type) => {
        const icons = {
            approval: '👤',
            alert: '⚠️',
            report: '🚨',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    };

    return (
        <header className="admin-header">
            <div className="header-left">
                <button 
                    className="mobile-menu-btn"
                    onClick={onToggleSidebar}
                >
                    ☰
                </button>
                <div className="breadcrumb">
                    <span className="breadcrumb-item">Admin</span>
                    <span className="breadcrumb-separator">›</span>
                    <span className="breadcrumb-item current">Dashboard</span>
                </div>
            </div>

            <div className="header-center">
                <div className="search-container">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search users, opportunities, or reports..."
                            className="search-input"
                        />
                        <kbd className="search-shortcut">⌘K</kbd>
                    </div>
                </div>
            </div>

            <div className="header-right">
                {/* System Status */}
                <div className="system-status">
                    <div className="status-indicator online" title="System Online">
                        <div className="status-dot"></div>
                        <span className="status-text">Online</span>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="quick-stats">
                    <div className="quick-stat" title="Pending Approvals">
                        <span className="stat-icon">⏳</span>
                        <span className="stat-value">{adminData.pendingApprovals}</span>
                    </div>
                    <div className="quick-stat" title="System Alerts">
                        <span className="stat-icon">🚨</span>
                        <span className="stat-value">{adminData.systemAlerts}</span>
                    </div>
                </div>

                {/* Notifications */}
                <div className="header-dropdown">
                    <button
                        className="notification-btn"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <span className="notification-icon">🔔</span>
                        {notifications.filter(n => n.unread).length > 0 && (
                            <span className="notification-badge">
                                {notifications.filter(n => n.unread).length}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="dropdown-menu notifications-dropdown">
                            <div className="dropdown-header">
                                <h3>Notifications</h3>
                                <button className="mark-all-read">Mark all read</button>
                            </div>
                            <div className="notifications-list">
                                {notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`notification-item ${notification.unread ? 'unread' : ''}`}
                                    >
                                        <div className="notification-icon">
                                            {getNotificationIcon(notification.type)}
                                        </div>
                                        <div className="notification-content">
                                            <h4 className="notification-title">
                                                {notification.title}
                                            </h4>
                                            <p className="notification-message">
                                                {notification.message}
                                            </p>
                                            <span className="notification-time">
                                                {notification.time}
                                            </span>
                                        </div>
                                        {notification.unread && (
                                            <div className="unread-indicator"></div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="dropdown-footer">
                                <button className="view-all-notifications">
                                    View All Notifications
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Admin Profile */}
                <div className="header-dropdown">
                    <button
                        className="profile-btn"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <div className="profile-avatar">
                            <img src="/api/placeholder/32/32" alt="Admin" />
                        </div>
                        <div className="profile-info">
                            <span className="profile-name">Admin User</span>
                            <span className="profile-role">Administrator</span>
                        </div>
                        <span className="dropdown-arrow">▼</span>
                    </button>

                    {showProfile && (
                        <div className="dropdown-menu profile-dropdown">
                            <div className="profile-header">
                                <div className="profile-avatar-large">
                                    <img src="/api/placeholder/48/48" alt="Admin" />
                                </div>
                                <div className="profile-details">
                                    <h3>Admin User</h3>
                                    <p>admin@platform.com</p>
                                    <span className="profile-badge">Super Admin</span>
                                </div>
                            </div>
                            <div className="profile-menu">
                                <button className="profile-menu-item">
                                    <span className="menu-icon">👤</span>
                                    Profile Settings
                                </button>
                                <button className="profile-menu-item">
                                    <span className="menu-icon">🔐</span>
                                    Security
                                </button>
                                <button className="profile-menu-item">
                                    <span className="menu-icon">🎨</span>
                                    Preferences
                                </button>
                                <div className="menu-divider"></div>
                                <button className="profile-menu-item">
                                    <span className="menu-icon">📊</span>
                                    Activity Log
                                </button>
                                <button className="profile-menu-item">
                                    <span className="menu-icon">❓</span>
                                    Help & Support
                                </button>
                                <div className="menu-divider"></div>
                                <button className="profile-menu-item logout">
                                    <span className="menu-icon">🚪</span>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Click outside to close dropdowns */}
            {(showNotifications || showProfile) && (
                <div
                    className="dropdown-overlay"
                    onClick={() => {
                        setShowNotifications(false);
                        setShowProfile(false);
                    }}
                ></div>
            )}
        </header>
    );
};

export default AdminHeader;