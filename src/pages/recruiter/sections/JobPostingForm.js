import React, { useState } from 'react';
import api from '../../../utils/api';
import './JobPostingForm.css';

const JobPostingForm = ({ onJobCreated, onClose }) => {
    const [formData, setFormData] = useState({
        title: '',
        type: 'internship',
        description: '',
        requiredSkills: '',
        duration: '',
        stipend: '',
        location: '',
        isRemote: false,
        requirements: '',
        benefits: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const payload = {
                ...formData,
                requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()),
                stipend: formData.stipend ? Number(formData.stipend) : 0
            };
            
            await api.post('/opportunities', payload);
            alert('Job posted successfully!');
            onJobCreated();
            onClose();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create job posting');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div className="job-posting-form">
            <div className="form-header">
                <h2>Create New Job Posting</h2>
                <button onClick={onClose} className="close-btn">×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="posting-form">
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="title">Job Title *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Frontend Developer Intern"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="type">Job Type *</label>
                        <select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            required
                        >
                            <option value="internship">Internship</option>
                            <option value="freelance">Freelance</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Job Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the role, responsibilities, and what the candidate will learn..."
                        rows="4"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="requiredSkills">Required Skills *</label>
                    <input
                        type="text"
                        id="requiredSkills"
                        name="requiredSkills"
                        value={formData.requiredSkills}
                        onChange={handleChange}
                        placeholder="React, Node.js, MongoDB, JavaScript"
                        required
                    />
                    <small>Separate skills with commas</small>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="duration">Duration</label>
                        <input
                            type="text"
                            id="duration"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            placeholder="3 months"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="stipend">Stipend (ETB)</label>
                        <input
                            type="number"
                            id="stipend"
                            name="stipend"
                            value={formData.stipend}
                            onChange={handleChange}
                            placeholder="5000"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Addis Ababa, Ethiopia"
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="isRemote"
                            checked={formData.isRemote}
                            onChange={handleChange}
                        />
                        <span className="checkmark"></span>
                        Remote Position
                    </label>
                </div>

                <div className="form-group">
                    <label htmlFor="requirements">Additional Requirements</label>
                    <textarea
                        id="requirements"
                        name="requirements"
                        value={formData.requirements}
                        onChange={handleChange}
                        placeholder="Education level, experience, portfolio requirements..."
                        rows="3"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="benefits">Benefits & Perks</label>
                    <textarea
                        id="benefits"
                        name="benefits"
                        value={formData.benefits}
                        onChange={handleChange}
                        placeholder="Learning opportunities, mentorship, certificate..."
                        rows="3"
                    />
                </div>

                <div className="form-actions">
                    <button type="button" onClick={onClose} className="btn-cancel">
                        Cancel
                    </button>
                    <button type="submit" disabled={isSubmitting} className="btn-submit">
                        {isSubmitting ? 'Creating...' : 'Create Job Posting'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default JobPostingForm;