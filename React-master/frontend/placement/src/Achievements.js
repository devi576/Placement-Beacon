import React, { useState } from 'react';
import axios from 'axios';
import './styles/Achievements.css';

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [newAchievement, setNewAchievement] = useState({ name: '', description: '', year: '' });

  // Fetch data from backend API
  const fetchAchievements = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/achievements');
      setAchievements(response.data);
    } catch (error) {
      console.error('Error fetching achievements:', error);
    }
  };

  // Handle input changes in the form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAchievement({ ...newAchievement, [name]: value });
  };

  // Handle saving the new achievement
  const handleSave = async () => {
    try {
      await axios.post('http://localhost:5000/api/achievements', newAchievement);
      fetchAchievements(); // Refresh achievements list
      setFormVisible(false); // Hide the form after saving
    } catch (error) {
      console.error('Error saving achievement:', error);
    }
  };

  // Handle canceling the form
  const handleCancel = () => {
    setFormVisible(false);
  };

  return (
    <div className="achievements-container">
      <h2>Achievements of Our Students</h2>

      
      {!formVisible && (
        <>
          <button onClick={fetchAchievements}>Retrieve</button>
          <button onClick={() => setFormVisible(true)}>Add Achievement</button>
        </>
      )}

      
      {formVisible ? (
        <div className="form-container">
          <input
            type="text"
            name="name"
            value={newAchievement.name}
            onChange={handleInputChange}
            placeholder=" Name"
          />
          <textarea
            name="description"
            value={newAchievement.description}
            onChange={handleInputChange}
            placeholder="Description"
          />
          <input
            type="text"
            name="year"
            value={newAchievement.year}
            onChange={handleInputChange}
            placeholder="Year"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div className="table-container">
          {/* Display the achievements in a table */}
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {achievements.map((achievement) => (
                <tr key={achievement._id}>
                  <td>{achievement.name}</td>
                  <td>{achievement.description}</td>
                  <td>{achievement.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Achievements;
