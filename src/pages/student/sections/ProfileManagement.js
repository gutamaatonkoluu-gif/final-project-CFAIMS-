import React, { useState } from 'react';
import './ProfileManagement.css';

const ProfileManagement = ({ profile, setProfile }) => {
    const [activeSection, setActiveSection] = useState('personal');
    const [isEditing, setIsEditing] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: profile?.fullName || '',
        email: profile?.email || '',
        phone: profile?.phone || '',
        location: profile?.location || '',
        university: profile?.university || '',
        major: profile?.major || '',
        graduationYear: profile?.graduationYear || '',
        bio: profile?.bio || '',
        skills: profile?.skills || [],
        newSkill: ''
    });

    const calculateCompleteness = () => {
        const fields = [
            'fullName', 'email', 'phone', 'location', 
            'university', 'major', 'graduationYear', 'bio'
        ];
        const filledFields = fields.filter(field => formData[field] && formData[field].trim() !== '');
        const skillsComplete = formData.skills.length > 0;
        const resumeComplete = profile?.resume !== null;
        
        const basicCompletion = (filledFields.length / fields.length) * 60;
        const skillsCompletion = skillsComplete ? 25 : 0;
        const resumeCompletion = resumeComplete ? 15 : 0;
        
        return Math.round(basicCompletion + skillsCompletion + resumeCompletion);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddSkill = () => {
        if (formData.newSkill.trim() && !formData.skills.includes(formData.newSkill.trim())) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, prev.newSkill.trim()],
                newSkill: ''
            }));
        }
    };

    const handleRemoveSkill = (skillToRemove) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };

    const handleSave = () => {
        setProfile({
            ...profile,
            ...formData,
            profileCompleteness: calculateCompleteness()
        });
        setIsEditing(false);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                alert('Please upload a PDF or DOC file');
                return;
            }

            // Validate file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }

            // Simulate upload progress
            setIsUploading(true);
            setUploadProgress(0);
            
            const interval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setIsUploading(false);
                        setProfile(prevProfile => ({
                            ...prevProfile,
                            resume: {
                                name: file.name,
                                size: file.size,
                                uploadDate: new Date().toISOString()
                            }
                        }));
                        return 100;
                    }
                    return prev + 10;
                });
            }, 200);
        }
    };

    const completeness = calculateCompleteness();

    const sections = [
        { id: 'personal', label: 'Personal Information', icon: '👤' },
        { id: 'education', label: 'Education', icon: '🎓' },
        { id: 'skills', label: 'Skills & Expertise', icon: '⚡' },
        { id: 'resume', label: 'Resume & Documents', icon: '📄' }
    ];

    return (
        <div className="profile-management">
            <div className="profile-header">
                <div className="header-content">
                    <h2>Profile Management</h2>
                    <p>Keep your profile updated to get better opportunities</p>
                </div>
                <div className="profile-actions">
                    {isEditing ? (
                        <div className="edit-actions">
                            <button 
                                onClick={() => setIsEditing(false)}
                                className="btn-cancel"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleSave}
                                className="btn-save"
                            >
                                Save Changes
                            </button>
                        </div>
                    ) : (
                        <button 
                            onClick={() => setIsEditing(true)}
                            className="btn-edit"
                        >
                            <span>✏️</span>
                            Edit Profile
                        </button>
                    )}
                </div>
            </div>

            {/* Profile Completeness */}
            <div className="completeness-card">
                <div className="completeness-header">
                    <h3>Profile Completeness</h3>
                    <span className="completeness-percentage">{completeness}%</span>
                </div>
                <div className="progress-bar">
                    <div 
                        className="progress-fill"
                        style={{ width: `${completeness}%` }}
                    ></div>
                </div>
                <div className="completeness-tips">
                    {completeness < 100 && (
                        <div className="tips-list">
                            <p>Complete your profile to increase visibility:</p>
                            <ul>
                                {!formData.bio && <li>Add a professional bio</li>}
                                {formData.skills.length === 0 && <li>Add your skills</li>}
                                {!profile?.resume && <li>Upload your resume</li>}
                                {!formData.phone && <li>Add your phone number</li>}
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            <div className="profile-content">
                {/* Section Navigation */}
                <div className="section-nav">
                    {sections.map(section => (
                        <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={`section-nav-item ${activeSection === section.id ? 'active' : ''}`}
                        >
                            <span className="section-icon">{section.icon}</span>
                            <span className="section-label">{section.label}</span>
                        </button>
                    ))}
                </div>

                {/* Section Content */}
                <div className="section-content">
                    {/* Personal Information */}
                    {activeSection === 'personal' && (
                        <div className="section-panel">
                            <h3>Personal Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="City, State/Country"
                                    />
                                </div>
                            </div>
                            <div className="form-group full-width">
                                <label>Professional Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    placeholder="Write a brief description about yourself, your interests, and career goals..."
                                    rows="4"
                                />
                            </div>
                        </div>
                    )}

                    {/* Education */}
                    {activeSection === 'education' && (
                        <div className="section-panel">
                            <h3>Education Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>University/College *</label>
                                    <input
                                        type="text"
                                        name="university"
                                        value={formData.university}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your university name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Major/Field of Study *</label>
                                    <input
                                        type="text"
                                        name="major"
                                        value={formData.major}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        placeholder="e.g., Computer Science"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Expected Graduation Year *</label>
                                    <select
                                        name="graduationYear"
                                        value={formData.graduationYear}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                    >
                                        <option value="">Select Year</option>
                                        {Array.from({ length: 10 }, (_, i) => {
                                            const year = new Date().getFullYear() + i;
                                            return (
                                                <option key={year} value={year}>
                                                    {year}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Skills */}
                    {activeSection === 'skills' && (
                        <div className="section-panel">
                            <h3>Skills & Expertise</h3>
                            <div className="skills-section">
                                {isEditing && (
                                    <div className="add-skill">
                                        <div className="skill-input-group">
                                            <input
                                                type="text"
                                                value={formData.newSkill}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    newSkill: e.target.value
                                                }))}
                                                placeholder="Add a skill (e.g., React, Python, Design)"
                                                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                                            />
                                            <button 
                                                onClick={handleAddSkill}
                                                className="btn-add-skill"
                                                type="button"
                                            >
                                                Add Skill
                                            </button>
                                        </div>
                                    </div>
                                )}
                                <div className="skills-list">
                                    {formData.skills.map((skill, index) => (
                                        <div key={index} className="skill-item">
                                            <span className="skill-name">{skill}</span>
                                            {isEditing && (
                                                <button
                                                    onClick={() => handleRemoveSkill(skill)}
                                                    className="remove-skill"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                {formData.skills.length === 0 && (
                                    <div className="empty-skills">
                                        <p>No skills added yet. Add your skills to improve your profile visibility.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Resume & Documents */}
                    {activeSection === 'resume' && (
                        <div className="section-panel">
                            <h3>Resume & Documents</h3>
                            <div className="resume-section">
                                <div className="upload-area">
                                    <div className="upload-box">
                                        <div className="upload-icon">📄</div>
                                        <h4>Upload Your Resume</h4>
                                        <p>PDF or DOC format, max 5MB</p>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleFileUpload}
                                            className="file-input"
                                            id="resume-upload"
                                        />
                                        <label htmlFor="resume-upload" className="upload-btn">
                                            Choose File
                                        </label>
                                    </div>
                                </div>

                                {isUploading && (
                                    <div className="upload-progress">
                                        <div className="progress-info">
                                            <span>Uploading...</span>
                                            <span>{uploadProgress}%</span>
                                        </div>
                                        <div className="progress-bar">
                                            <div 
                                                className="progress-fill"
                                                style={{ width: `${uploadProgress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}

                                {profile?.resume && (
                                    <div className="uploaded-resume">
                                        <div className="resume-info">
                                            <div className="resume-icon">📄</div>
                                            <div className="resume-details">
                                                <h4>{profile.resume.name}</h4>
                                                <p>
                                                    Uploaded on {new Date(profile.resume.uploadDate).toLocaleDateString()}
                                                    • {Math.round(profile.resume.size / 1024)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <div className="resume-actions">
                                            <button className="btn-view">View</button>
                                            <button className="btn-download">Download</button>
                                            <button className="btn-delete">Delete</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileManagement;