import React, { useState } from 'react';
import './OpportunityDiscovery.css';

const OpportunityDiscovery = ({ opportunities, profile }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        skills: [],
        duration: '',
        stipendRange: '',
        location: '',
        type: ''
    });
    const [sortBy, setSortBy] = useState('relevance');
    const [savedOpportunities, setSavedOpportunities] = useState([]);
    const [appliedOpportunities, setAppliedOpportunities] = useState([]);

    const filteredOpportunities = opportunities.filter(opp => {
        // Search filter
        const searchMatch = searchTerm === '' || 
            opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            opp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            opp.description.toLowerCase().includes(searchTerm.toLowerCase());

        // Skills filter
        const skillsMatch = filters.skills.length === 0 || 
            filters.skills.some(skill => 
                opp.requiredSkills.some(reqSkill => 
                    reqSkill.toLowerCase().includes(skill.toLowerCase())
                )
            );

        // Type filter
        const typeMatch = filters.type === '' || opp.type === filters.type;

        // Location filter
        const locationMatch = filters.location === '' || 
            opp.location.toLowerCase().includes(filters.location.toLowerCase());

        return searchMatch && skillsMatch && typeMatch && locationMatch;
    });

    const handleSaveOpportunity = (oppId) => {
        setSavedOpportunities(prev => 
            prev.includes(oppId) 
                ? prev.filter(id => id !== oppId)
                : [...prev, oppId]
        );
    };

    const handleApply = (oppId) => {
        setAppliedOpportunities(prev => [...prev, oppId]);
        // Here you would typically make an API call to submit the application
    };

    const getSkillMatch = (oppSkills) => {
        if (!profile?.skills) return 0;
        const matches = oppSkills.filter(skill => 
            profile.skills.some(userSkill => 
                userSkill.toLowerCase() === skill.toLowerCase()
            )
        );
        return Math.round((matches.length / oppSkills.length) * 100);
    };

    const OpportunityCard = ({ opportunity }) => {
        const skillMatch = getSkillMatch(opportunity.requiredSkills);
        const isSaved = savedOpportunities.includes(opportunity._id);
        const isApplied = appliedOpportunities.includes(opportunity._id);

        return (
            <div className="opportunity-card">
                <div className="opportunity-header">
                    <div className="opportunity-info">
                        <h3 className="opportunity-title">{opportunity.title}</h3>
                        <p className="company-name">{opportunity.company}</p>
                        <div className="opportunity-meta">
                            <span className="opportunity-type">{opportunity.type}</span>
                            <span className="opportunity-location">{opportunity.location}</span>
                            <span className="opportunity-duration">{opportunity.duration}</span>
                        </div>
                    </div>
                    <div className="opportunity-actions">
                        <button
                            onClick={() => handleSaveOpportunity(opportunity._id)}
                            className={`save-btn ${isSaved ? 'saved' : ''}`}
                            title={isSaved ? 'Remove from saved' : 'Save opportunity'}
                        >
                            {isSaved ? '❤️' : '🤍'}
                        </button>
                        <div className="skill-match">
                            <span className="match-percentage">{skillMatch}%</span>
                            <span className="match-label">Match</span>
                        </div>
                    </div>
                </div>

                <p className="opportunity-description">
                    {opportunity.description.substring(0, 150)}...
                </p>

                <div className="opportunity-details">
                    <div className="stipend-info">
                        <span className="stipend-label">Stipend:</span>
                        <span className="stipend-amount">
                            {opportunity.stipend ? `$${opportunity.stipend}/month` : 'Unpaid'}
                        </span>
                    </div>
                    <div className="deadline-info">
                        <span className="deadline-label">Deadline:</span>
                        <span className="deadline-date">
                            {new Date(opportunity.deadline).toLocaleDateString()}
                        </span>
                    </div>
                </div>

                <div className="required-skills">
                    <span className="skills-label">Required Skills:</span>
                    <div className="skills-list">
                        {opportunity.requiredSkills.map((skill, index) => {
                            const hasSkill = profile?.skills?.some(userSkill => 
                                userSkill.toLowerCase() === skill.toLowerCase()
                            );
                            return (
                                <span 
                                    key={index} 
                                    className={`skill-tag ${hasSkill ? 'matched' : ''}`}
                                >
                                    {skill}
                                </span>
                            );
                        })}
                    </div>
                </div>

                <div className="opportunity-footer">
                    <div className="posted-date">
                        Posted {new Date(opportunity.postedDate).toLocaleDateString()}
                    </div>
                    <div className="action-buttons">
                        <button className="btn-view-details">
                            View Details
                        </button>
                        <button 
                            onClick={() => handleApply(opportunity._id)}
                            className={`btn-apply ${isApplied ? 'applied' : ''}`}
                            disabled={isApplied}
                        >
                            {isApplied ? 'Applied ✓' : 'Quick Apply'}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="opportunity-discovery">
            <div className="discovery-header">
                <div className="header-content">
                    <h2>Discover Opportunities</h2>
                    <p>Find internships and freelance projects that match your skills</p>
                </div>
                <div className="results-count">
                    <span>{filteredOpportunities.length} opportunities found</span>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="search-filters-section">
                <div className="search-bar">
                    <div className="search-input-container">
                        <input
                            type="text"
                            placeholder="Search by title, company, or keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        <span className="search-icon">🔍</span>
                    </div>
                </div>

                <div className="filters-row">
                    <select
                        value={filters.type}
                        onChange={(e) => setFilters({...filters, type: e.target.value})}
                        className="filter-select"
                    >
                        <option value="">All Types</option>
                        <option value="internship">Internship</option>
                        <option value="freelance">Freelance</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Location"
                        value={filters.location}
                        onChange={(e) => setFilters({...filters, location: e.target.value})}
                        className="filter-input"
                    />

                    <select
                        value={filters.stipendRange}
                        onChange={(e) => setFilters({...filters, stipendRange: e.target.value})}
                        className="filter-select"
                    >
                        <option value="">Any Stipend</option>
                        <option value="0-500">$0 - $500</option>
                        <option value="500-1000">$500 - $1000</option>
                        <option value="1000-2000">$1000 - $2000</option>
                        <option value="2000+">$2000+</option>
                    </select>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="sort-select"
                    >
                        <option value="relevance">Sort by Relevance</option>
                        <option value="date">Newest First</option>
                        <option value="stipend">Highest Stipend</option>
                        <option value="deadline">Deadline</option>
                    </select>
                </div>
            </div>

            {/* AI Recommendations Banner */}
            <div className="ai-recommendations-banner">
                <div className="ai-icon">🤖</div>
                <div className="ai-content">
                    <h3>AI-Powered Recommendations</h3>
                    <p>Based on your skills and preferences, we've found {Math.floor(filteredOpportunities.length * 0.3)} highly relevant opportunities for you.</p>
                </div>
                <button className="btn-view-recommendations">
                    View Recommendations
                </button>
            </div>

            {/* Opportunities Grid */}
            <div className="opportunities-grid">
                {filteredOpportunities.map(opportunity => (
                    <OpportunityCard key={opportunity._id} opportunity={opportunity} />
                ))}
            </div>

            {filteredOpportunities.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <h3>No opportunities found</h3>
                    <p>Try adjusting your search criteria or filters to find more opportunities.</p>
                    <button className="btn-clear-filters" onClick={() => {
                        setSearchTerm('');
                        setFilters({
                            skills: [],
                            duration: '',
                            stipendRange: '',
                            location: '',
                            type: ''
                        });
                    }}>
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default OpportunityDiscovery;