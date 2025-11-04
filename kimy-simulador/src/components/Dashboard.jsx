import React, { useState, useEffect } from "react";
import SensorTable from "./SensorTable";
import AlertCard from "./AlertCard";
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const [time, setTime] = useState(new Date());
  const [alerts, setAlerts] = useState([]);
  const [sensors, setSensors] = useState([]);

  // genera datos simulados
  useEffect(() => {
    const generateMockSensors = () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        location: ["Monte Verde", "Cerro Azul", "Valle Sur", "Estación Norte"][i % 4],
        temp: (25 + Math.random() * 40).toFixed(1),
        smoke: (Math.random() * 50).toFixed(0),
        co: (300 + Math.random() * 700).toFixed(0),
      }));

    const updateData = () => {
      setSensors(generateMockSensors());
      const newAlerts = generateMockSensors().filter((s) => s.temp > 50 || s.smoke > 30);
      setAlerts(newAlerts);
      setTime(new Date());
    };

    updateData();
    const interval = setInterval(updateData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h2>🔥 KIMY - Centro de Control</h2>
        <div className="status">
          <span className="dot green"></span> Simulación activa | {time.toLocaleTimeString()}
          <button onClick={onLogout}>Salir</button>
        </div>
      </header>

      <main>
        <section className="map">
          <h3>Mapa de riesgo (simulado)</h3>
          <div className="map-sim">🗺️ Zonas activas: {alerts.length}</div>
        </section>

        <section className="alerts">
          <h3>Alertas activas</h3>
          {alerts.length === 0 ? (
            <p>Sin alertas</p>
          ) : (
            alerts.map((a) => <AlertCard key={a.id} alert={a} />)
          )}
        </section>

        <section className="sensors">
          <h3>Sensores en campo</h3>
          <SensorTable sensors={sensors} />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
