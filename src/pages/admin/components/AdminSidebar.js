import React from 'react';
import './AdminSidebar.css';

const AdminSidebar = ({ activeSection, setActiveSection, collapsed, setCollapsed }) => {
    const menuItems = [
        {
            id: 'overview',
            label: 'Overview',
            icon: '📊',
            category: 'main'
        },
        {
            id: 'user-management',
            label: 'User Management',
            icon: '👥',
            category: 'management',
            submenu: [
                { id: 'students', label: 'Students', icon: '🎓' },
                { id: 'recruiters', label: 'Recruiters', icon: '🏢' }
            ]
        },
        {
            id: 'opportunity-management',
            label: 'Opportunities',
            icon: '💼',
            category: 'management'
        },
        {
            id: 'task-oversight',
            label: 'Task Oversight',
            icon: '📋',
            category: 'management'
        },
        {
            id: 'analytics',
            label: 'Analytics & Reports',
            icon: '📈',
            category: 'insights'
        },
        {
            id: 'notifications',
            label: 'Notifications',
            icon: '🔔',
            category: 'communication'
        },
        {
            id: 'quality-control',
            label: 'Quality Control',
            icon: '⭐',
            category: 'moderation'
        },
        {
            id: 'system-settings',
            label: 'System Settings',
            icon: '⚙️',
            category: 'system'
        },
        {
            id: 'admin-activity',
            label: 'Admin Activity',
            icon: '🧑‍💻',
            category: 'system'
        }
    ];

    const categories = {
        main: 'Dashboard',
        management: 'Management',
        insights: 'Analytics',
        communication: 'Communication',
        moderation: 'Moderation',
        system: 'System'
    };

    const groupedItems = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {});

    return (
        <div className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">🚀</div>
                    {!collapsed && (
                        <div className="logo-text">
                            <h2>Admin Panel</h2>
                            <p>Management Console</p>
                        </div>
                    )}
                </div>
                <button 
                    className="collapse-btn"
                    onClick={() => setCollapsed(!collapsed)}
                    title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? '→' : '←'}
                </button>
            </div>

            <div className="sidebar-content">
                {Object.entries(groupedItems).map(([category, items]) => (
                    <div key={category} className="menu-category">
                        {!collapsed && (
                            <div className="category-header">
                                <span className="category-title">{categories[category]}</span>
                            </div>
                        )}
                        <div className="menu-items">
                            {items.map((item) => (
                                <div key={item.id} className="menu-item-container">
                                    <button
                                        className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
                                        onClick={() => setActiveSection(item.id)}
                                        title={collapsed ? item.label : ''}
                                    >
                                        <span className="menu-icon">{item.icon}</span>
                                        {!collapsed && (
                                            <>
                                                <span className="menu-label">{item.label}</span>
                                                {item.submenu && (
                                                    <span className="submenu-arrow">›</span>
                                                )}
                                            </>
                                        )}
                                    </button>
                                    {item.submenu && !collapsed && activeSection === item.id && (
                                        <div className="submenu">
                                            {item.submenu.map((subItem) => (
                                                <button
                                                    key={subItem.id}
                                                    className="submenu-item"
                                                    onClick={() => setActiveSection(subItem.id)}
                                                >
                                                    <span className="submenu-icon">{subItem.icon}</span>
                                                    <span className="submenu-label">{subItem.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="sidebar-footer">
                {!collapsed && (
                    <div className="admin-info">
                        <div className="admin-avatar">
                            <img src="/api/placeholder/40/40" alt="Admin" />
                        </div>
                        <div className="admin-details">
                            <p className="admin-name">Admin User</p>
                            <p className="admin-role">System Administrator</p>
                        </div>
                    </div>
                )}
                <div className="sidebar-actions">
                    <button className="action-btn" title="Settings">
                        ⚙️
                    </button>
                    <button className="action-btn logout" title="Logout">
                        🚪
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminSidebar;