import React from 'react';

function DetalleJuego({ juego, alCerrar }) {
  if (!juego) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.85)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }} onClick={alCerrar}>
      <div style={{
        backgroundColor: '#252525',
        width: '100%',
        maxWidth: '800px',
        borderRadius: '20px',
        overflow: 'hidden',
        position: 'relative',
        color: 'white'
      }} onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={alCerrar}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            backgroundColor: '#ff4b2b',
            border: 'none',
            color: 'white',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '20px',
            fontWeight: 'bold'
          }}
        >✕</button>
        
        <img src={juego.background_image} style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
        
        <div style={{ padding: '30px' }}>
          <h2 style={{ fontSize: '2.5rem', margin: '0 0 10px 0' }}>{juego.name}</h2>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <span style={{ color: '#ff4b2b', fontWeight: 'bold' }}>⭐ Puntuación: {juego.rating}</span>
            <span style={{ color: '#888' }}>📅 Lanzamiento: {juego.released}</span>
          </div>
          
          <h4>Géneros:</h4>
          <p>{juego.genres?.map(g => g.name).join(', ')}</p>
          
          <h4>Plataformas:</h4>
          <p>{juego.platforms?.map(p => p.platform.name).join(', ')}</p>

          <div style={{ marginTop: '20px', fontSize: '14px', color: '#bbb' }}>
            <p>ID del juego: {juego.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalleJuego;