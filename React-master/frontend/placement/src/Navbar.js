import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./styles/Navbar.css";

const Navbar = () => {
  const [sidenavOpen, setSidenavOpen] = useState(false);

  const toggleSidenav = () => {
    setSidenavOpen(!sidenavOpen);
  };

  const closeSidenav = () => {
    setSidenavOpen(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="left">
          {!sidenavOpen && (
            <div className="hamburger" onClick={toggleSidenav}>
              &#9776;
            </div>
          )}
          
        </div>
        <div className="logo">Placement Beacon</div>
      </nav>

      <div className={`sidenav ${sidenavOpen ? "open" : ""}`}>
        <div className="close-btn" onClick={closeSidenav}>
          &times;
        </div>
        <Link to="home" onClick={closeSidenav}>
          Home
        </Link>
        <Link to="insight" onClick={closeSidenav}>
          Insights
        </Link>
        <Link to="prepzone" onClick={closeSidenav}>
          PrepZone
        </Link>
        <Link to="resume" onClick={closeSidenav}>
          Resume
        </Link>
        <Link to="achievements" onClick={closeSidenav}>
          Achievements
        </Link>
        <Link to="profile" onClick={closeSidenav}>
          Profile
        </Link>
        <Link to="newcomponent" onClick={closeSidenav}>
          NewComponent
        </Link>
        
      </div>

     
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default Navbar;
