import React, { useState, useEffect } from 'react';
import './TaskManagement.css';

const TaskManagement = () => {
    const [tasks, setTasks] = useState([]);
    const [students, setStudents] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedTasks, setSelectedTasks] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assignedTo: '',
        deadline: '',
        priority: 'medium',
        category: 'development',
        requirements: '',
        deliverables: ''
    });

    useEffect(() => {
        fetchTasks();
        fetchStudents();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            // Uncomment when API is ready:
            // const res = await api.get('/tasks');
            // setTasks(res.data.data);
            
            // Mock data for now
            setTasks([
                {
                    _id: '1',
                    title: 'Frontend Development Task',
                    description: 'Create a responsive landing page using React',
                    assignedTo: { _id: '1', name: 'John Doe', email: 'john@example.com' },
                    deadline: '2024-04-15',
                    priority: 'high',
                    status: 'in-progress',
                    category: 'development',
                    progress: 65,
                    createdAt: '2024-03-01',
                    requirements: 'React, CSS, Responsive design',
                    deliverables: 'Working website, Source code, Documentation'
                },
                {
                    _id: '2',
                    title: 'Database Design',
                    description: 'Design and implement database schema',
                    assignedTo: { _id: '2', name: 'Jane Smith', email: 'jane@example.com' },
                    deadline: '2024-04-20',
                    priority: 'medium',
                    status: 'pending',
                    category: 'database',
                    progress: 0,
                    createdAt: '2024-03-05',
                    requirements: 'MongoDB, Database design principles',
                    deliverables: 'Schema design, Implementation, Documentation'
                },
                {
                    _id: '3',
                    title: 'API Integration',
                    description: 'Integrate third-party APIs for payment processing',
                    assignedTo: { _id: '3', name: 'Mike Johnson', email: 'mike@example.com' },
                    deadline: '2024-04-10',
                    priority: 'high',
                    status: 'completed',
                    category: 'backend',
                    progress: 100,
                    createdAt: '2024-02-28',
                    requirements: 'Node.js, API integration experience',
                    deliverables: 'Working API endpoints, Tests, Documentation'
                }
            ]);
        } catch (err) {
            console.error('Error fetching tasks:', err);
            setError('Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    const fetchStudents = async () => {
        try {
            // Uncomment when API is ready:
            // const res = await api.get('/students');
            // setStudents(res.data.data);
            
            // Mock data for now
            setStudents([
                { _id: '1', name: 'John Doe', email: 'john@example.com', skills: ['React', 'JavaScript'] },
                { _id: '2', name: 'Jane Smith', email: 'jane@example.com', skills: ['MongoDB', 'Database'] },
                { _id: '3', name: 'Mike Johnson', email: 'mike@example.com', skills: ['Node.js', 'API'] }
            ]);
        } catch (err) {
            console.error('Error fetching students:', err);
            setError('Failed to load students');
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            // Uncomment when API is ready:
            // const res = await api.post('/tasks', formData);
            // setTasks([...tasks, res.data.data]);
            
            // Mock implementation for now
            const newTask = {
                ...formData,
                _id: Date.now().toString(),
                assignedTo: students.find(s => s._id === formData.assignedTo),
                status: 'pending',
                progress: 0,
                createdAt: new Date().toISOString()
            };
            setTasks([...tasks, newTask]);
            setFormData({
                title: '',
                description: '',
                assignedTo: '',
                deadline: '',
                priority: 'medium',
                category: 'development',
                requirements: '',
                deliverables: ''
            });
            setShowCreateForm(false);
        } catch (err) {
            console.error('Error creating task:', err);
            setError('Failed to create task');
        }
    };

    const handleUpdateProgress = async (taskId, newProgress) => {
        try {
            setTasks(tasks.map(task => 
                task._id === taskId 
                    ? { 
                        ...task, 
                        progress: newProgress,
                        status: newProgress === 100 ? 'completed' : newProgress > 0 ? 'in-progress' : 'pending'
                    }
                    : task
            ));
        } catch (err) {
            console.error('Error updating progress:', err);
        }
    };

    const handleStatusChange = async (taskId, newStatus) => {
        try {
            setTasks(tasks.map(task => 
                task._id === taskId ? { ...task, status: newStatus } : task
            ));
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    // Export functionality
    const exportToCSV = () => {
        const headers = ['Title', 'Assignee', 'Status', 'Priority', 'Progress', 'Deadline', 'Category', 'Created'];
        const csvData = filteredTasks.map(task => [
            task.title,
            task.assignedTo?.name || 'Unassigned',
            task.status,
            task.priority,
            `${task.progress}%`,
            new Date(task.deadline).toLocaleDateString(),
            task.category,
            new Date(task.createdAt).toLocaleDateString()
        ]);

        const csvContent = [headers, ...csvData]
            .map(row => row.map(field => `"${field}"`).join(','))
            .join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `tasks_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Bulk actions
    const handleSelectTask = (taskId) => {
        setSelectedTasks(prev => 
            prev.includes(taskId) 
                ? prev.filter(id => id !== taskId)
                : [...prev, taskId]
        );
    };

    const handleSelectAll = () => {
        if (selectedTasks.length === filteredTasks.length) {
            setSelectedTasks([]);
        } else {
            setSelectedTasks(filteredTasks.map(task => task._id));
        }
    };

    const handleBulkStatusUpdate = async (newStatus) => {
        try {
            setTasks(tasks.map(task => 
                selectedTasks.includes(task._id) ? { ...task, status: newStatus } : task
            ));
            setSelectedTasks([]);
        } catch (err) {
            console.error('Error updating bulk status:', err);
            setError('Failed to update task status');
        }
    };

    const handleBulkDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${selectedTasks.length} tasks?`)) {
            try {
                setTasks(tasks.filter(task => !selectedTasks.includes(task._id)));
                setSelectedTasks([]);
            } catch (err) {
                console.error('Error deleting tasks:', err);
                setError('Failed to delete tasks');
            }
        }
    };

    const filteredTasks = tasks
        .filter(task => {
            // Status filter
            const statusMatch = filterStatus === 'all' || task.status === filterStatus;
            
            // Search filter
            const searchMatch = searchTerm === '' || 
                task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.assignedTo?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.category.toLowerCase().includes(searchTerm.toLowerCase());
            
            return statusMatch && searchMatch;
        })
        .sort((a, b) => {
            let aValue, bValue;
            
            switch (sortBy) {
                case 'title':
                    aValue = a.title.toLowerCase();
                    bValue = b.title.toLowerCase();
                    break;
                case 'deadline':
                    aValue = new Date(a.deadline);
                    bValue = new Date(b.deadline);
                    break;
                case 'priority':
                    const priorityOrder = { low: 1, medium: 2, high: 3 };
                    aValue = priorityOrder[a.priority];
                    bValue = priorityOrder[b.priority];
                    break;
                case 'progress':
                    aValue = a.progress;
                    bValue = b.progress;
                    break;
                case 'assignedTo':
                    aValue = a.assignedTo?.name.toLowerCase() || '';
                    bValue = b.assignedTo?.name.toLowerCase() || '';
                    break;
                default: // createdAt
                    aValue = new Date(a.createdAt);
                    bValue = new Date(b.createdAt);
            }
            
            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

    const getStatusColor = (status) => {
        const colors = {
            pending: 'orange',
            'in-progress': 'blue',
            completed: 'green',
            overdue: 'red'
        };
        return colors[status] || 'gray';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            low: 'green',
            medium: 'orange',
            high: 'red'
        };
        return colors[priority] || 'gray';
    };

    const TaskCard = ({ task }) => (
        <div className={`task-card ${selectedTasks.includes(task._id) ? 'selected' : ''}`}>
            <div className="task-header">
                <div className="task-selection">
                    <input
                        type="checkbox"
                        checked={selectedTasks.includes(task._id)}
                        onChange={() => handleSelectTask(task._id)}
                        className="task-checkbox"
                    />
                </div>
                <div className="task-title-section">
                    <h3 className="task-title">{task.title}</h3>
                    <div className="task-badges">
                        <span className={`priority-badge ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                        </span>
                        <span className={`status-badge ${getStatusColor(task.status)}`}>
                            {task.status}
                        </span>
                    </div>
                </div>
                <div className="task-actions">
                    <button 
                        onClick={() => setSelectedTask(task)}
                        className="btn-view"
                        title="View Details"
                    >
                        👁️
                    </button>
                </div>
            </div>

            <p className="task-description">{task.description}</p>

            <div className="task-details">
                <div className="task-assignee">
                    <div className="assignee-avatar">
                        {task.assignedTo?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="assignee-info">
                        <span className="assignee-name">{task.assignedTo?.name}</span>
                        <span className="assignee-email">{task.assignedTo?.email}</span>
                    </div>
                </div>

                <div className="task-deadline">
                    <span className="deadline-label">Deadline:</span>
                    <span className="deadline-date">
                        {new Date(task.deadline).toLocaleDateString()}
                    </span>
                </div>
            </div>

            <div className="task-progress">
                <div className="progress-header">
                    <span>Progress</span>
                    <span>{task.progress}%</span>
                </div>
                <div className="progress-bar">
                    <div 
                        className="progress-fill"
                        style={{ width: `${task.progress}%` }}
                    ></div>
                </div>
                <div className="progress-controls">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={task.progress}
                        onChange={(e) => handleUpdateProgress(task._id, parseInt(e.target.value))}
                        className="progress-slider"
                    />
                </div>
            </div>

            <div className="task-footer">
                <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task._id, e.target.value)}
                    className="status-select"
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="overdue">Overdue</option>
                </select>
                <span className="task-category">{task.category}</span>
            </div>
        </div>
    );

    return (
        <div className="task-management-container">
            {error && (
                <div className="error-banner">
                    <span className="error-icon">⚠️</span>
                    <span>{error}</span>
                    <button onClick={() => setError(null)} className="error-close">✕</button>
                </div>
            )}

            <div className="task-management-header">
                <div className="header-content">
                    <h2>Task Management</h2>
                    <p>Assign and monitor tasks for students</p>
                </div>
                <div className="header-actions">
                    <button 
                        onClick={exportToCSV}
                        className="btn-export"
                        disabled={loading || filteredTasks.length === 0}
                        title="Export to CSV"
                    >
                        <span>📊</span>
                        Export CSV
                    </button>
                    <button 
                        onClick={() => setShowCreateForm(true)}
                        className="btn-create-task"
                        disabled={loading}
                    >
                        <span>➕</span>
                        Create New Task
                    </button>
                </div>
            </div>

            {/* Bulk Actions Toolbar */}
            {selectedTasks.length > 0 && (
                <div className="bulk-actions-toolbar">
                    <div className="bulk-info">
                        <span>{selectedTasks.length} task{selectedTasks.length > 1 ? 's' : ''} selected</span>
                    </div>
                    <div className="bulk-actions">
                        <select
                            onChange={(e) => {
                                if (e.target.value) {
                                    handleBulkStatusUpdate(e.target.value);
                                    e.target.value = '';
                                }
                            }}
                            className="bulk-status-select"
                        >
                            <option value="">Update Status</option>
                            <option value="pending">Set to Pending</option>
                            <option value="in-progress">Set to In Progress</option>
                            <option value="completed">Set to Completed</option>
                            <option value="overdue">Set to Overdue</option>
                        </select>
                        <button
                            onClick={handleBulkDelete}
                            className="btn-bulk-delete"
                        >
                            🗑️ Delete Selected
                        </button>
                        <button
                            onClick={() => setSelectedTasks([])}
                            className="btn-clear-selection"
                        >
                            Clear Selection
                        </button>
                    </div>
                </div>
            )}

            <div className="task-controls">
                <div className="search-and-filter-section">
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search tasks, students, or categories..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                            disabled={loading}
                        />
                        <span className="search-icon">🔍</span>
                    </div>
                    
                    <div className="filter-controls">
                        <select 
                            value={filterStatus} 
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="status-filter"
                            disabled={loading}
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="overdue">Overdue</option>
                        </select>
                        
                        <select 
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                            disabled={loading}
                        >
                            <option value="createdAt">Sort by Date</option>
                            <option value="title">Sort by Title</option>
                            <option value="deadline">Sort by Deadline</option>
                            <option value="priority">Sort by Priority</option>
                            <option value="progress">Sort by Progress</option>
                            <option value="assignedTo">Sort by Assignee</option>
                        </select>
                        
                        <button
                            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                            className="sort-order-btn"
                            disabled={loading}
                            title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                        >
                            {sortOrder === 'asc' ? '↑' : '↓'}
                        </button>
                    </div>
                </div>

                <div className="task-stats">
                    <div className="stat-item">
                        <span className="stat-value">{loading ? '...' : filteredTasks.length}</span>
                        <span className="stat-label">Showing</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">{loading ? '...' : tasks.length}</span>
                        <span className="stat-label">Total Tasks</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">{loading ? '...' : tasks.filter(t => t.status === 'in-progress').length}</span>
                        <span className="stat-label">In Progress</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">{loading ? '...' : tasks.filter(t => t.status === 'completed').length}</span>
                        <span className="stat-label">Completed</span>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="loading-state">
                    <div className="loading-spinner"></div>
                    <p>Loading tasks...</p>
                </div>
            ) : (
                <>
                    {/* Select All Section */}
                    {filteredTasks.length > 0 && (
                        <div className="select-all-section">
                            <input
                                type="checkbox"
                                checked={selectedTasks.length === filteredTasks.length && filteredTasks.length > 0}
                                onChange={handleSelectAll}
                                className="select-all-checkbox"
                                id="select-all"
                            />
                            <label htmlFor="select-all" className="select-all-label">
                                Select All ({filteredTasks.length} tasks)
                            </label>
                        </div>
                    )}

                    <div className="tasks-grid">
                        {filteredTasks.map(task => (
                            <TaskCard key={task._id} task={task} />
                        ))}
                    </div>

                    {filteredTasks.length === 0 && !loading && (
                        <div className="empty-state">
                            <div className="empty-icon">📋</div>
                            <h3>No tasks found</h3>
                            <p>{filterStatus === 'all' ? 'Create your first task to get started' : `No ${filterStatus} tasks found`}</p>
                        </div>
                    )}
                </>
            )}

            {/* Create Task Modal */}
            {showCreateForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Create New Task</h3>
                            <button 
                                onClick={() => setShowCreateForm(false)}
                                className="close-btn"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleCreateTask} className="task-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Task Title *</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                        required
                                        placeholder="Enter task title"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Assign To *</label>
                                    <select
                                        value={formData.assignedTo}
                                        onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                                        required
                                    >
                                        <option value="">Select Student</option>
                                        {students.map(student => (
                                            <option key={student._id} value={student._id}>
                                                {student.name} - {student.email}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Description *</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    required
                                    rows="3"
                                    placeholder="Describe the task requirements"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Deadline *</label>
                                    <input
                                        type="date"
                                        value={formData.deadline}
                                        onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Priority</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({...formData, priority: e.target.value})}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                >
                                    <option value="development">Development</option>
                                    <option value="design">Design</option>
                                    <option value="testing">Testing</option>
                                    <option value="research">Research</option>
                                    <option value="documentation">Documentation</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Requirements</label>
                                <textarea
                                    value={formData.requirements}
                                    onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                                    rows="2"
                                    placeholder="List required skills and tools"
                                />
                            </div>

                            <div className="form-group">
                                <label>Deliverables</label>
                                <textarea
                                    value={formData.deliverables}
                                    onChange={(e) => setFormData({...formData, deliverables: e.target.value})}
                                    rows="2"
                                    placeholder="What should be delivered"
                                />
                            </div>

                            <div className="form-actions">
                                <button 
                                    type="button" 
                                    onClick={() => setShowCreateForm(false)}
                                    className="btn-cancel"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-submit">
                                    Create Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Task Details Modal */}
            {selectedTask && (
                <div className="modal-overlay">
                    <div className="modal-content task-details-modal">
                        <div className="modal-header">
                            <h3>{selectedTask.title}</h3>
                            <button 
                                onClick={() => setSelectedTask(null)}
                                className="close-btn"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="task-details-content">
                            <div className="detail-section">
                                <h4>Description</h4>
                                <p>{selectedTask.description}</p>
                            </div>

                            <div className="detail-section">
                                <h4>Assignment Details</h4>
                                <div className="detail-grid">
                                    <div className="detail-item">
                                        <span className="detail-label">Assigned To:</span>
                                        <span>{selectedTask.assignedTo?.name}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Deadline:</span>
                                        <span>{new Date(selectedTask.deadline).toLocaleDateString()}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Priority:</span>
                                        <span className={`priority-badge ${getPriorityColor(selectedTask.priority)}`}>
                                            {selectedTask.priority}
                                        </span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Status:</span>
                                        <span className={`status-badge ${getStatusColor(selectedTask.status)}`}>
                                            {selectedTask.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {selectedTask.requirements && (
                                <div className="detail-section">
                                    <h4>Requirements</h4>
                                    <p>{selectedTask.requirements}</p>
                                </div>
                            )}

                            {selectedTask.deliverables && (
                                <div className="detail-section">
                                    <h4>Deliverables</h4>
                                    <p>{selectedTask.deliverables}</p>
                                </div>
                            )}

                            <div className="detail-section">
                                <h4>Progress: {selectedTask.progress}%</h4>
                                <div className="progress-bar large">
                                    <div 
                                        className="progress-fill"
                                        style={{ width: `${selectedTask.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskManagement;