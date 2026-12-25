import React from "react";
import "./styles/NotFound.css";


const NotFound = () => {
  return (
    <div id='main-content-wrapper' className="notfound-container">
      <div className="notfound-content">
        <h1 className="notfound-title">404</h1>
        <p className="notfound-subtitle">Ups... Página no encontrada</p>
        <p className="notfound-text">
          No encontramos esta página. Volvé al inicio o explorá el catálogo de Asa3D.
        </p>
        <a href="/" className="notfound-button">Volver al Inicio</a>
      </div>
    </div>
  );
};

export default NotFound;