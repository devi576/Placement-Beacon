import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./styles/EditStudent.css"

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    name: '',
    company: '',
    jobRole: '',
    package: ''
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/students/${id}`)
      .then(response => response.json())
      .then(data => setStudent(data))
      .catch(error => console.error('Error fetching student:', error));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/api/students/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    })
      .then((response) => {
        if (response.ok) {
          navigate('/navbar/insight'); // Navigate to Insights page
        } else {
          console.error('Error updating student');
        }
      })
      .catch((error) => console.error('Error:', error));
  };

  const handleCancel = () => {
    navigate('/navbar/insight');
  };

  return (
    <div className="editstudent-container">
      <h1 className="editstudent-title">Edit Student</h1>
      <form className="editstudent-form" onSubmit={handleSave}>
        <label className="editstudent-label">
          Name:
          <input
            type="text"
            name="name"
            className="editstudent-input"
            value={student.name}
            onChange={handleChange}
          />
        </label>
        <label className="editstudent-label">
          Company:
          <input
            type="text"
            name="company"
            className="editstudent-input"
            value={student.company}
            onChange={handleChange}
          />
        </label>
        <label className="editstudent-label">
          Job Role:
          <input
            type="text"
            name="jobRole"
            className="editstudent-input"
            value={student.jobRole}
            onChange={handleChange}
          />
        </label>
        <label className="editstudent-label">
          Package:
          <input
            type="text"
            name="package"
            className="editstudent-input"
            value={student.package}
            onChange={handleChange}
          />
        </label>
        <button type="submit" className="editstudent-button editstudent-save-button">Save</button>
        <button type="button" className="editstudent-button editstudent-cancel-button" onClick={handleCancel}>Cancel</button>
      </form>
    </div>
  );
};

export default EditStudent;
