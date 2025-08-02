import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import RegisterForm from './RegisterForm';
import LoginForm from './LoginForm';
import Navbar from './Navbar';
import Home from './Home';
import Insights from './Insights';
import EditStudent from './EditStudent';
import Resume from './Resume';
import EditTemplate from './EditTemplate';
import Prepzone from './Prepzone';
import Achievements from './Achievements';
import Profile from './Profile';
import Confetti from './Confetti';
import NewComponent from './NewComponent';


function App() {
  return (
    <Router>
      <Routes>
        {/* Default route for the website */}
        <Route path="/" element={<Navigate to="/register" replace />} />

        {/* Auth Routes */}
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<LoginForm />} />

        {/* Main App with Navbar */}
        
        <Route path="/navbar" element={<Navbar />}>

          {/* Child Routes under Navbar */}
          <Route index element={<Home />} /> {/* Default when /navbar is accessed */}
          <Route path="home" element={<Home />} />
          <Route path="insight" element={<Insights />} />
          <Route path="resume" element={<Resume/>}/>
          <Route path="edittemplate" element={<EditTemplate/>}/>
          
          
          <Route path="edit/:id" element={<EditStudent />} />
          <Route path="prepzone" element={<Prepzone/>}/>
          <Route path="achievements" element={<Achievements/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="newComponent" element={<NewComponent/>}/>
           
          
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
