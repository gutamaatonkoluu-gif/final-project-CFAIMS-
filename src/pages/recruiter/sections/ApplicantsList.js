import React, { useState } from "react";
import api from "../../../utils/api";
import "./ApplicantsList.css";

const ApplicantsList = ({ applications, selectedOpp, onStatusUpdate }) => {
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      await api.patch(`/applications/${applicationId}/status`, {
        status: newStatus,
      });
      alert(`Application status updated to ${newStatus}`);
      if (onStatusUpdate) onStatusUpdate();
    } catch (err) {
      alert("Failed to update application status");
    }
  };

  const filteredApplications = applications.filter(
    (app) => filterStatus === "all" || app.status === filterStatus
  );

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      reviewed: "blue",
      shortlisted: "purple",
      rejected: "red",
      hired: "green",
    };
    return colors[status] || "gray";
  };

  const handleViewProfile = (applicant) => {
    setSelectedApplicant(applicant);
  };

  const closeProfile = () => {
    setSelectedApplicant(null);
  };

  if (!applications || applications.length === 0) {
    return (
      <div className="applicants-list">
        <div className="list-header">
          <h3>Applicants</h3>
        </div>
        <div className="empty-state">
          <p>No applications yet for this position.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="applicants-list">
      <div className="list-header">
        <h3>Applicants ({applications.length})</h3>
        <div className="filter-controls">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        </div>
      </div>

      <div className="applicants-grid">
        {filteredApplications.map((application) => (
          <div key={application._id} className="applicant-card">
            <div className="applicant-header">
              <div className="applicant-info">
                <h4>{application.applicant?.name || "Unknown Applicant"}</h4>
                <p className="applicant-email">
                  {application.applicant?.email}
                </p>
              </div>
              <span
                className={`status-badge ${getStatusColor(application.status)}`}
              >
                {application.status}
              </span>
            </div>

            <div className="applicant-details">
              <p className="application-date">
                Applied: {new Date(application.createdAt).toLocaleDateString()}
              </p>
              {application.coverLetter && (
                <p className="cover-letter-preview">
                  {application.coverLetter.substring(0, 100)}...
                </p>
              )}
            </div>

            <div className="applicant-actions">
              <button
                onClick={() => handleViewProfile(application.applicant)}
                className="btn-view"
              >
                View Profile
              </button>
              <select
                value={application.status}
                onChange={(e) =>
                  handleStatusChange(application._id, e.target.value)
                }
                className="status-select"
              >
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
                <option value="hired">Hired</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {selectedApplicant && (
        <div className="profile-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{selectedApplicant.name}</h3>
              <button onClick={closeProfile} className="close-btn">
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>
                <strong>Email:</strong> {selectedApplicant.email}
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                {selectedApplicant.phone || "Not provided"}
              </p>
              <p>
                <strong>Location:</strong>{" "}
                {selectedApplicant.location || "Not provided"}
              </p>
              {selectedApplicant.resume && (
                <div className="resume-section">
                  <strong>Resume:</strong>
                  <a
                    href={selectedApplicant.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Resume
                  </a>
                </div>
              )}
              {selectedApplicant.portfolio && (
                <div className="portfolio-section">
                  <strong>Portfolio:</strong>
                  <a
                    href={selectedApplicant.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Portfolio
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicantsList;
