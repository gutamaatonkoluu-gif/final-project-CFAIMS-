import React from 'react';
import './StatisticsCards.css';

const StatisticsCards = ({ opportunities, applications }) => {
    const totalJobsPosted = opportunities.length;
    const totalApplicants = opportunities.reduce((sum, opp) => sum + (opp.applicantsCount || 0), 0);
    const activeJobs = opportunities.filter(opp => opp.status === 'active').length;
    const hiredCandidates = applications.filter(app => app.status === 'hired').length;

    const stats = [
        {
            title: 'Total Jobs Posted',
            value: totalJobsPosted,
            icon: '📝',
            color: 'blue',
            trend: '+12%'
        },
        {
            title: 'Total Applicants',
            value: totalApplicants,
            icon: '👥',
            color: 'green',
            trend: '+8%'
        },
        {
            title: 'Active Jobs',
            value: activeJobs,
            icon: '🚀',
            color: 'purple',
            trend: '+5%'
        },
        {
            title: 'Hired Candidates',
            value: hiredCandidates,
            icon: '✅',
            color: 'orange',
            trend: '+15%'
        }
    ];

    return (
        <div className="statistics-cards">
            {stats.map((stat, index) => (
                <div key={index} className={`stat-card ${stat.color}`}>
                    <div className="stat-header">
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-trend">{stat.trend}</div>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-value">{stat.value}</h3>
                        <p className="stat-title">{stat.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StatisticsCards;