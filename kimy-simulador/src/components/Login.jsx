import React from "react";
import "./Login.css";

function Login({ onLogin }) {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🔥 KIMY</h1>
        <p>Detección y alerta temprana de incendios</p>
        <input type="text" placeholder="Usuario o email" />
        <input type="password" placeholder="Contraseña" />
        <button onClick={onLogin}>Entrar (Simulación)</button>
      </div>
    </div>
  );
}

export default Login;
