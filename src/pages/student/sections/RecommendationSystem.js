import React, { useState, useEffect, useCallback } from "react";
import "./RecommendationSystem.css";

const RecommendationSystem = ({ profile, opportunities }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [savedRecommendations, setSavedRecommendations] = useState([]);
  const [recommendationHistory, setRecommendationHistory] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const generateReasons = useCallback((opportunity, userProfile, score) => {
    const reasons = [];

    if (userProfile?.skills) {
      const matchingSkills = opportunity.requiredSkills.filter((skill) =>
        userProfile.skills.some((userSkill) =>
          userSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (matchingSkills.length > 0) {
        reasons.push(
          `${matchingSkills.length} of your skills match: ${matchingSkills.join(
            ", "
          )}`
        );
      }
    }

    if (opportunity.location.toLowerCase().includes("remote")) {
      reasons.push("Remote work opportunity");
    }

    if (opportunity.type === "internship") {
      reasons.push("Perfect for students");
    }

    if (opportunity.stipend > 1000) {
      reasons.push("Competitive stipend offered");
    }

    const daysSincePosted = Math.floor(
      (new Date() - new Date(opportunity.postedDate)) / (1000 * 60 * 60 * 24)
    );
    if (daysSincePosted <= 7) {
      reasons.push("Recently posted");
    }

    return reasons;
  }, []);

  const generateRecommendations = useCallback(() => {
    setLoading(true);

    // AI-based recommendation algorithm simulation
    const scoredOpportunities = opportunities.map((opp) => {
      let score = 0;

      // Skill matching (40% weight)
      if (profile?.skills) {
        const matchingSkills = opp.requiredSkills.filter((skill) =>
          profile.skills.some(
            (userSkill) =>
              userSkill.toLowerCase().includes(skill.toLowerCase()) ||
              skill.toLowerCase().includes(userSkill.toLowerCase())
          )
        );
        score += (matchingSkills.length / opp.requiredSkills.length) * 40;
      }

      // Experience level matching (20% weight)
      if (profile?.experience) {
        if (opp.experienceLevel === "entry" && profile.experience <= 1)
          score += 20;
        else if (
          opp.experienceLevel === "mid" &&
          profile.experience >= 1 &&
          profile.experience <= 3
        )
          score += 20;
        else if (opp.experienceLevel === "senior" && profile.experience > 3)
          score += 20;
      }

      // Location preference (15% weight)
      if (profile?.preferredLocation) {
        if (
          opp.location
            .toLowerCase()
            .includes(profile.preferredLocation.toLowerCase()) ||
          opp.isRemote
        ) {
          score += 15;
        }
      }

      // Salary/stipend matching (15% weight)
      if (profile?.expectedSalary && opp.stipend) {
        const salaryDiff =
          Math.abs(opp.stipend - profile.expectedSalary) /
          profile.expectedSalary;
        if (salaryDiff <= 0.2) score += 15;
        else if (salaryDiff <= 0.4) score += 10;
        else if (salaryDiff <= 0.6) score += 5;
      }

      // Company size preference (10% weight)
      if (profile?.companySize && opp.companySize === profile.companySize) {
        score += 10;
      }

      return {
        ...opp,
        recommendationScore: Math.min(Math.round(score), 100),
        matchingSkills: profile?.skills
          ? opp.requiredSkills.filter((skill) =>
              profile.skills.some((userSkill) =>
                userSkill.toLowerCase().includes(skill.toLowerCase())
              )
            )
          : [],
        reasonsForRecommendation: generateReasons(opp, profile, score),
      };
    });

    // Sort by score and take top recommendations
    const topRecommendations = scoredOpportunities
      .filter((opp) => opp.recommendationScore >= 30) // Only show decent matches
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 10);

    setRecommendations(topRecommendations);
    setLoading(false);
  }, [profile, opportunities, generateReasons]);

  useEffect(() => {
    generateRecommendations();
    loadRecommendationHistory();
  }, [generateRecommendations]);

  const loadRecommendationHistory = () => {
    // Mock recommendation history
    setRecommendationHistory([
      {
        date: "2024-03-10",
        count: 8,
        topMatch: "Frontend Developer Intern",
        avgScore: 85,
      },
      {
        date: "2024-03-05",
        count: 6,
        topMatch: "React Developer",
        avgScore: 78,
      },
      {
        date: "2024-03-01",
        count: 10,
        topMatch: "Full Stack Intern",
        avgScore: 82,
      },
    ]);
  };

  const handleSaveRecommendation = (oppId) => {
    setSavedRecommendations((prev) =>
      prev.includes(oppId)
        ? prev.filter((id) => id !== oppId)
        : [...prev, oppId]
    );
  };

  const filteredRecommendations = recommendations.filter((rec) => {
    switch (activeFilter) {
      case "high-match":
        return rec.recommendationScore >= 70;
      case "recent":
        const daysSincePosted = Math.floor(
          (new Date() - new Date(rec.postedDate)) / (1000 * 60 * 60 * 24)
        );
        return daysSincePosted <= 7;
      case "saved":
        return savedRecommendations.includes(rec._id);
      default:
        return true;
    }
  });

  const RecommendationCard = ({ recommendation }) => {
    const isSaved = savedRecommendations.includes(recommendation._id);

    return (
      <div className="recommendation-card">
        <div className="recommendation-header">
          <div className="recommendation-score">
            <div className="score-circle">
              <span className="score-value">
                {recommendation.recommendationScore}
              </span>
              <span className="score-label">Match</span>
            </div>
          </div>
          <div className="recommendation-info">
            <h3 className="recommendation-title">{recommendation.title}</h3>
            <p className="company-name">{recommendation.company}</p>
            <div className="recommendation-meta">
              <span className="rec-type">{recommendation.type}</span>
              <span className="rec-location">{recommendation.location}</span>
            </div>
          </div>
          <button
            onClick={() => handleSaveRecommendation(recommendation._id)}
            className={`save-btn ${isSaved ? "saved" : ""}`}
          >
            {isSaved ? "❤️" : "🤍"}
          </button>
        </div>

        <div className="recommendation-reasons">
          <h4>Why we recommend this:</h4>
          <ul className="reasons-list">
            {recommendation.reasonsForRecommendation.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
        </div>

        <div className="matching-skills">
          <span className="skills-label">Your matching skills:</span>
          <div className="skills-tags">
            {recommendation.matchingSkills.map((skill, index) => (
              <span key={index} className="skill-tag matched">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="recommendation-details">
          <div className="detail-item">
            <span className="detail-label">Stipend:</span>
            <span className="detail-value">
              {recommendation.stipend
                ? `$${recommendation.stipend}/month`
                : "Unpaid"}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Duration:</span>
            <span className="detail-value">{recommendation.duration}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Deadline:</span>
            <span className="detail-value">
              {new Date(recommendation.deadline).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="recommendation-actions">
          <button className="btn-view-details">View Details</button>
          <button className="btn-apply-now">Apply Now</button>
        </div>
      </div>
    );
  };

  return (
    <div className="recommendation-system">
      <div className="recommendation-header">
        <div className="header-content">
          <h2>AI-Powered Recommendations</h2>
          <p>Personalized opportunities based on your skills and preferences</p>
        </div>
        <div className="recommendation-stats">
          <div className="stat-item">
            <span className="stat-value">{recommendations.length}</span>
            <span className="stat-label">Recommendations</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{savedRecommendations.length}</span>
            <span className="stat-label">Saved</span>
          </div>
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="ai-insights-panel">
        <div className="insights-header">
          <div className="ai-avatar">🤖</div>
          <div className="insights-content">
            <h3>AI Insights</h3>
            <p>Based on your profile analysis, here's what we found:</p>
          </div>
        </div>
        <div className="insights-grid">
          <div className="insight-item">
            <div className="insight-icon">🎯</div>
            <div className="insight-text">
              <strong>Top Skill Match:</strong> React Development (95% match
              rate)
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon">📈</div>
            <div className="insight-text">
              <strong>Trending Demand:</strong> Full-stack positions increased
              40% this month
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon">💡</div>
            <div className="insight-text">
              <strong>Suggestion:</strong> Add "TypeScript" to boost match rate
              by 25%
            </div>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        <div className="filter-buttons">
          {[
            {
              id: "all",
              label: "All Recommendations",
              count: recommendations.length,
            },
            {
              id: "high-match",
              label: "High Match (70%+)",
              count: recommendations.filter((r) => r.recommendationScore >= 70)
                .length,
            },
            {
              id: "recent",
              label: "Recently Posted",
              count: recommendations.filter((r) => {
                const days = Math.floor(
                  (new Date() - new Date(r.postedDate)) / (1000 * 60 * 60 * 24)
                );
                return days <= 7;
              }).length,
            },
            { id: "saved", label: "Saved", count: savedRecommendations.length },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-btn ${
                activeFilter === filter.id ? "active" : ""
              }`}
            >
              {filter.label}
              <span className="filter-count">({filter.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Generating personalized recommendations...</p>
        </div>
      ) : (
        <>
          <div className="recommendations-grid">
            {filteredRecommendations.map((recommendation) => (
              <RecommendationCard
                key={recommendation._id}
                recommendation={recommendation}
              />
            ))}
          </div>

          {filteredRecommendations.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <h3>No recommendations found</h3>
              <p>
                {activeFilter === "saved"
                  ? "You haven't saved any recommendations yet."
                  : "Try updating your profile or skills to get better recommendations."}
              </p>
            </div>
          )}
        </>
      )}

      {/* Recommendation History */}
      <div className="recommendation-history">
        <h3>Recommendation History</h3>
        <div className="history-list">
          {recommendationHistory.map((entry, index) => (
            <div key={index} className="history-item">
              <div className="history-date">
                {new Date(entry.date).toLocaleDateString()}
              </div>
              <div className="history-details">
                <p>
                  <strong>{entry.count} recommendations</strong> generated
                </p>
                <p>
                  Top match: {entry.topMatch} ({entry.avgScore}% avg. score)
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationSystem;
