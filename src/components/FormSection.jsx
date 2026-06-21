import React, { useState } from 'react';

export default function FormSection({
  data,
  onChange,
  onAddListItem,
  onRemoveListItem,
  onUpdateListItem
}) {
  const [activeSection, setActiveSection] = useState('personal');

  const toggleSection = (sectionName) => {
    setActiveSection(activeSection === sectionName ? '' : sectionName);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Resume Details</h2>
        <p>Fill in your details below to see the preview update live.</p>
      </div>

      {/* PERSONAL INFO SECTION */}
      <div className={`form-section ${activeSection === 'personal' ? 'active' : ''}`}>
        <button 
          type="button" 
          className="section-trigger"
          onClick={() => toggleSection('personal')}
        >
          <span className="trigger-icon">👤</span>
          <span className="trigger-title">Personal Information</span>
          <span className="trigger-arrow">▾</span>
        </button>
        <div className="section-content">
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              value={data.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="e.g. John Doe"
            />
          </div>
          <div className="input-row">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={data.email}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="e.g. john.doe@example.com"
              />
            </div>
            <div className="input-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                value={data.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                placeholder="e.g. +1 (555) 019-2834"
              />
            </div>
          </div>
          <div className="input-row">
            <div className="input-group">
              <label htmlFor="title">Professional Title</label>
              <input
                type="text"
                id="title"
                value={data.title}
                onChange={(e) => onChange('title', e.target.value)}
                placeholder="e.g. Senior Frontend Developer"
              />
            </div>
            <div className="input-group">
              <label htmlFor="website">Website / Portfolio</label>
              <input
                type="text"
                id="website"
                value={data.website}
                onChange={(e) => onChange('website', e.target.value)}
                placeholder="e.g. johndoe.com"
              />
            </div>
          </div>
          <div className="input-row">
            <div className="input-group">
              <label htmlFor="github">GitHub URL</label>
              <input
                type="text"
                id="github"
                value={data.github}
                onChange={(e) => onChange('github', e.target.value)}
                placeholder="e.g. github.com/johndoe"
              />
            </div>
            <div className="input-group">
              <label htmlFor="linkedin">LinkedIn URL</label>
              <input
                type="text"
                id="linkedin"
                value={data.linkedin}
                onChange={(e) => onChange('linkedin', e.target.value)}
                placeholder="e.g. linkedin.com/in/johndoe"
              />
            </div>
          </div>
          <div className="input-group">
            <label htmlFor="summary">Professional Summary</label>
            <textarea
              id="summary"
              rows="4"
              value={data.summary}
              onChange={(e) => onChange('summary', e.target.value)}
              placeholder="Brief summary of your professional background, goals, and core strengths..."
            />
          </div>
        </div>
      </div>

      {/* EDUCATION SECTION */}
      <div className={`form-section ${activeSection === 'education' ? 'active' : ''}`}>
        <button 
          type="button" 
          className="section-trigger"
          onClick={() => toggleSection('education')}
        >
          <span className="trigger-icon">🎓</span>
          <span className="trigger-title">Education</span>
          <span className="trigger-arrow">▾</span>
        </button>
        <div className="section-content">
          {data.education.map((edu, index) => (
            <div key={edu.id || index} className="list-item-form-card">
              <div className="card-header">
                <h4>Education #{index + 1}</h4>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onRemoveListItem('education', edu.id)}
                  title="Remove this education entry"
                >
                  &times;
                </button>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Institution</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => onUpdateListItem('education', edu.id, 'institution', e.target.value)}
                    placeholder="e.g. Stanford University"
                  />
                </div>
                <div className="input-group">
                  <label>Degree / Field of Study</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => onUpdateListItem('education', edu.id, 'degree', e.target.value)}
                    placeholder="e.g. M.S. in Computer Science"
                  />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Date / Range</label>
                  <input
                    type="text"
                    value={edu.date}
                    onChange={(e) => onUpdateListItem('education', edu.id, 'date', e.target.value)}
                    placeholder="e.g. 2022 - 2024"
                  />
                </div>
                <div className="input-group">
                  <label>GPA / Grade / Honors (Optional)</label>
                  <input
                    type="text"
                    value={edu.gpa}
                    onChange={(e) => onUpdateListItem('education', edu.id, 'gpa', e.target.value)}
                    placeholder="e.g. 3.9 / 4.0"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn-add-item"
            onClick={() => onAddListItem('education')}
          >
            + Add Education Entry
          </button>
        </div>
      </div>

      {/* EXPERIENCE SECTION */}
      <div className={`form-section ${activeSection === 'experience' ? 'active' : ''}`}>
        <button 
          type="button" 
          className="section-trigger"
          onClick={() => toggleSection('experience')}
        >
          <span className="trigger-icon">💼</span>
          <span className="trigger-title">Work Experience</span>
          <span className="trigger-arrow">▾</span>
        </button>
        <div className="section-content">
          {data.experience.map((exp, index) => (
            <div key={exp.id || index} className="list-item-form-card">
              <div className="card-header">
                <h4>Experience #{index + 1}</h4>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onRemoveListItem('experience', exp.id)}
                  title="Remove this experience entry"
                >
                  &times;
                </button>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => onUpdateListItem('experience', exp.id, 'company', e.target.value)}
                    placeholder="e.g. Google"
                  />
                </div>
                <div className="input-group">
                  <label>Job Title</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => onUpdateListItem('experience', exp.id, 'role', e.target.value)}
                    placeholder="e.g. Software Engineer II"
                  />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Date Range</label>
                  <input
                    type="text"
                    value={exp.date}
                    onChange={(e) => onUpdateListItem('experience', exp.id, 'date', e.target.value)}
                    placeholder="e.g. Jun 2022 - Present"
                  />
                </div>
                <div className="input-group">
                  <label>Location (Optional)</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => onUpdateListItem('experience', exp.id, 'location', e.target.value)}
                    placeholder="e.g. Mountain View, CA"
                  />
                </div>
              </div>
              <div className="input-group">
                <label>Description / Achievements (One per line or markdown list)</label>
                <textarea
                  rows="4"
                  value={exp.description}
                  onChange={(e) => onUpdateListItem('experience', exp.id, 'description', e.target.value)}
                  placeholder="e.g.&#10;- Led a team of 4 to design and build a new analytics dashboard.&#10;- Reduced load times by 40% using code-splitting and dynamic imports.&#10;- Collaborated with UX designers to implement accessible components."
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn-add-item"
            onClick={() => onAddListItem('experience')}
          >
            + Add Work Experience Entry
          </button>
        </div>
      </div>

      {/* PROJECTS SECTION */}
      <div className={`form-section ${activeSection === 'projects' ? 'active' : ''}`}>
        <button 
          type="button" 
          className="section-trigger"
          onClick={() => toggleSection('projects')}
        >
          <span className="trigger-icon">🚀</span>
          <span className="trigger-title">Projects</span>
          <span className="trigger-arrow">▾</span>
        </button>
        <div className="section-content">
          {data.projects.map((proj, index) => (
            <div key={proj.id || index} className="list-item-form-card">
              <div className="card-header">
                <h4>Project #{index + 1}</h4>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onRemoveListItem('projects', proj.id)}
                  title="Remove this project entry"
                >
                  &times;
                </button>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Project Name</label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => onUpdateListItem('projects', proj.id, 'title', e.target.value)}
                    placeholder="e.g. Personal Portfolio website"
                  />
                </div>
                <div className="input-group">
                  <label>Technologies Used</label>
                  <input
                    type="text"
                    value={proj.technologies}
                    onChange={(e) => onUpdateListItem('projects', proj.id, 'technologies', e.target.value)}
                    placeholder="e.g. React, Node.js, Webpack"
                  />
                </div>
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label>Project Link / URL (Optional)</label>
                  <input
                    type="text"
                    value={proj.link}
                    onChange={(e) => onUpdateListItem('projects', proj.id, 'link', e.target.value)}
                    placeholder="e.g. github.com/username/project"
                  />
                </div>
                <div className="input-group">
                  <label>Date / Status (Optional)</label>
                  <input
                    type="text"
                    value={proj.date}
                    onChange={(e) => onUpdateListItem('projects', proj.id, 'date', e.target.value)}
                    placeholder="e.g. Winter 2023"
                  />
                </div>
              </div>
              <div className="input-group">
                <label>Project Description</label>
                <textarea
                  rows="3"
                  value={proj.description}
                  onChange={(e) => onUpdateListItem('projects', proj.id, 'description', e.target.value)}
                  placeholder="Describe the project goal, your implementation details, and impact..."
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn-add-item"
            onClick={() => onAddListItem('projects')}
          >
            + Add Project Entry
          </button>
        </div>
      </div>

      {/* SKILLS SECTION */}
      <div className={`form-section ${activeSection === 'skills' ? 'active' : ''}`}>
        <button 
          type="button" 
          className="section-trigger"
          onClick={() => toggleSection('skills')}
        >
          <span className="trigger-icon">⚡</span>
          <span className="trigger-title">Skills</span>
          <span className="trigger-arrow">▾</span>
        </button>
        <div className="section-content">
          {data.skills.map((skillGroup, index) => (
            <div key={skillGroup.id || index} className="list-item-form-card">
              <div className="card-header">
                <h4>Skill Category #{index + 1}</h4>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onRemoveListItem('skills', skillGroup.id)}
                  title="Remove this category"
                >
                  &times;
                </button>
              </div>
              <div className="input-group">
                <label>Category Title</label>
                <input
                  type="text"
                  value={skillGroup.category}
                  onChange={(e) => onUpdateListItem('skills', skillGroup.id, 'category', e.target.value)}
                  placeholder="e.g. Languages, Frontend, Backend, Tools"
                />
              </div>
              <div className="input-group">
                <label>Skills (comma separated)</label>
                <input
                  type="text"
                  value={skillGroup.items}
                  onChange={(e) => onUpdateListItem('skills', skillGroup.id, 'items', e.target.value)}
                  placeholder="e.g. React, JavaScript, HTML5, CSS3, Tailwind"
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn-add-item"
            onClick={() => onAddListItem('skills')}
          >
            + Add Skill Category
          </button>
        </div>
      </div>

    </div>
  );
}
