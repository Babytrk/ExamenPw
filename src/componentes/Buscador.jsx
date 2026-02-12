import React from 'react';

function Buscador({ setTerminoBusqueda }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <input
        type="text"
        placeholder="Busca un juego (ej: Batman, Mario...)"
        onChange={(e) => setTerminoBusqueda(e.target.value)}
        style={{
          width: '60%',
          padding: '12px 20px',
          borderRadius: '25px',
          border: 'none',
          fontSize: '1.1rem',
          backgroundColor: '#333',
          color: 'white',
          outline: 'none',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}
      />
    </div>
  );
}

export default Buscador;