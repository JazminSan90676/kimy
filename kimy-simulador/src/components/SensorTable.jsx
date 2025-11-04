import React from "react";
import "./SensorTable.css";

function SensorTable({ sensors }) {
  return (
    <table className="sensor-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Ubicación</th>
          <th>Temp (°C)</th>
          <th>Humo (ppm)</th>
          <th>CO (ppm)</th>
          <th>Riesgo</th>
        </tr>
      </thead>
      <tbody>
        {sensors.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.location}</td>
            <td>{s.temp}</td>
            <td>{s.smoke}</td>
            <td>{s.co}</td>
            <td>
              {s.temp > 50 || s.smoke > 30 ? (
                <span className="high">ALTO 🔥</span>
              ) : s.temp > 40 ? (
                <span className="med">MEDIO ⚠️</span>
              ) : (
                <span className="low">BAJO ✅</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default SensorTable;
