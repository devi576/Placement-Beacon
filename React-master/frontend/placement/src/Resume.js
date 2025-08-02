import React, { useState } from 'react';
import sampleImage1 from './images/res4.jpg'; 
import './styles/Resume.css';
import sampleImage2 from './images/res1.webp';
import { useNavigate } from 'react-router-dom';

const Resume = () => {
  const [showSampleResume, setShowSampleResume] = useState(false);
  const navigate = useNavigate();

  const handleViewSampleResume = () => {
    setShowSampleResume(true);
  };
  const handlecreate = () => {
    navigate('/navbar/edittemplate'); 
  };

  return (
    <div className="resume-container">
     
      <div className="resume-top-section">
        <div className="resume-left-side">
          <h1>Resume Builder</h1>
          <button className="resume-create-btn" onClick={handlecreate}>Create My Resume Now</button>
          <p className="resume-desc">
            Building a professional resume is an essential step in your career journey.
            Follow the process below to create a personalized resume with ease!
          </p>
        </div>
        <div className="resume-right-side">
          <img src={sampleImage1} alt="Sample Resume" className="resume-image" />
        </div>
      </div>

  
      <div className="resume-bottom-section">
      
        <div className="resume-guidelines">
          <h2>Resume Guidelines</h2>
          <ol>
            <li><strong>Contact Information:</strong> Include your full name, phone number, email address, and LinkedIn profile.</li>
            <li><strong>Professional Summary:</strong> Write a concise summary that highlights your experience and skills.</li>
            <li><strong>Work Experience:</strong> List work experience in reverse chronological order with key responsibilities and achievements.</li>
            <li><strong>Education:</strong> Mention your highest degree, institution, and graduation date.</li>
            <li><strong>Skills:</strong> List relevant hard skills, avoiding too many soft skills.</li>
            <li><strong>Certifications & Awards:</strong> Include relevant certifications, licenses, or awards.</li>
            <li><strong>Projects:</strong> Highlight significant projects with descriptions, roles, and outcomes.</li>
            <li><strong>Volunteer Experience:</strong> Include if it demonstrates transferable skills.</li>
            <li><strong>Languages:</strong> Mention additional languages and proficiency levels.</li>
            <li><strong>Formatting:</strong> Use a clean layout with a legible font and consistent formatting.</li>
            <li><strong>Tailoring:</strong> Customize your resume for each job application.</li>
            <li><strong>Proofreading:</strong> Check for grammar, spelling, and punctuation errors.</li>
            <li><strong>ATS Optimization:</strong> Use relevant keywords from the job description.</li>
          </ol>
        </div>

        
        <div className="resume-sample-section">
          {!showSampleResume ? (
            <button className="view-sample-btn" onClick={handleViewSampleResume}>
              View Sample Resume
            </button>
          ) : (
            <div className="sample-resume-image">
              <img src={sampleImage2} alt="Sample Resume" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Resume;
