import React from 'react';

export default function PlantDetailModal({ plant, onClose }) {
  if (!plant) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <h1 className="main-header">{plant.name}</h1>
        
        <div className="body-layout">
          <div className="left-col">
            <img src={plant.image} alt={plant.name} className="plant-img" />
          </div>
          
          <div className="right-col">
            <div className="info-row">
              <span className="info-icon">☀️</span>
              <div>
                <strong className="info-label">Sunlight: </strong>
                <span className="info-val">{plant.sunlight}</span>
              </div>
            </div>

            <div className="info-row">
              <span className="info-icon">💧</span>
              <div>
                <strong className="info-label">Water: </strong>
                <span className="info-val">{plant.water}</span>
              </div>
            </div>

            <div className="info-row">
              <span className="info-icon">🟫</span>
              <div>
                <strong className="info-label">Soil: </strong>
                <span className="info-val">{plant.soil}</span>
              </div>
            </div>

            <div className="info-row">
              <span className="info-icon">🌡️</span>
              <div>
                <strong className="info-label">Temp & Environment: </strong>
                <span className="info-val">{plant.temp}</span>
              </div>
            </div>

            <div className="info-row">
              <span className="info-icon">🌱</span>
              <div>
                <strong className="info-label">Fertilizer: </strong>
                <span className="info-val">{plant.fertilizer}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}