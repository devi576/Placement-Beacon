import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/Insights.css'; // Import the CSS file

const Insights = () => {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1); 
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/students?page=${currentPage}&query=${searchQuery}`)
      .then(response => response.json())
      .then(data => {
        setStudents(data.students);
        setTotalPages(data.totalPages); 
      })
      .catch(error => console.error('Error fetching students:', error));
  }, [searchQuery, currentPage]);
  
  const handleEdit = (id) => {
    navigate(`/navbar/edit/${id}`);
  };

  const handleDelete = async (id) => {
    const confirmation = window.confirm('Are you sure you want to delete this student?');
    if (confirmation) {
      try {
        const response = await fetch(`http://localhost:5000/api/students/${id}`, {
          method: 'DELETE',
        });
  
        if (response.ok) {
          
          setStudents(prevStudents => prevStudents.filter(student => student._id !== id));
          alert('Student deleted successfully');
        } else {
          
          const data = await response.json();
          alert(`Error: ${data.message}`);
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('An error occurred while deleting the student');
      }
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1); 
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  return (
    <div className="insights-container">
      <h1 className="insights-header">See the success stories of our students who have been placed in top companies. Your future is bright—keep striving!<br></br>"Student Success Stories: Pathways to Prosperity"</h1>
      
      <div className="search-bar-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, company, job role, or package"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="search-button">Search</button>
      </div>

      <table className="table-container">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Job Role</th>
            <th>Package</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.company}</td>
              <td>{student.jobRole}</td>
              <td>{student.package}</td>
              <td>
              <td>
  <div className="button-container">
    <button className="edit-button" onClick={() => handleEdit(student._id)}>
      Edit
    </button>
    <button className="delete-button" onClick={() => handleDelete(student._id)}>
      Delete
    </button>
  </div>
</td>

              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <div className="pagination">
        <button
          className="pagination-button"
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>{`Page ${currentPage} of ${totalPages}`}</span>
        <button
          className="pagination-button"
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Insights;
