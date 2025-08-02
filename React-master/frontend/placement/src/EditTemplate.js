import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import jsPDF from 'jspdf'; 
import './styles/EditTemplate.css';

const EditTemplate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    workExperience: '',
    education: '',
    skills: '',
    projects: ''
  });

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const  handlecancel=()=>{
    navigate('/navbar/resume')
  }

 
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const doc = new jsPDF();

    doc.setLineWidth(0.1);
      doc.line(10, 10, 200, 10);
    doc.setFontSize(17);
    doc.text(formData.name, 20, 30);
    
   
    doc.setFontSize(14);
doc.text(`Email: ${formData.email}`, 20, 40);
doc.text(`Phone: ${formData.phone}`, 20, 50);




// Add left and right borders
doc.line(10, 10, 10, 280); // Left border
doc.line(200, 10, 200, 280); // Right border

if (formData.summary) {
    doc.setFontSize(14);
    doc.text('Professional Summary:', 20, 70);
    doc.setFontSize(12);
    doc.text(formData.summary, 20, 80);
}

if (formData.workExperience) {
    doc.setFontSize(14);
    doc.text('Work Experience:', 20, 110);
    doc.setFontSize(12);
    doc.text(formData.workExperience, 20, 120);
}

if (formData.education) {
    doc.setFontSize(14);
    doc.text('Education:', 20, 150);
    doc.setFontSize(12);
    doc.text(formData.education, 20, 160);
}

if (formData.skills) {
    doc.setFontSize(14);
    doc.text('Skills:', 20, 190);
    doc.setFontSize(12);
    doc.text(formData.skills, 20, 200);
}

if (formData.projects) {
    doc.setFontSize(14);
    doc.text('Projects:', 20, 230);
    doc.setFontSize(12);
    doc.text(formData.projects, 20, 240);
}

// Add bottom border
doc.setLineWidth(0.1);
doc.line(10, 280, 200, 280);


   
    doc.save(`${formData.name}_Resume.pdf`);
  };

  return (
    <div className="create-resume-container">
      <div className="create-resume-header">
        <h1>Create Your Resume</h1>
        
      </div>

      <form onSubmit={handleSubmit} className="resume-form">
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Professional Summary:</label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            placeholder="Write a brief summary of your experience"
            required
          />
        </div>

        <div className="form-group">
          <label>Work Experience:</label>
          <textarea
            name="workExperience"
            value={formData.workExperience}
            onChange={handleChange}
            placeholder="Describe your work experience"
          />
        </div>

        <div className="form-group">
          <label>Education:</label>
          <textarea
            name="education"
            value={formData.education}
            onChange={handleChange}
            placeholder="Mention your education details"
          />
        </div>

        <div className="form-group">
          <label>Skills:</label>
          <textarea
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="List your skills"
          />
        </div>

        <div className="form-group">
          <label>Projects:</label>
          <textarea
            name="projects"
            value={formData.projects}
            onChange={handleChange}
            placeholder="Highlight significant projects"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">Download</button>
          <button type="button" className="cancel-btn" onClick={handlecancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditTemplate;
