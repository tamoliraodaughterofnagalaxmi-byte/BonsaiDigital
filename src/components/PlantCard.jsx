import React from 'react';

export default function PlantCard({ plant, onGetInfo }) {
  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.nickname} className="circle-image" />
      <span className="plant-nickname">{plant.nickname}</span>
      <button className="card-btn" onClick={() => onGetInfo(plant)}>
        Get info
      </button>
    </div>
  );
}