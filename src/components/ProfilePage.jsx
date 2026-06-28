import React, { useState, useEffect } from 'react';
import PlantCard from './PlantCard';
import PlantDetailModal from './PlantDetailModal';

export default function ProfilePage() {
  // --- State Hooks ---
  const [usersList, setUsersList] = useState([]); // Stores all users fetched from API
  const [activeUser, setActiveUser] = useState(null); // Stores the currently selected user profile
  const [activePlant, setActivePlant] = useState(null); // Tracks the plant active in the modal
  const [loading, setLoading] = useState(true); // Tracks loading status

  // ---  FETCH DATA FROM YOUR API ---
  useEffect(() => {
    // Replace this string with your actual API endpoint URL (e.g., 'http://localhost:5000/api/users')
    fetch('---backend api -----')
      .then((response) => response.json())
      .then((data) => {
        setUsersList(data); // Save the complete list of users
        setActiveUser(data[0]); // Set the default profile to the first user in the database
        setLoading(false); // Turn off loading state
      })
      .catch((error) => {
        console.error("Error fetching data from database:", error);
        setLoading(false);
      });
  }, []); // Empty array means this runs exactly once when the page loads

  // Loading Shield to prevent app from crashing while waiting for the network response
  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center', fontSize: '1.2rem' }}>Loading Dashboard Data...</div>;
  }

  // Safety check in case the database returns an empty array
  if (!activeUser) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>No profiles found in the database.</div>;
  }

  return (
    <div className="page-wrapper">
      
      {/*  DYNAMIC PROFILE SWITCHER DROPDOWN */}
      <div className="switch-bar">
        <label style={{ fontWeight: 'bold', color: '#2c3e50', marginRight: '8px' }}>
          Select Active Profile: 
        </label>
        <select 
          className="dropdown"
          value={activeUser.id}
          onChange={(e) => {
            // Find the user object inside the fetched list matching the selected option ID
            const selectedUser = usersList.find(user => user.id === e.target.value);
            setActiveUser(selectedUser);
          }}
        >
          {usersList.map(user => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>

      {/* MAIN DASHBOARD DISPLAY */}
      <div className="canva-dashboard">
        
        <div className="banner">
          <div className="profile-header">
            <img 
              src={activeUser.avatar} 
              alt={activeUser.name} 
              className="avatar-circle" 
            />
            <div className="profile-info">
              <button className="edit-btn">Edit profile</button>
              <h2 className="profile-name">{activeUser.name}</h2>
              <span className="profile-email">{activeUser.email}</span>
            </div>
          </div>
        </div>

        {/* PLANT GRID SHELF SECTION */}
        <div className="shelf-container">
          <div className="plant-grid">
            {/* Loops over the plants coming directly from your database */}
            {activeUser.plants && activeUser.plants.map(plant => (
              <PlantCard 
                key={plant.id} 
                plant={plant} 
                onGetInfo={(selectedPlantData) => setActivePlant(selectedPlantData)} 
              />
            ))}
          </div>
        </div>

      </div>
      {/* MODAL POP-UP */}
      <PlantDetailModal 
        plant={activePlant} 
        onClose={() => setActivePlant(null)} 
      />

    </div>
  );
}