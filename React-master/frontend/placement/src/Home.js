import React from 'react';
import './styles/Home.css';
import Backimg from './images/back.avif';
import facebook from "./images/facebook-icon.png"
import twitter from "./images/twitter-icon.png"
import linkedin from "./images/linkedin-icon.png"
import byjus from "./images/byjus.png"
import udemy from "./images/udemy.jpg"
import intern from "./images/intern.webp"


const Home = () => {
  return (
    <div className="home-container">
      <div className="image-container">
        <img src={Backimg} alt="Background" className="back" />
        <div className="heading">
          <strong>Placement Beacon       </strong>is here to guide you every step of the way—from preparation to success.
          
        </div>
        
      </div>
      <div className="description-container">
      <h2>Your Gateway to Career Excellence</h2>
      <p>
        Welcome to <span>Placement Beacon</span>, where we guide students in their placement journey. 
        Whether it’s building a professional resume, exploring placement statistics, or preparing for interviews, 
        we’ve got you covered.
      </p>
      <p>
        Learn to craft resumes, understand company hiring trends, and prepare for success with real-world interview 
        experiences. Placement Beacon is your trusted companion for achieving your career dreams.
      </p>

      
    </div>
    

    <div className="footer">
  <div className="footer-content">
    <div className="footer-section contact-details">
      <h3>Contact Us</h3>
      <p><strong>Phone:</strong> +123 456 7890</p>
      <p><strong>Email:</strong> contact@placementbeacon.com</p>
    </div>
    <div className="footer-section sponsors">
      <h3>Our Sponsors</h3>
      <img src={byjus} alt="Sponsor 1" />
      <img src={udemy} alt="Sponsor 2" />
      <img src={intern} alt="Sponsor 3" />
    </div>
    <div className="footer-section social-media">
  <h3>Follow Us</h3>
  <button onClick={() => window.open('https://www.linkedin.com/in/mounica-pulagorla-3a8272276/', '_blank')}>
    <img src={linkedin} alt="LinkedIn" />
  </button>
  <button onClick={() => window.open('https://www.facebook.com/your-profile', '_blank')}>
    <img src={facebook} alt="Facebook" />
  </button>
  <button onClick={() => window.open('https://twitter.com/your-profile', '_blank')}>
    <img src={twitter} alt="Twitter" />
  </button>
</div>

  </div>
  <div className="footer-bottom">
    <p>© {new Date().getFullYear()} Placement Beacon. All Rights Reserved.</p>
    <p>Designed with ❤️ by Placement Beacon Team</p>
  </div>
</div>

    </div>
  );
};

export default Home;
