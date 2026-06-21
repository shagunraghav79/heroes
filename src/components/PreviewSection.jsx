import React from 'react';

export default function PreviewSection({ data, activeTemplate }) {
  // Helper to render bullet points or text blocks
  const renderDescriptionList = (descriptionText) => {
    if (!descriptionText) return null;
    const lines = descriptionText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length === 1 && !lines[0].startsWith('-') && !lines[0].startsWith('*')) {
      return <p className="desc-text">{lines[0]}</p>;
    }

    return (
      <ul className="desc-list">
        {lines.map((line, idx) => {
          // Remove leading bullets or asterisks
          const cleanLine = line.replace(/^[-*\s•]+/, '');
          return <li key={idx}>{cleanLine}</li>;
        })}
      </ul>
    );
  };

  // Helper to render links beautifully
  const formatUrl = (url) => {
    if (!url) return '';
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  return (
    <div className="preview-outer-container">
      <div className={`resume-paper template-${activeTemplate}`} id="resume-pdf-target">
        
        {/* TEMPLATE 1: MODERN (Two-Column Layout) */}
        {activeTemplate === 'modern' && (
          <div className="layout-modern-grid">
            {/* Header / Sidebar Column */}
            <div className="sidebar-col">
              <div className="header-info-block">
                <h1 className="resume-name">{data.name || 'John Doe'}</h1>
                <p className="resume-title">{data.title || 'Professional Title'}</p>
              </div>

              <div className="resume-section-divider"></div>

              {/* Contact Info */}
              <div className="sidebar-section">
                <h3 className="sidebar-sec-title">Contact</h3>
                <div className="contact-details">
                  {data.email && (
                    <div className="contact-item">
                      <span className="icon">✉</span>
                      <span>{data.email}</span>
                    </div>
                  )}
                  {data.phone && (
                    <div className="contact-item">
                      <span className="icon">☎</span>
                      <span>{data.phone}</span>
                    </div>
                  )}
                  {data.website && (
                    <div className="contact-item">
                      <span className="icon">🌐</span>
                      <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} target="_blank" rel="noreferrer">
                        {formatUrl(data.website)}
                      </a>
                    </div>
                  )}
                  {data.github && (
                    <div className="contact-item">
                      <span className="icon">🐙</span>
                      <a href={data.github.startsWith('http') ? data.github : `https://${data.github}`} target="_blank" rel="noreferrer">
                        {formatUrl(data.github)}
                      </a>
                    </div>
                  )}
                  {data.linkedin && (
                    <div className="contact-item">
                      <span className="icon">🔗</span>
                      <a href={data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`} target="_blank" rel="noreferrer">
                        {formatUrl(data.linkedin)}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Skills */}
              {data.skills && data.skills.length > 0 && (
                <div className="sidebar-section">
                  <h3 className="sidebar-sec-title">Skills</h3>
                  {data.skills.map((skillGroup, index) => (
                    <div key={skillGroup.id || index} className="skill-group-block">
                      <h4 className="skill-category-title">{skillGroup.category || 'Skills'}</h4>
                      <div className="skill-tag-container">
                        {skillGroup.items && skillGroup.items.split(',').map((skill, sIdx) => {
                          const cleanSkill = skill.trim();
                          return cleanSkill ? (
                            <span key={sIdx} className="skill-badge">{cleanSkill}</span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Main Content Column */}
            <div className="main-col">
              {/* Summary */}
              {data.summary && (
                <div className="main-section">
                  <h2 className="sec-title">Professional Summary</h2>
                  <p className="summary-text">{data.summary}</p>
                </div>
              )}

              {/* Work Experience */}
              {data.experience && data.experience.length > 0 && (
                <div className="main-section">
                  <h2 className="sec-title">Work Experience</h2>
                  {data.experience.map((exp, index) => (
                    <div key={exp.id || index} className="exp-block">
                      <div className="block-header">
                        <div>
                          <span className="bold-role">{exp.role || 'Job Role'}</span>
                          <span className="separator"> at </span>
                          <span className="bold-company">{exp.company || 'Company'}</span>
                        </div>
                        <span className="block-date">{exp.date || 'Date Range'}</span>
                      </div>
                      {exp.location && <div className="block-sub-detail">{exp.location}</div>}
                      <div className="block-desc">{renderDescriptionList(exp.description)}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Projects */}
              {data.projects && data.projects.length > 0 && (
                <div className="main-section">
                  <h2 className="sec-title">Projects</h2>
                  {data.projects.map((proj, index) => (
                    <div key={proj.id || index} className="proj-block">
                      <div className="block-header">
                        <div>
                          <span className="bold-title">{proj.title || 'Project Title'}</span>
                          {proj.technologies && (
                            <span className="tech-stack"> | {proj.technologies}</span>
                          )}
                        </div>
                        <span className="block-date">{proj.date || 'Project Date'}</span>
                      </div>
                      {proj.link && (
                        <div className="project-link-row">
                          <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="block-link">
                            🔗 {formatUrl(proj.link)}
                          </a>
                        </div>
                      )}
                      <p className="block-desc">{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              {data.education && data.education.length > 0 && (
                <div className="main-section">
                  <h2 className="sec-title">Education</h2>
                  {data.education.map((edu, index) => (
                    <div key={edu.id || index} className="edu-block">
                      <div className="block-header">
                        <span className="bold-institution">{edu.institution || 'University'}</span>
                        <span className="block-date">{edu.date || 'Date'}</span>
                      </div>
                      <div className="edu-sub-detail">
                        <span>{edu.degree || 'Degree'}</span>
                        {edu.gpa && <span className="gpa-val"> &bull; GPA: {edu.gpa}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TEMPLATE 2: CLASSIC (Traditional Centered serif Layout) */}
        {activeTemplate === 'classic' && (
          <div className="layout-classic">
            {/* Centered Header */}
            <div className="classic-header text-center">
              <h1 className="resume-name">{data.name || 'John Doe'}</h1>
              <p className="resume-title-classic">{data.title || 'Professional Title'}</p>
              
              <div className="classic-contact-row">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span> &bull; {data.phone}</span>}
                {data.website && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.website)}
                    </a>
                  </span>
                )}
                {data.github && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.github.startsWith('http') ? data.github : `https://${data.github}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.github)}
                    </a>
                  </span>
                )}
                {data.linkedin && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.linkedin)}
                    </a>
                  </span>
                )}
              </div>
            </div>

            {/* Summary */}
            {data.summary && (
              <div className="classic-section">
                <h2 className="classic-sec-title">Professional Summary</h2>
                <p className="classic-summary-text">{data.summary}</p>
              </div>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
              <div className="classic-section">
                <h2 className="classic-sec-title">Professional Experience</h2>
                {data.experience.map((exp, index) => (
                  <div key={exp.id || index} className="classic-block">
                    <div className="classic-block-header">
                      <div className="left-info">
                        <strong>{exp.company || 'Company'}</strong> - {exp.role || 'Job Role'}
                      </div>
                      <div className="right-info">
                        {exp.date || 'Dates'} {exp.location ? ` | ${exp.location}` : ''}
                      </div>
                    </div>
                    <div className="classic-block-desc">{renderDescriptionList(exp.description)}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {data.projects && data.projects.length > 0 && (
              <div className="classic-section">
                <h2 className="classic-sec-title">Key Projects</h2>
                {data.projects.map((proj, index) => (
                  <div key={proj.id || index} className="classic-block">
                    <div className="classic-block-header">
                      <div className="left-info">
                        <strong>{proj.title || 'Project Title'}</strong>
                        {proj.technologies && <span> ({proj.technologies})</span>}
                      </div>
                      <div className="right-info">{proj.date || 'Date'}</div>
                    </div>
                    {proj.link && (
                      <div className="project-link-row-classic">
                        <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer">
                          {formatUrl(proj.link)}
                        </a>
                      </div>
                    )}
                    <p className="classic-block-desc">{proj.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="classic-section">
                <h2 className="classic-sec-title">Education</h2>
                {data.education.map((edu, index) => (
                  <div key={edu.id || index} className="classic-block">
                    <div className="classic-block-header">
                      <div className="left-info">
                        <strong>{edu.institution || 'University'}</strong> - <em>{edu.degree || 'Degree'}</em>
                      </div>
                      <div className="right-info">
                        {edu.date || 'Dates'} {edu.gpa ? ` | GPA: ${edu.gpa}` : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
              <div className="classic-section">
                <h2 className="classic-sec-title">Core Skills</h2>
                <div className="classic-skills-grid">
                  {data.skills.map((skillGroup, index) => (
                    <div key={skillGroup.id || index} className="classic-skill-line">
                      <strong>{skillGroup.category || 'Skills'}: </strong>
                      <span>{skillGroup.items}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TEMPLATE 3: CREATIVE (Header top color bar, elegant badges) */}
        {activeTemplate === 'creative' && (
          <div className="layout-creative">
            <div className="creative-header-banner">
              <div className="creative-title-wrap">
                <h1 className="resume-name">{data.name || 'John Doe'}</h1>
                <p className="resume-title-creative">{data.title || 'Professional Title'}</p>
              </div>
              <div className="creative-contact-info">
                {data.email && <div className="c-info-item"><span>✉</span> {data.email}</div>}
                {data.phone && <div className="c-info-item"><span>☎</span> {data.phone}</div>}
                {data.website && (
                  <div className="c-info-item">
                    <span>🌐</span>{' '}
                    <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.website)}
                    </a>
                  </div>
                )}
                {data.github && (
                  <div className="c-info-item">
                    <span>🐙</span>{' '}
                    <a href={data.github.startsWith('http') ? data.github : `https://${data.github}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.github)}
                    </a>
                  </div>
                )}
                {data.linkedin && (
                  <div className="c-info-item">
                    <span>🔗</span>{' '}
                    <a href={data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.linkedin)}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Summary */}
            {data.summary && (
              <div className="creative-section">
                <h2 className="creative-sec-title"><span className="title-icon">✦</span> About Me</h2>
                <p className="creative-summary-text">{data.summary}</p>
              </div>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
              <div className="creative-section">
                <h2 className="creative-sec-title"><span className="title-icon">⚡</span> Key Skills</h2>
                <div className="creative-skills-container">
                  {data.skills.map((skillGroup, index) => (
                    <div key={skillGroup.id || index} className="creative-skill-card">
                      <h4>{skillGroup.category}</h4>
                      <div className="creative-skill-badges">
                        {skillGroup.items && skillGroup.items.split(',').map((skill, sIdx) => {
                          const cleanSkill = skill.trim();
                          return cleanSkill ? (
                            <span key={sIdx} className="creative-badge">{cleanSkill}</span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
              <div className="creative-section">
                <h2 className="creative-sec-title"><span className="title-icon">💼</span> Professional Journey</h2>
                <div className="creative-timeline">
                  {data.experience.map((exp, index) => (
                    <div key={exp.id || index} className="creative-timeline-item">
                      <div className="timeline-meta">
                        <span className="timeline-date">{exp.date}</span>
                        {exp.location && <span className="timeline-loc">{exp.location}</span>}
                      </div>
                      <div className="timeline-body">
                        <h4 className="timeline-title">{exp.role} <span className="text-light-accent">@ {exp.company}</span></h4>
                        <div className="timeline-content">{renderDescriptionList(exp.description)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {data.projects && data.projects.length > 0 && (
              <div className="creative-section">
                <h2 className="creative-sec-title"><span className="title-icon">🚀</span> Featured Projects</h2>
                <div className="creative-projects-grid">
                  {data.projects.map((proj, index) => (
                    <div key={proj.id || index} className="creative-project-card">
                      <div className="creative-proj-header">
                        <h4>{proj.title}</h4>
                        <span className="creative-proj-date">{proj.date}</span>
                      </div>
                      {proj.technologies && (
                        <div className="creative-proj-tech">{proj.technologies}</div>
                      )}
                      <p className="creative-proj-desc">{proj.description}</p>
                      {proj.link && (
                        <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="creative-proj-link">
                          View Project &rarr;
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="creative-section">
                <h2 className="creative-sec-title"><span className="title-icon">🎓</span> Academic Background</h2>
                <div className="creative-education-list">
                  {data.education.map((edu, index) => (
                    <div key={edu.id || index} className="creative-edu-card">
                      <div className="edu-top">
                        <h4>{edu.degree}</h4>
                        <span className="edu-date">{edu.date}</span>
                      </div>
                      <p className="edu-inst">{edu.institution} {edu.gpa ? ` (GPA: ${edu.gpa})` : ''}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TEMPLATE 4: MINIMALIST (Clean, minimal spacing) */}
        {activeTemplate === 'minimalist' && (
          <div className="layout-minimalist">
            {/* Header */}
            <div className="minimalist-header">
              <h1 className="resume-name">{data.name || 'John Doe'}</h1>
              <p className="resume-title-minimal">{data.title || 'Professional Title'}</p>
              
              <div className="minimalist-contact-line">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span> &bull; {data.phone}</span>}
                {data.website && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.website)}
                    </a>
                  </span>
                )}
                {data.github && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.github.startsWith('http') ? data.github : `https://${data.github}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.github)}
                    </a>
                  </span>
                )}
                {data.linkedin && (
                  <span>
                    {' '}
                    &bull;{' '}
                    <a href={data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`} target="_blank" rel="noreferrer">
                      {formatUrl(data.linkedin)}
                    </a>
                  </span>
                )}
              </div>
            </div>

            {/* Summary */}
            {data.summary && (
              <div className="minimalist-section">
                <h3 className="min-sec-title">Summary</h3>
                <p className="min-summary-text">{data.summary}</p>
              </div>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
              <div className="minimalist-section">
                <h3 className="min-sec-title">Experience</h3>
                {data.experience.map((exp, index) => (
                  <div key={exp.id || index} className="min-block">
                    <div className="min-block-header">
                      <span className="min-role-company"><strong>{exp.role}</strong>, {exp.company}</span>
                      <span className="min-meta">{exp.date} {exp.location ? `| ${exp.location}` : ''}</span>
                    </div>
                    <div className="min-block-desc">{renderDescriptionList(exp.description)}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {data.projects && data.projects.length > 0 && (
              <div className="minimalist-section">
                <h3 className="min-sec-title">Projects</h3>
                {data.projects.map((proj, index) => (
                  <div key={proj.id || index} className="min-block">
                    <div className="min-block-header">
                      <span className="min-proj-title">
                        <strong>{proj.title}</strong>
                        {proj.technologies && <span className="min-proj-tech"> — {proj.technologies}</span>}
                      </span>
                      <span className="min-meta">{proj.date}</span>
                    </div>
                    {proj.link && (
                      <div className="min-link-row">
                        <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer">
                          {formatUrl(proj.link)}
                        </a>
                      </div>
                    )}
                    <p className="min-block-desc">{proj.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="minimalist-section">
                <h3 className="min-sec-title">Education</h3>
                {data.education.map((edu, index) => (
                  <div key={edu.id || index} className="min-block">
                    <div className="min-block-header">
                      <span className="min-edu-degree"><strong>{edu.degree}</strong>, {edu.institution}</span>
                      <span className="min-meta">{edu.date} {edu.gpa ? `| GPA: ${edu.gpa}` : ''}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
              <div className="minimalist-section">
                <h3 className="min-sec-title">Skills</h3>
                <div className="min-skills-list">
                  {data.skills.map((skillGroup, index) => (
                    <div key={skillGroup.id || index} className="min-skill-item">
                      <strong>{skillGroup.category}:</strong> <span>{skillGroup.items}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
