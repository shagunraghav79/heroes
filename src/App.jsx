import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import FormSection from './components/FormSection';
import PreviewSection from './components/PreviewSection';
import Footer from './components/Footer';

// Prepopulated state for first load
const initialData = {
  name: 'Shagun Raghav',
  email: 'shagun.raghav@example.com',
  phone: '+1 (555) 382-9901',
  title: 'Full Stack Engineer & Digital Hero',
  website: 'digitalheroesco.com',
  github: 'github.com/shagunraghav',
  linkedin: 'linkedin.com/in/shagun-raghav',
  summary: 'Passionate and detail-oriented Software Engineer with over 4 years of experience building modern web applications. Specialized in React, Node.js, and crafting high-performance, pixel-perfect user interfaces that scale. Committed to writing clean code and delivering robust digital solutions.',
  education: [
    {
      id: 'edu-1',
      institution: 'State Technical University',
      degree: 'B.S. in Computer Science & Engineering',
      date: '2018 - 2022',
      gpa: '3.85 / 4.0'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Digital Heroes Co.',
      role: 'Full Stack Engineer',
      date: 'Jun 2024 - Present',
      location: 'Remote',
      description: '- Develop and maintain scalable React applications with responsive pixel-perfect styles.\n- Integrate REST APIs and GraphQL microservices, improving data efficiency by 30%.\n- Collaborate with designers and marketing teams to build digital products aligned with brand goals.'
    },
    {
      id: 'exp-2',
      company: 'Web Tech Solutions',
      role: 'Frontend Developer',
      date: 'Jan 2022 - May 2024',
      location: 'New York, NY',
      description: '- Designed interactive user flows and micro-animations, boosting client retention by 15%.\n- Refactored legacy codebases to TypeScript and modern CSS variables, reducing load times by 40%.\n- Set up automated testing suites using Jest and Cypress to ensure zero regressions.'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Digital Heroes Dashboard',
      technologies: 'React, Vite, Node.js, Express',
      date: 'Fall 2024',
      link: 'github.com/shagunraghav/hero-dashboard',
      description: 'An interactive analytical client dashboard built for managing project workflows and team metrics. Integrated charts, customized HSL dark modes, and interactive drag-and-drop elements.'
    },
    {
      id: 'proj-2',
      title: 'Vercel Deployment Tool',
      technologies: 'React, CSS Modules, Vercel APIs',
      date: 'Spring 2024',
      link: 'github.com/shagunraghav/vercel-deployer',
      description: 'A tool that streamlines deploying multi-environment applications onto Vercel and tracks build logs, domain mapping, and analytics in real-time.'
    }
  ],
  skills: [
    {
      id: 'sk-1',
      category: 'Languages',
      items: 'JavaScript, TypeScript, HTML5, CSS3, Python, SQL'
    },
    {
      id: 'sk-2',
      category: 'Frameworks & Libs',
      items: 'React, Next.js, Node.js, Express, Redux, Jest'
    },
    {
      id: 'sk-3',
      category: 'Tools & DevOps',
      items: 'Git, Vite, Webpack, Vercel, Docker, PostgreSQL, Figma'
    }
  ]
};

export default function App() {
  const [data, setData] = useState(initialData);
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [mobileActiveTab, setMobileActiveTab] = useState('edit'); // 'edit' or 'preview'
  const [isGenerating, setIsGenerating] = useState(false);

  // Field change handler
  const handleFieldChange = (field, value) => {
    setData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // Add list item
  const handleAddListItem = (section) => {
    const newId = `${section}-${Date.now()}`;
    let newItem = {};

    if (section === 'education') {
      newItem = { id: newId, institution: '', degree: '', date: '', gpa: '' };
    } else if (section === 'experience') {
      newItem = { id: newId, company: '', role: '', date: '', location: '', description: '' };
    } else if (section === 'projects') {
      newItem = { id: newId, title: '', technologies: '', link: '', date: '', description: '' };
    } else if (section === 'skills') {
      newItem = { id: newId, category: '', items: '' };
    }

    setData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem]
    }));
  };

  // Remove list item
  const handleRemoveListItem = (section, id) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id)
    }));
  };

  // Update specific list item field
  const handleUpdateListItem = (section, id, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    }));
  };

  // Download PDF logic
  const handleDownloadPDF = async () => {
    const element = document.getElementById('resume-pdf-target');
    if (!element) return;

    setIsGenerating(true);

    try {
      // Small timeout to allow state rendering to settle if any
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Capture element as high-res canvas (2x scale for clear fonts)
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');

      // Create PDF matching A4 proportions (210mm x 297mm)
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210; // Page width in mm
      const pageHeight = 297; // Page height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;

      // Add multiple pages if template flows longer
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
      }

      // Name PDF based on user's name
      const userName = data.name.trim() ? data.name.replace(/\s+/g, '_') : 'resume';
      pdf.save(`${userName}_resume.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Something went wrong during PDF generation. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <nav className="app-navbar">
        <div className="logo-wrap">
          <span className="logo-icon">📝</span>
          <h1>ResumePro</h1>
        </div>

        <div className="nav-actions">
          {/* Template Select */}
          <div className="template-selector">
            <label htmlFor="template-select">Template:</label>
            <select
              id="template-select"
              value={activeTemplate}
              onChange={(e) => setActiveTemplate(e.target.value)}
              className="select-dropdown"
            >
              <option value="modern">Modern (2-Col)</option>
              <option value="classic">Classic (Serif)</option>
              <option value="creative">Creative (Banner)</option>
              <option value="minimalist">Minimalist</option>
            </select>
          </div>

          {/* Download Action */}
          <button
            type="button"
            className="btn-download"
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            id="download-pdf-btn"
          >
            {isGenerating ? 'Generating...' : '📥 Download PDF'}
          </button>
        </div>
      </nav>

      {/* Mobile Tab Control */}
      <div className="mobile-tabs">
        <button
          type="button"
          className={`mobile-tab-btn ${mobileActiveTab === 'edit' ? 'active' : ''}`}
          onClick={() => setMobileActiveTab('edit')}
        >
          ✏️ Edit Details
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${mobileActiveTab === 'preview' ? 'active' : ''}`}
          onClick={() => setMobileActiveTab('preview')}
        >
          👁️ Live Preview
        </button>
      </div>

      {/* Main Builder Workspace */}
      <main className="main-workspace">
        {/* Left Pane (Form) */}
        <section 
          className="form-pane"
          style={{ display: mobileActiveTab === 'edit' ? 'flex' : undefined }}
        >
          <FormSection
            data={data}
            onChange={handleFieldChange}
            onAddListItem={handleAddListItem}
            onRemoveListItem={handleRemoveListItem}
            onUpdateListItem={handleUpdateListItem}
          />
        </section>

        {/* Right Pane (Live Preview) */}
        <section 
          className="preview-pane"
          style={{ display: mobileActiveTab === 'preview' ? 'flex' : undefined }}
        >
          <PreviewSection 
            data={data} 
            activeTemplate={activeTemplate} 
          />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
