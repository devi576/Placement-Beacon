import React, { useState, useEffect } from 'react';
import './styles/Confetti.css'; // Ensure you have the necessary CSS

const Confetti = () => {
  // Sample student data
  const studentsData = [
    { year: '2022', name: 'John Doe', package: 1200000, job: 'Software Engineer', company: 'Google' },
    { year: '2021', name: 'Jane Smith', package: 1500000, job: 'Data Scientist', company: 'Facebook' },
    { year: '2020', name: 'Sam Wilson', package: 800000, job: 'Frontend Developer', company: 'Amazon' },
    { year: '2022', name: 'Tom Lee', package: 1700000, job: 'Backend Developer', company: 'Apple' },
    { year: '2021', name: 'Rachel Green', package: 1300000, job: 'Full Stack Developer', company: 'Microsoft' },
  ];

  // State for the highest package student
  const [highestPackageStudent, setHighestPackageStudent] = useState(null);

  // Find the student with the highest package
  useEffect(() => {
    const topStudent = studentsData.reduce((max, student) => {
      return student.package > max.package ? student : max;
    }, studentsData[0]);
    setHighestPackageStudent(topStudent);
  }, []);

  // Trigger burst effect on page load
  useEffect(() => {
    const container = document.querySelector('.burst-container');
    const interval = setInterval(() => {
      triggerBurst(container);
    }, 2000); // Burst effect interval

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  // Generate random positions for the burst effect
  const generateRandomPosition = () => {
    const randomX = Math.random() * 200 - 100; // Random value between -100 and 100
    const randomY = Math.random() * 200 - 100;
    return { randomX, randomY };
  };

  const triggerBurst = (container) => {
    for (let i = 0; i < 20; i++) {
      const { randomX, randomY } = generateRandomPosition();
      const circle = document.createElement('div');
      circle.classList.add('burst-circle');
      circle.style.setProperty('--random-x', `${randomX}px`);
      circle.style.setProperty('--random-y', `${randomY}px`);
      circle.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`; // Random color
      container.appendChild(circle);

      // Remove circle after animation ends
      setTimeout(() => {
        container.removeChild(circle);
      }, 2000);
    }
  };

  return (
    <div className="burst-container">
      <div className="table-container">
        <h2>Student with the Highest Package</h2>
        {highestPackageStudent ? (
          <table className="student-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Name</th>
                <th>Package</th>
                <th>Job</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{highestPackageStudent.year}</td>
                <td>{highestPackageStudent.name}</td>
                <td>{highestPackageStudent.package}</td>
                <td>{highestPackageStudent.job}</td>
                <td>{highestPackageStudent.company}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>Loading data...</p>
        )}
      </div>
    </div>
  );
};

export default Confetti;
