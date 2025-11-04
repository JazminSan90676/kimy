import React from "react";
import "./AlertCard.css";

function AlertCard({ alert }) {
  return (
    <div className="alert-card">
      <h4>🚨 Alerta #{alert.id} - {alert.location}</h4>
      <p><strong>Temperatura:</strong> {alert.temp} °C</p>
      <p><strong>Humo:</strong> {alert.smoke} ppm</p>
      <p><strong>CO:</strong> {alert.co} ppm</p>
      <p><strong>Nivel de riesgo:</strong> 🔴 Alto</p>
    </div>
  );
}

export default AlertCard;
