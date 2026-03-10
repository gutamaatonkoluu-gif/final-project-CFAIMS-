import React, { useState, useEffect } from 'react';
import './UserManagement.css';

const UserManagement = () => {
    const [activeTab, setActiveTab] = useState('students');
    const [students, setStudents] = useState([]);
    const [recruiters, setRecruiters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [showUserModal, setShowUserModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        setLoading(true);
        try {
            // Mock data - replace with actual API calls
            const mockStudents = [
                {
                    id: 1,
                    name: 'Sarah Johnson',
                    email: 'sarah.johnson@email.com',
                    status: 'active',
                    joinDate: '2024-01-15',
                    applications: 12,
                    completedTasks: 8,
                    rating: 4.8,
                    skills: ['React', 'JavaScript', 'Node.js'],
                    university: 'MIT',
                    lastActive: '2024-03-08'
                },
                {
                    id: 2,
                    name: 'Michael Chen',
                    email: 'michael.chen@email.com',
                    status: 'pending',
                    joinDate: '2024-03-01',
                    applications: 5,
                    completedTasks: 2,
                    rating: 4.2,
                    skills: ['Python', 'Django', 'PostgreSQL'],
                    university: 'Stanford',
                    lastActive: '2024-03-07'
                },
                {
                    id: 3,
                    name: 'Emily Rodriguez',
                    email: 'emily.rodriguez@email.com',
                    status: 'suspended',
                    joinDate: '2023-11-20',
                    applications: 25,
                    completedTasks: 18,
                    rating: 3.9,
                    skills: ['Java', 'Spring Boot', 'MySQL'],
                    university: 'UC Berkeley',
                    lastActive: '2024-02-28'
                }
            ];

            const mockRecruiters = [
                {
                    id: 1,
                    name: 'TechCorp Inc.',
                    email: 'hr@techcorp.com',
                    status: 'active',
                    joinDate: '2023-08-10',
                    postedJobs: 15,
                    hiredStudents: 8,
                    rating: 4.6,
                    industry: 'Technology',
                    companySize: '500-1000',
                    lastActive: '2024-03-08'
                },
                {
                    id: 2,
                    name: 'StartupXYZ',
                    email: 'jobs@startupxyz.com',
                    status: 'pending',
                    joinDate: '2024-02-28',
                    postedJobs: 3,
                    hiredStudents: 0,
                    rating: 0,
                    industry: 'Fintech',
                    companySize: '10-50',
                    lastActive: '2024-03-07'
                }
            ];

            setStudents(mockStudents);
            setRecruiters(mockRecruiters);
        } catch (error) {
            console.error('Error loading user data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = (userId, newStatus, userType) => {
        if (userType === 'student') {
            setStudents(prev => prev.map(student => 
                student.id === userId ? { ...student, status: newStatus } : student
            ));
        } else {
            setRecruiters(prev => prev.map(recruiter => 
                recruiter.id === userId ? { ...recruiter, status: newStatus } : recruiter
            ));
        }
    };

    const handleBulkAction = (action) => {
        selectedUsers.forEach(userId => {
            handleStatusChange(userId, action, activeTab === 'students' ? 'student' : 'recruiter');
        });
        setSelectedUsers([]);
    };

    const filteredData = () => {
        const data = activeTab === 'students' ? students : recruiters;
        return data.filter(user => {
            const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                user.email.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
            return matchesSearch && matchesStatus;
        });
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { color: 'green', label: 'Active' },
            pending: { color: 'orange', label: 'Pending' },
            suspended: { color: 'red', label: 'Suspended' },
            rejected: { color: 'gray', label: 'Rejected' }
        };
        const config = statusConfig[status] || statusConfig.pending;
        
        return (
            <span className={`status-badge ${config.color}`}>
                {config.label}
            </span>
        );
    };

    const UserModal = ({ user, onClose, onSave }) => {
        const [formData, setFormData] = useState(user || {});

        return (
            <div className="modal-overlay">
                <div className="modal-content user-modal">
                    <div className="modal-header">
                        <h3>{user ? 'Edit User' : 'Add User'}</h3>
                        <button className="close-btn" onClick={onClose}>×</button>
                    </div>
                    <div className="modal-body">
                        <div className="user-details">
                            <div className="user-avatar-section">
                                <div className="user-avatar-large">
                                    <img src="/api/placeholder/80/80" alt={formData.name} />
                                </div>
                                <button className="change-avatar-btn">Change Photo</button>
                            </div>
                            <div className="user-info-form">
                                <div className="form-group">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        value={formData.name || ''}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={formData.email || ''}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Status</label>
                                    <select
                                        value={formData.status || 'pending'}
                                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                                    >
                                        <option value="active">Active</option>
                                        <option value="pending">Pending</option>
                                        <option value="suspended">Suspended</option>
                                    </select>
                                </div>
                                {activeTab === 'students' && (
                                    <>
                                        <div className="form-group">
                                            <label>University</label>
                                            <input
                                                type="text"
                                                value={formData.university || ''}
                                                onChange={(e) => setFormData({...formData, university: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Skills</label>
                                            <input
                                                type="text"
                                                value={formData.skills?.join(', ') || ''}
                                                onChange={(e) => setFormData({...formData, skills: e.target.value.split(', ')})}
                                                placeholder="React, JavaScript, Node.js"
                                            />
                                        </div>
                                    </>
                                )}
                                {activeTab === 'recruiters' && (
                                    <>
                                        <div className="form-group">
                                            <label>Industry</label>
                                            <input
                                                type="text"
                                                value={formData.industry || ''}
                                                onChange={(e) => setFormData({...formData, industry: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Company Size</label>
                                            <select
                                                value={formData.companySize || ''}
                                                onChange={(e) => setFormData({...formData, companySize: e.target.value})}
                                            >
                                                <option value="">Select size</option>
                                                <option value="1-10">1-10 employees</option>
                                                <option value="10-50">10-50 employees</option>
                                                <option value="50-200">50-200 employees</option>
                                                <option value="200-500">200-500 employees</option>
                                                <option value="500-1000">500-1000 employees</option>
                                                <option value="1000+">1000+ employees</option>
                                            </select>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button className="btn-primary" onClick={() => onSave(formData)}>
                            {user ? 'Update User' : 'Create User'}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="user-management">
            <div className="section-header">
                <div className="header-content">
                    <h1>User Management</h1>
                    <p>Manage students and recruiters on your platform</p>
                </div>
                <button 
                    className="btn-primary"
                    onClick={() => setShowUserModal(true)}
                >
                    Add New User
                </button>
            </div>

            {/* Tab Navigation */}
            <div className="tab-navigation">
                <button
                    className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
                    onClick={() => setActiveTab('students')}
                >
                    <span className="tab-icon">🎓</span>
                    Students ({students.length})
                </button>
                <button
                    className={`tab-btn ${activeTab === 'recruiters' ? 'active' : ''}`}
                    onClick={() => setActiveTab('recruiters')}
                >
                    <span className="tab-icon">🏢</span>
                    Recruiters ({recruiters.length})
                </button>
            </div>

            {/* Filters and Search */}
            <div className="filters-section">
                <div className="search-filter">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>
                <div className="status-filter">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                    </select>
                </div>
                {selectedUsers.length > 0 && (
                    <div className="bulk-actions">
                        <span className="selected-count">{selectedUsers.length} selected</span>
                        <button 
                            className="bulk-btn approve"
                            onClick={() => handleBulkAction('active')}
                        >
                            Approve
                        </button>
                        <button 
                            className="bulk-btn suspend"
                            onClick={() => handleBulkAction('suspended')}
                        >
                            Suspend
                        </button>
                    </div>
                )}
            </div>

            {/* Users Table */}
            <div className="users-table-container">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>
                                <input
                                    type="checkbox"
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setSelectedUsers(filteredData().map(user => user.id));
                                        } else {
                                            setSelectedUsers([]);
                                        }
                                    }}
                                />
                            </th>
                            <th>User</th>
                            <th>Status</th>
                            <th>Join Date</th>
                            {activeTab === 'students' ? (
                                <>
                                    <th>Applications</th>
                                    <th>Tasks</th>
                                    <th>University</th>
                                </>
                            ) : (
                                <>
                                    <th>Posted Jobs</th>
                                    <th>Hired</th>
                                    <th>Industry</th>
                                </>
                            )}
                            <th>Rating</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="9" className="loading-cell">
                                    <div className="loading-spinner">Loading...</div>
                                </td>
                            </tr>
                        ) : (
                            filteredData().map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selectedUsers.includes(user.id)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedUsers([...selectedUsers, user.id]);
                                                } else {
                                                    setSelectedUsers(selectedUsers.filter(id => id !== user.id));
                                                }
                                            }}
                                        />
                                    </td>
                                    <td>
                                        <div className="user-info">
                                            <div className="user-avatar">
                                                <img src="/api/placeholder/40/40" alt={user.name} />
                                            </div>
                                            <div className="user-details">
                                                <div className="user-name">{user.name}</div>
                                                <div className="user-email">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{getStatusBadge(user.status)}</td>
                                    <td>{new Date(user.joinDate).toLocaleDateString()}</td>
                                    {activeTab === 'students' ? (
                                        <>
                                            <td>{user.applications}</td>
                                            <td>{user.completedTasks}</td>
                                            <td>{user.university}</td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{user.postedJobs}</td>
                                            <td>{user.hiredStudents}</td>
                                            <td>{user.industry}</td>
                                        </>
                                    )}
                                    <td>
                                        <div className="rating">
                                            ⭐ {user.rating || 'N/A'}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn view"
                                                onClick={() => {
                                                    setSelectedUser(user);
                                                    setShowUserModal(true);
                                                }}
                                                title="View Details"
                                            >
                                                👁️
                                            </button>
                                            <button
                                                className="action-btn edit"
                                                onClick={() => {
                                                    setSelectedUser(user);
                                                    setShowUserModal(true);
                                                }}
                                                title="Edit User"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                className="action-btn suspend"
                                                onClick={() => handleStatusChange(user.id, 'suspended', activeTab === 'students' ? 'student' : 'recruiter')}
                                                title="Suspend User"
                                            >
                                                🚫
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* User Modal */}
            {showUserModal && (
                <UserModal
                    user={selectedUser}
                    onClose={() => {
                        setShowUserModal(false);
                        setSelectedUser(null);
                    }}
                    onSave={(userData) => {
                        // Handle save logic here
                        console.log('Saving user:', userData);
                        setShowUserModal(false);
                        setSelectedUser(null);
                    }}
                />
            )}
        </div>
    );
};

export default UserManagement;