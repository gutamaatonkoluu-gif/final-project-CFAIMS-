import React, { useState, useEffect, useCallback } from 'react';
import './Analytics.css';

const Analytics = ({ opportunities, applications }) => {
    const [timeRange, setTimeRange] = useState('30');
    const [analyticsData, setAnalyticsData] = useState({
        totalOpportunities: 0,
        totalApplications: 0,
        activeOpportunities: 0,
        hiredCandidates: 0,
        averageApplicationsPerJob: 0,
        topSkills: [],
        applicationTrends: [],
        performanceMetrics: {}
    });

    const calculateAnalytics = useCallback(() => {
        const now = new Date();
        const daysAgo = new Date(now.getTime() - (parseInt(timeRange) * 24 * 60 * 60 * 1000));

        // Filter data based on time range
        const filteredOpportunities = opportunities.filter(opp => 
            new Date(opp.createdAt) >= daysAgo
        );
        const filteredApplications = applications.filter(app => 
            new Date(app.createdAt) >= daysAgo
        );

        // Calculate metrics
        const totalOpportunities = filteredOpportunities.length;
        const totalApplications = filteredApplications.length;
        const activeOpportunities = filteredOpportunities.filter(opp => opp.status === 'active').length;
        const hiredCandidates = filteredApplications.filter(app => app.status === 'hired').length;
        const averageApplicationsPerJob = totalOpportunities > 0 ? (totalApplications / totalOpportunities).toFixed(1) : 0;

        // Calculate top skills
        const skillsMap = {};
        filteredOpportunities.forEach(opp => {
            if (opp.requiredSkills) {
                opp.requiredSkills.forEach(skill => {
                    skillsMap[skill] = (skillsMap[skill] || 0) + 1;
                });
            }
        });
        const topSkills = Object.entries(skillsMap)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([skill, count]) => ({ skill, count }));

        // Generate application trends (mock data for visualization)
        const applicationTrends = generateTrendData(parseInt(timeRange));

        setAnalyticsData({
            totalOpportunities,
            totalApplications,
            activeOpportunities,
            hiredCandidates,
            averageApplicationsPerJob,
            topSkills,
            applicationTrends,
            performanceMetrics: {
                responseRate: '78%',
                averageTimeToHire: '12 days',
                candidateQuality: '4.2/5',
                completionRate: '85%'
            }
        });
    }, [opportunities, applications, timeRange]);

    useEffect(() => {
        calculateAnalytics();
    }, [calculateAnalytics]);

    const generateTrendData = (days) => {
        const data = [];
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            data.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                applications: Math.floor(Math.random() * 20) + 5,
                opportunities: Math.floor(Math.random() * 5) + 1
            });
        }
        return data;
    };

    const StatCard = ({ title, value, icon, color, trend }) => (
        <div className={`analytics-stat-card ${color}`}>
            <div className="stat-header">
                <div className="stat-icon">{icon}</div>
                {trend && <div className="stat-trend">{trend}</div>}
            </div>
            <div className="stat-content">
                <h3 className="stat-value">{value}</h3>
                <p className="stat-title">{title}</p>
            </div>
        </div>
    );

    return (
        <div className="analytics-container">
            <div className="analytics-header">
                <div className="header-content">
                    <h2>Analytics & Reports</h2>
                    <p>Comprehensive insights into your recruitment performance</p>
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
                        <option value="365">Last year</option>
                    </select>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="analytics-stats-grid">
                <StatCard
                    title="Total Opportunities"
                    value={analyticsData.totalOpportunities}
                    icon="💼"
                    color="blue"
                    trend="+12%"
                />
                <StatCard
                    title="Total Applications"
                    value={analyticsData.totalApplications}
                    icon="📋"
                    color="green"
                    trend="+8%"
                />
                <StatCard
                    title="Active Opportunities"
                    value={analyticsData.activeOpportunities}
                    icon="🚀"
                    color="purple"
                    trend="+5%"
                />
                <StatCard
                    title="Hired Candidates"
                    value={analyticsData.hiredCandidates}
                    icon="✅"
                    color="orange"
                    trend="+15%"
                />
            </div>

            <div className="analytics-content-grid">
                {/* Application Trends Chart */}
                <div className="analytics-card chart-card">
                    <div className="card-header">
                        <h3>Application Trends</h3>
                        <p>Daily applications and opportunities over time</p>
                    </div>
                    <div className="chart-container">
                        <div className="chart-placeholder">
                            <div className="chart-bars">
                                {analyticsData.applicationTrends.slice(-7).map((data, index) => (
                                    <div key={index} className="chart-bar-group">
                                        <div 
                                            className="chart-bar applications"
                                            style={{ height: `${(data.applications / 25) * 100}%` }}
                                            title={`${data.applications} applications`}
                                        ></div>
                                        <div 
                                            className="chart-bar opportunities"
                                            style={{ height: `${(data.opportunities / 5) * 100}%` }}
                                            title={`${data.opportunities} opportunities`}
                                        ></div>
                                        <span className="chart-label">{data.date}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="chart-legend">
                                <div className="legend-item">
                                    <div className="legend-color applications"></div>
                                    <span>Applications</span>
                                </div>
                                <div className="legend-item">
                                    <div className="legend-color opportunities"></div>
                                    <span>Opportunities</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top Skills */}
                <div className="analytics-card">
                    <div className="card-header">
                        <h3>Most Requested Skills</h3>
                        <p>Skills in highest demand</p>
                    </div>
                    <div className="skills-list">
                        {analyticsData.topSkills.map((skill, index) => (
                            <div key={index} className="skill-item">
                                <div className="skill-info">
                                    <span className="skill-name">{skill.skill}</span>
                                    <span className="skill-count">{skill.count} jobs</span>
                                </div>
                                <div className="skill-bar">
                                    <div 
                                        className="skill-progress"
                                        style={{ 
                                            width: `${(skill.count / Math.max(...analyticsData.topSkills.map(s => s.count))) * 100}%` 
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="analytics-card">
                    <div className="card-header">
                        <h3>Performance Metrics</h3>
                        <p>Key recruitment KPIs</p>
                    </div>
                    <div className="metrics-grid">
                        <div className="metric-item">
                            <div className="metric-value">{analyticsData.performanceMetrics.responseRate}</div>
                            <div className="metric-label">Response Rate</div>
                        </div>
                        <div className="metric-item">
                            <div className="metric-value">{analyticsData.performanceMetrics.averageTimeToHire}</div>
                            <div className="metric-label">Avg. Time to Hire</div>
                        </div>
                        <div className="metric-item">
                            <div className="metric-value">{analyticsData.performanceMetrics.candidateQuality}</div>
                            <div className="metric-label">Candidate Quality</div>
                        </div>
                        <div className="metric-item">
                            <div className="metric-value">{analyticsData.performanceMetrics.completionRate}</div>
                            <div className="metric-label">Completion Rate</div>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="analytics-card">
                    <div className="card-header">
                        <h3>Quick Insights</h3>
                        <p>At a glance statistics</p>
                    </div>
                    <div className="quick-stats">
                        <div className="quick-stat">
                            <div className="quick-stat-icon">📊</div>
                            <div className="quick-stat-content">
                                <div className="quick-stat-value">{analyticsData.averageApplicationsPerJob}</div>
                                <div className="quick-stat-label">Avg. Applications per Job</div>
                            </div>
                        </div>
                        <div className="quick-stat">
                            <div className="quick-stat-icon">⏱️</div>
                            <div className="quick-stat-content">
                                <div className="quick-stat-value">2.3 days</div>
                                <div className="quick-stat-label">Avg. Response Time</div>
                            </div>
                        </div>
                        <div className="quick-stat">
                            <div className="quick-stat-icon">🎯</div>
                            <div className="quick-stat-content">
                                <div className="quick-stat-value">92%</div>
                                <div className="quick-stat-label">Job Fill Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;