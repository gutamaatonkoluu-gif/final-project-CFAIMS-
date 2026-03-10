import React, { useState, useEffect } from 'react';
import './SubmissionReview.css';

const SubmissionReview = () => {
    const [submissions, setSubmissions] = useState([]);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);
    const [feedbackData, setFeedbackData] = useState({
        rating: 5,
        feedback: '',
        status: 'approved'
    });

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            // Mock data for now
            setSubmissions([
                {
                    _id: '1',
                    task: {
                        _id: 't1',
                        title: 'Frontend Development Task',
                        description: 'Create a responsive landing page using React'
                    },
                    student: {
                        _id: 's1',
                        name: 'John Doe',
                        email: 'john@example.com'
                    },
                    submittedAt: '2024-03-15T10:30:00Z',
                    status: 'pending',
                    files: [
                        { name: 'landing-page.zip', size: '2.5 MB', type: 'application/zip' },
                        { name: 'documentation.pdf', size: '1.2 MB', type: 'application/pdf' }
                    ],
                    description: 'Completed the responsive landing page with all requested features. Included mobile optimization and cross-browser compatibility.',
                    githubLink: 'https://github.com/johndoe/landing-page',
                    liveDemo: 'https://johndoe-landing.netlify.app',
                    rating: null,
                    feedback: null
                },
                {
                    _id: '2',
                    task: {
                        _id: 't2',
                        title: 'Database Design',
                        description: 'Design and implement database schema'
                    },
                    student: {
                        _id: 's2',
                        name: 'Jane Smith',
                        email: 'jane@example.com'
                    },
                    submittedAt: '2024-03-14T14:20:00Z',
                    status: 'approved',
                    files: [
                        { name: 'database-schema.sql', size: '856 KB', type: 'application/sql' },
                        { name: 'er-diagram.png', size: '445 KB', type: 'image/png' }
                    ],
                    description: 'Database schema designed with proper normalization and indexing. Includes ER diagram and sample data.',
                    githubLink: 'https://github.com/janesmith/db-schema',
                    liveDemo: null,
                    rating: 4,
                    feedback: 'Excellent work on the database design. Well normalized and properly indexed.'
                },
                {
                    _id: '3',
                    task: {
                        _id: 't3',
                        title: 'API Integration',
                        description: 'Integrate third-party APIs for payment processing'
                    },
                    student: {
                        _id: 's3',
                        name: 'Mike Johnson',
                        email: 'mike@example.com'
                    },
                    submittedAt: '2024-03-13T09:15:00Z',
                    status: 'revision_requested',
                    files: [
                        { name: 'api-integration.zip', size: '3.1 MB', type: 'application/zip' }
                    ],
                    description: 'Integrated Stripe API for payment processing. Includes error handling and webhook implementation.',
                    githubLink: 'https://github.com/mikejohnson/payment-api',
                    liveDemo: 'https://payment-demo.herokuapp.com',
                    rating: 3,
                    feedback: 'Good implementation but needs better error handling for edge cases. Please add more comprehensive validation.'
                }
            ]);
        } catch (err) {
            console.error('Error fetching submissions:', err);
        }
    };

    const handleStatusUpdate = async (submissionId, newStatus) => {
        try {
            setSubmissions(submissions.map(sub => 
                sub._id === submissionId ? { ...sub, status: newStatus } : sub
            ));
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        try {
            const updatedSubmission = {
                ...selectedSubmission,
                rating: feedbackData.rating,
                feedback: feedbackData.feedback,
                status: feedbackData.status
            };
            
            setSubmissions(submissions.map(sub => 
                sub._id === selectedSubmission._id ? updatedSubmission : sub
            ));
            
            setShowFeedbackModal(false);
            setSelectedSubmission(null);
            setFeedbackData({ rating: 5, feedback: '', status: 'approved' });
        } catch (err) {
            console.error('Error submitting feedback:', err);
        }
    };

    const filteredSubmissions = submissions.filter(sub => 
        filterStatus === 'all' || sub.status === filterStatus
    );

    const getStatusColor = (status) => {
        const colors = {
            pending: 'orange',
            approved: 'green',
            rejected: 'red',
            revision_requested: 'blue'
        };
        return colors[status] || 'gray';
    };

    const getStatusLabel = (status) => {
        const labels = {
            pending: 'Pending Review',
            approved: 'Approved',
            rejected: 'Rejected',
            revision_requested: 'Revision Requested'
        };
        return labels[status] || status;
    };

    const StarRating = ({ rating, onRatingChange, readonly = false }) => {
        return (
            <div className="star-rating">
                {[1, 2, 3, 4, 5].map(star => (
                    <button
                        key={star}
                        type="button"
                        className={`star ${star <= rating ? 'filled' : ''}`}
                        onClick={() => !readonly && onRatingChange && onRatingChange(star)}
                        disabled={readonly}
                    >
                        ⭐
                    </button>
                ))}
            </div>
        );
    };

    const SubmissionCard = ({ submission }) => (
        <div className="submission-card">
            <div className="submission-header">
                <div className="submission-info">
                    <h3 className="submission-title">{submission.task.title}</h3>
                    <div className="submission-meta">
                        <span className="student-name">By {submission.student.name}</span>
                        <span className="submission-date">
                            {new Date(submission.submittedAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div className="submission-status">
                    <span className={`status-badge ${getStatusColor(submission.status)}`}>
                        {getStatusLabel(submission.status)}
                    </span>
                </div>
            </div>

            <p className="submission-description">{submission.description}</p>

            <div className="submission-files">
                <h4>Submitted Files:</h4>
                <div className="files-list">
                    {submission.files.map((file, index) => (
                        <div key={index} className="file-item">
                            <div className="file-icon">📎</div>
                            <div className="file-info">
                                <span className="file-name">{file.name}</span>
                                <span className="file-size">{file.size}</span>
                            </div>
                            <button className="file-download">⬇️</button>
                        </div>
                    ))}
                </div>
            </div>

            {(submission.githubLink || submission.liveDemo) && (
                <div className="submission-links">
                    {submission.githubLink && (
                        <a href={submission.githubLink} target="_blank" rel="noopener noreferrer" className="link-btn github">
                            <span>🔗</span> GitHub Repository
                        </a>
                    )}
                    {submission.liveDemo && (
                        <a href={submission.liveDemo} target="_blank" rel="noopener noreferrer" className="link-btn demo">
                            <span>🚀</span> Live Demo
                        </a>
                    )}
                </div>
            )}

            {submission.rating && (
                <div className="submission-rating">
                    <span>Rating: </span>
                    <StarRating rating={submission.rating} readonly />
                    <span className="rating-text">({submission.rating}/5)</span>
                </div>
            )}

            {submission.feedback && (
                <div className="submission-feedback">
                    <h4>Feedback:</h4>
                    <p>{submission.feedback}</p>
                </div>
            )}

            <div className="submission-actions">
                <button 
                    onClick={() => setSelectedSubmission(submission)}
                    className="btn-view"
                >
                    View Details
                </button>
                <button 
                    onClick={() => {
                        setSelectedSubmission(submission);
                        setFeedbackData({
                            rating: submission.rating || 5,
                            feedback: submission.feedback || '',
                            status: submission.status === 'pending' ? 'approved' : submission.status
                        });
                        setShowFeedbackModal(true);
                    }}
                    className="btn-feedback"
                >
                    {submission.status === 'pending' ? 'Review' : 'Update Review'}
                </button>
                <select
                    value={submission.status}
                    onChange={(e) => handleStatusUpdate(submission._id, e.target.value)}
                    className="status-select"
                >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="revision_requested">Request Revision</option>
                </select>
            </div>
        </div>
    );

    return (
        <div className="submission-review-container">
            <div className="submission-review-header">
                <div className="header-content">
                    <h2>Submission Review</h2>
                    <p>Review and evaluate student task submissions</p>
                </div>
                <div className="submission-stats">
                    <div className="stat-item">
                        <span className="stat-value">{submissions.length}</span>
                        <span className="stat-label">Total Submissions</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">{submissions.filter(s => s.status === 'pending').length}</span>
                        <span className="stat-label">Pending Review</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">{submissions.filter(s => s.status === 'approved').length}</span>
                        <span className="stat-label">Approved</span>
                    </div>
                </div>
            </div>

            <div className="submission-controls">
                <div className="filter-section">
                    <select 
                        value={filterStatus} 
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="status-filter"
                    >
                        <option value="all">All Submissions</option>
                        <option value="pending">Pending Review</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="revision_requested">Revision Requested</option>
                    </select>
                </div>
            </div>

            <div className="submissions-grid">
                {filteredSubmissions.map(submission => (
                    <SubmissionCard key={submission._id} submission={submission} />
                ))}
            </div>

            {filteredSubmissions.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <h3>No submissions found</h3>
                    <p>No submissions match your current filter criteria</p>
                </div>
            )}

            {/* Submission Details Modal */}
            {selectedSubmission && !showFeedbackModal && (
                <div className="modal-overlay">
                    <div className="modal-content submission-details-modal">
                        <div className="modal-header">
                            <h3>{selectedSubmission.task.title}</h3>
                            <button 
                                onClick={() => setSelectedSubmission(null)}
                                className="close-btn"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="submission-details-content">
                            <div className="detail-section">
                                <h4>Task Description</h4>
                                <p>{selectedSubmission.task.description}</p>
                            </div>

                            <div className="detail-section">
                                <h4>Student Information</h4>
                                <div className="student-info">
                                    <div className="student-avatar">
                                        {selectedSubmission.student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="student-name">{selectedSubmission.student.name}</div>
                                        <div className="student-email">{selectedSubmission.student.email}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h4>Submission Details</h4>
                                <p>{selectedSubmission.description}</p>
                                <div className="submission-meta-details">
                                    <div className="meta-item">
                                        <span className="meta-label">Submitted:</span>
                                        <span>{new Date(selectedSubmission.submittedAt).toLocaleString()}</span>
                                    </div>
                                    <div className="meta-item">
                                        <span className="meta-label">Status:</span>
                                        <span className={`status-badge ${getStatusColor(selectedSubmission.status)}`}>
                                            {getStatusLabel(selectedSubmission.status)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h4>Files & Links</h4>
                                <div className="files-and-links">
                                    <div className="files-section">
                                        <h5>Submitted Files:</h5>
                                        {selectedSubmission.files.map((file, index) => (
                                            <div key={index} className="file-item detailed">
                                                <div className="file-icon">📎</div>
                                                <div className="file-info">
                                                    <span className="file-name">{file.name}</span>
                                                    <span className="file-details">{file.size} • {file.type}</span>
                                                </div>
                                                <button className="file-download">Download</button>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {(selectedSubmission.githubLink || selectedSubmission.liveDemo) && (
                                        <div className="links-section">
                                            <h5>External Links:</h5>
                                            {selectedSubmission.githubLink && (
                                                <a href={selectedSubmission.githubLink} target="_blank" rel="noopener noreferrer" className="external-link">
                                                    <span>🔗</span> GitHub Repository
                                                </a>
                                            )}
                                            {selectedSubmission.liveDemo && (
                                                <a href={selectedSubmission.liveDemo} target="_blank" rel="noopener noreferrer" className="external-link">
                                                    <span>🚀</span> Live Demo
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {selectedSubmission.rating && selectedSubmission.feedback && (
                                <div className="detail-section">
                                    <h4>Previous Review</h4>
                                    <div className="previous-review">
                                        <div className="review-rating">
                                            <StarRating rating={selectedSubmission.rating} readonly />
                                            <span>({selectedSubmission.rating}/5)</span>
                                        </div>
                                        <p className="review-feedback">{selectedSubmission.feedback}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Feedback Modal */}
            {showFeedbackModal && selectedSubmission && (
                <div className="modal-overlay">
                    <div className="modal-content feedback-modal">
                        <div className="modal-header">
                            <h3>Review Submission</h3>
                            <button 
                                onClick={() => {
                                    setShowFeedbackModal(false);
                                    setSelectedSubmission(null);
                                }}
                                className="close-btn"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleFeedbackSubmit} className="feedback-form">
                            <div className="submission-summary">
                                <h4>{selectedSubmission.task.title}</h4>
                                <p>By {selectedSubmission.student.name}</p>
                            </div>

                            <div className="form-group">
                                <label>Rating *</label>
                                <div className="rating-section">
                                    <StarRating 
                                        rating={feedbackData.rating} 
                                        onRatingChange={(rating) => setFeedbackData({...feedbackData, rating})}
                                    />
                                    <span className="rating-text">({feedbackData.rating}/5)</span>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Status *</label>
                                <select
                                    value={feedbackData.status}
                                    onChange={(e) => setFeedbackData({...feedbackData, status: e.target.value})}
                                    required
                                >
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                    <option value="revision_requested">Request Revision</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Detailed Feedback *</label>
                                <textarea
                                    value={feedbackData.feedback}
                                    onChange={(e) => setFeedbackData({...feedbackData, feedback: e.target.value})}
                                    required
                                    rows="6"
                                    placeholder="Provide detailed feedback on the submission..."
                                />
                            </div>

                            <div className="form-actions">
                                <button 
                                    type="button" 
                                    onClick={() => {
                                        setShowFeedbackModal(false);
                                        setSelectedSubmission(null);
                                    }}
                                    className="btn-cancel"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-submit">
                                    Submit Review
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubmissionReview;