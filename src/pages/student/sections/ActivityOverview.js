import React, { useState } from 'react';
import './ActivityOverview.css';

const ActivityOverview = ({ applications = [], profile = {}, savedOpportunities = [] }) => {
    const [timeRange, setTimeRange] = useState('30');
    const [selectedMetric, setSelectedMetric] = useState('applications');

    // Calculate statistics
    const stats = {
        totalApplications: applications.length,
        acceptedApplications: applications.filter(app => app.status === 'accepted').length,
        pendingApplications: applications.filter(app => app.status === 'pending').length,
        shortlistedApplications: applications.filter(app => app.status === 'shortlisted').length,
        savedOpportunities: savedOpportunities.length,
        profileCompleteness: profile?.profileCompleteness || 0,
        responseRate: applications.length > 0 ? Math.round((applications.filter(app => app.status !== 'pending').length / applications.length) * 100) : 0
    };

    // Generate timeline data
    const generateTimelineData = () => {
        const days = parseInt(timeRange);
        const timeline = [];
        
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            
            // Mock data generation based on applications
            const dayApplications = Math.floor(Math.random() * 3);
            const dayViews = Math.floor(Math.random() * 8) + 2;
            const daySaves = Math.floor(Math.random() * 2);
            
            timeline.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                fullDate: date.toISOString().split('T')[0],
                applications: dayApplications,
                views: dayViews,
                saves: daySaves,
                profileViews: Math.floor(Math.random() * 5) + 1
            });
        }
        
        return timeline;
    };

    const timelineData = generateTimelineData();

    // Calculate trends
    const calculateTrend = (data, metric) => {
        if (data.length < 2) return 0;
        const recent = data.slice(-7).reduce((sum, day) => sum + day[metric], 0);
        const previous = data.slice(-14, -7).reduce((sum, day) => sum + day[metric], 0);
        
        if (previous === 0) return recent > 0 ? 100 : 0;
        return Math.round(((recent - previous) / previous) * 100);
    };

    const applicationsTrend = calculateTrend(timelineData, 'applications');
    const viewsTrend = calculateTrend(timelineData, 'views');

    const StatCard = ({ title, value, icon, color, trend, subtitle }) => (
        <div className={`activity-stat-card ${color}`}>
            <div className="stat-header">
                <div className="stat-icon">{icon}</div>
                {trend !== undefined && (
                    <div className={`stat-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
                        {trend >= 0 ? '↗' : '↘'} {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <div className="stat-content">
                <h3 className="stat-value">{value}</h3>
                <p className="stat-title">{title}</p>
                {subtitle && <p className="stat-subtitle">{subtitle}</p>}
            </div>
        </div>
    );

    const getStatusColor = (status) => {
        const colors = {
            pending: '#f59e0b',
            shortlisted: '#3b82f6',
            accepted: '#10b981',
            rejected: '#ef4444'
        };
        return colors[status] || '#6b7280';
    };

    return (
        <div className="activity-overview">
            <div className="activity-header">
                <div className="header-content">
                    <h2>Activity Overview</h2>
                    <p>Track your job search progress and performance</p>
                </div>
                <div className="time-range-selector">
                    <select 
                        value={timeRange} 
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="time-select"
                    >
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 3 months</option>
                    </select>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="activity-stats-grid">
                <StatCard
                    title="Total Applications"
                    value={stats.totalApplications}
                    icon="📄"
                    color="blue"
                    trend={applicationsTrend}
                    subtitle="Applications submitted"
                />
                <StatCard
                    title="Accepted"
                    value={stats.acceptedApplications}
                    icon="✅"
                    color="green"
                    subtitle="Successful applications"
                />
                <StatCard
                    title="Pending Review"
                    value={stats.pendingApplications}
                    icon="⏳"
                    color="orange"
                    subtitle="Awaiting response"
                />
                <StatCard
                    title="Saved Opportunities"
                    value={stats.savedOpportunities}
                    icon="❤️"
                    color="purple"
                    trend={viewsTrend}
                    subtitle="Bookmarked for later"
                />
            </div>

            <div className="activity-content-grid">
                {/* Application Timeline */}
                <div className="activity-card timeline-card">
                    <div className="card-header">
                        <h3>Activity Timeline</h3>
                        <div className="metric-selector">
                            <select
                                value={selectedMetric}
                                onChange={(e) => setSelectedMetric(e.target.value)}
                                className="metric-select"
                            >
                                <option value="applications">Applications</option>
                                <option value="views">Opportunity Views</option>
                                <option value="saves">Saves</option>
                                <option value="profileViews">Profile Views</option>
                            </select>
                        </div>
                    </div>
                    <div className="timeline-chart">
                        <div className="chart-container">
                            <div className="chart-bars">
                                {timelineData.slice(-14).map((day, index) => {
                                    const maxValue = Math.max(...timelineData.map(d => d[selectedMetric]));
                                    const height = maxValue > 0 ? (day[selectedMetric] / maxValue) * 100 : 0;
                                    
                                    return (
                                        <div key={index} className="chart-bar-container">
                                            <div 
                                                className="chart-bar"
                                                style={{ height: `${height}%` }}
                                                title={`${day.date}: ${day[selectedMetric]} ${selectedMetric}`}
                                            ></div>
                                            <span className="chart-label">{day.date}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Application Status Breakdown */}
                <div className="activity-card">
                    <div className="card-header">
                        <h3>Application Status</h3>
                        <p>Current status distribution</p>
                    </div>
                    <div className="status-breakdown">
                        {[
                            { status: 'pending', label: 'Pending', count: stats.pendingApplications },
                            { status: 'shortlisted', label: 'Shortlisted', count: stats.shortlistedApplications },
                            { status: 'accepted', label: 'Accepted', count: stats.acceptedApplications },
                            { status: 'rejected', label: 'Rejected', count: stats.totalApplications - stats.pendingApplications - stats.shortlistedApplications - stats.acceptedApplications }
                        ].map(item => {
                            const percentage = stats.totalApplications > 0 ? (item.count / stats.totalApplications) * 100 : 0;
                            
                            return (
                                <div key={item.status} className="status-item">
                                    <div className="status-info">
                                        <div 
                                            className="status-indicator"
                                            style={{ backgroundColor: getStatusColor(item.status) }}
                                        ></div>
                                        <span className="status-label">{item.label}</span>
                                        <span className="status-count">{item.count}</span>
                                    </div>
                                    <div className="status-bar">
                                        <div 
                                            className="status-progress"
                                            style={{ 
                                                width: `${percentage}%`,
                                                backgroundColor: getStatusColor(item.status)
                                            }}
                                        ></div>
                                    </div>
                                    <span className="status-percentage">{percentage.toFixed(1)}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="activity-card">
                    <div className="card-header">
                        <h3>Performance Metrics</h3>
                        <p>Your job search effectiveness</p>
                    </div>
                    <div className="performance-metrics">
                        <div className="metric-item">
                            <div className="metric-circle">
                                <svg className="circle-chart" viewBox="0 0 36 36">
                                    <path
                                        className="circle-bg"
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="circle-progress"
                                        strokeDasharray={`${stats.responseRate}, 100`}
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="metric-value">{stats.responseRate}%</div>
                            </div>
                            <div className="metric-label">Response Rate</div>
                        </div>
                        
                        <div className="metric-item">
                            <div className="metric-circle">
                                <svg className="circle-chart" viewBox="0 0 36 36">
                                    <path
                                        className="circle-bg"
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="circle-progress success"
                                        strokeDasharray={`${stats.profileCompleteness}, 100`}
                                        d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="metric-value">{stats.profileCompleteness}%</div>
                            </div>
                            <div className="metric-label">Profile Complete</div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="activity-card">
                    <div className="card-header">
                        <h3>Recent Activity</h3>
                        <p>Your latest actions</p>
                    </div>
                    <div className="activity-feed">
                        {applications.slice(0, 5).map((app, index) => (
                            <div key={index} className="activity-item">
                                <div className="activity-icon">
                                    {app.status === 'accepted' ? '✅' : 
                                     app.status === 'shortlisted' ? '⭐' : 
                                     app.status === 'rejected' ? '❌' : '📄'}
                                </div>
                                <div className="activity-content">
                                    <p className="activity-text">
                                        Applied to <strong>{app.opportunity.title}</strong> at {app.opportunity.company}
                                    </p>
                                    <span className="activity-time">
                                        {new Date(app.appliedDate).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className={`activity-status ${app.status}`}>
                                    {app.status}
                                </div>
                            </div>
                        ))}
                        
                        {applications.length === 0 && (
                            <div className="empty-activity">
                                <p>No recent activity. Start applying to opportunities!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="activity-card">
                    <div className="card-header">
                        <h3>Quick Actions</h3>
                        <p>Common tasks</p>
                    </div>
                    <div className="quick-actions-grid">
                        <button className="quick-action-btn">
                            <div className="action-icon">🔍</div>
                            <span>Find Opportunities</span>
                        </button>
                        <button className="quick-action-btn">
                            <div className="action-icon">📄</div>
                            <span>Update Resume</span>
                        </button>
                        <button className="quick-action-btn">
                            <div className="action-icon">⚡</div>
                            <span>Add Skills</span>
                        </button>
                        <button className="quick-action-btn">
                            <div className="action-icon">💬</div>
                            <span>Check Messages</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityOverview;