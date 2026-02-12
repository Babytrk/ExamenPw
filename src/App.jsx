import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css'; // ¡Asegúrate de importar el CSS!
import Buscador from './componentes/Buscador';
import DetalleJuego from './componentes/DetalleJuego';

function App() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pagina, setPagina] = useState(1);
  const [termino, setTermino] = useState('');
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

  const API_KEY = "56f9b580c0544a508be9021e16d5fdd6"; 

  const obtenerJuegos = async (buscar = '', nuevaPagina = 1) => {
    try {
      const url = `https://api.rawg.io/api/games?key=${API_KEY}&page_size=12&page=${nuevaPagina}${buscar ? `&search=${buscar}` : ''}`;
      const respuesta = await axios.get(url);
      
      if (nuevaPagina === 1) {
        setJuegos(respuesta.data.results);
      } else {
        setJuegos((prev) => [...prev, ...respuesta.data.results]);
      }
      setCargando(false);
    } catch (error) {
      console.error("Error:", error);
      setCargando(false);
    }
  };

  useEffect(() => {
    const demora = setTimeout(() => {
      setPagina(1);
      obtenerJuegos(termino, 1);
    }, 500);
    return () => clearTimeout(demora);
  }, [termino]);

  const cargarMas = () => {
    const siguiente = pagina + 1;
    setPagina(siguiente);
    obtenerJuegos(termino, siguiente);
  };

  return (
    <div className="app-container">
      
      <DetalleJuego 
        juego={juegoSeleccionado} 
        alCerrar={() => setJuegoSeleccionado(null)} 
      />

      <header className="app-header">
        <h1 className="app-title">Api videojuegos</h1>
        <Buscador setTerminoBusqueda={setTermino} />
      </header>

      <main className="games-grid">
        {juegos.map((juego) => (
          <div 
            key={juego.id} 
            className="game-card"
            onClick={() => setJuegoSeleccionado(juego)} 
          >
            <img src={juego.background_image} alt={juego.name} />
            <div className="game-info">
              <h3>{juego.name}</h3>
              <div className="game-stats">
                <span className="rating"> {juego.rating}</span>
                <span className="release-date">{juego.released}</span>
              </div>
            </div>
          </div>
        ))}
      </main>

      <div className="load-more-container">
        <button className="btn-load-more" onClick={cargarMas}>
          {cargando ? 'Cargando...' : 'Cargar más juegos'}
        </button>
      </div>
    </div>
  );
}

export default App;