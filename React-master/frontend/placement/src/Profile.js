import React, { useState, useEffect } from 'react';
import './styles/Profile.css'; 

const Profile = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [profilePic, setProfilePic] = useState('');

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem('userDetails'));
    if (userDetails) {
      setUsername(userDetails.username);
      setEmail(userDetails.email);
      setBio(userDetails.bio || 'No bio available');
      setProfilePic(userDetails.profilePic || '');
    }
  }, []);

  const handleSave = () => {
    const updatedDetails = { username, email, bio, profilePic };
    localStorage.setItem('userDetails', JSON.stringify(updatedDetails));
    setIsEditing(false);
  };

  const handlePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    document.getElementById('profilePicInput').click();
  };

  return (
    <div className='profile-container'>
      <h2>Profile</h2>
      <div className='profile-icon' onClick={triggerFileInput}>
        <img 
          src={profilePic || 'https://via.placeholder.com/150'} 
          alt='Profile Icon'
          className='profile-image'
        />
        <input 
          type='file' 
          id='profilePicInput' 
          accept='image/*' 
          onChange={handlePictureUpload} 
          style={{ display: 'none' }}
        />
      </div>
      {isEditing ? (
        <div className='profile-edit-form'>
          <div className='profile-input-group'>
            <label htmlFor='username'>Username:</label>
            <input 
              type='text' 
              id='username' 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </div>
          <div className='profile-input-group'>
            <label htmlFor='email'>Email:</label>
            <input 
              type='email' 
              id='email' 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className='profile-input-group'>
            <label htmlFor='bio'>Bio:</label>
            <textarea 
              id='bio' 
              value={bio} 
              onChange={(e) => setBio(e.target.value)} 
            />
          </div>
          <button onClick={handleSave} className='profile-save-btn'>Save</button>
          <button onClick={() => setIsEditing(false)} className='profile-cancel-btn'>Cancel</button>
        </div>
      ) : (
        <div className='profile-details'>
          <p><strong>Username:</strong> {username}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Bio:</strong> {bio}</p>
          <button onClick={() => setIsEditing(true)} className='profile-edit-btn'>Edit Profile</button>
        </div>
      )}
    </div>
  );
};

export default Profile;
