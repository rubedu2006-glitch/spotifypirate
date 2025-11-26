// Importaciones necesarias para React y estilos
import { useState, useRef } from 'react';
import './App.css';
/* Array de canciones principales con detalles como ID, título, artista, duración y URL de portada */
const canciones = [
  { 
    id: 1, 
    titulo: 'Chill Lofi', 
    artista: 'Ritmos Chill',
    duracion: '2:45',
    portada: 'https://tse2.mm.bing.net/th/id/OIP.BeRXpAjqN-6p41uN_b9j-gHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  { 
    id: 2, 
    titulo: 'Vibras Electro', 
    artista: 'Flujo Eléctrico',
    duracion: '3:20',
    portada: 'https://tse2.mm.bing.net/th/id/OIP.oLKN_qZnCTH9H02lArwbcQHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  { 
    id: 3, 
    titulo: 'Flujo Jazz', 
    artista: 'Trío Jazz Suave',
    duracion: '4:15',
    portada: 'https://tse2.mm.bing.net/th/id/OIP.BeRXpAjqN-6p41uN_b9j-gHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  { 
    id: 4, 
    titulo: 'Enfoque Profundo', 
    artista: 'Ritmos de Estudio',
    duracion: '3:50',
    portada: 'https://tse2.mm.bing.net/th/id/OIP.gHIgPm88_4EyPvpQSlV0LgHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  { 
    id: 5, 
    titulo: 'Olas de Verano', 
    artista: 'Mezcla Tropical',
    duracion: '3:05',
    portada: 'https://tse3.mm.bing.net/th/id/OIP.XgH0Y1RAFx9RT5HDFP_JNAHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  { 
    id: 6, 
    titulo: 'Conducción Nocturna', 
    artista: 'Synthwave',
    duracion: '4:30',
    portada: 'https://tse4.mm.bing.net/th/id/OIP.GxblXT-gpO7oviLFCmciPwHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
  }
];
/* Array de URLs de portadas extraídas de las canciones */
const portadas = canciones.map(c => c.portada);
/* Objeto con datos detallados de artistas, incluyendo álbumes y canciones relacionadas */
const datosArtistas = {
  'Ritmos Chill': {
    albumes: [
      {
        id: 1,
        titulo: 'Sesiones Chill Vol. 1',
        portada: portadas[0],
        canciones: [
          { id: 11, titulo: 'Chill Lofi', artista: 'Ritmos Chill', duracion: '2:45', portada: portadas[0] },
          { id: 12, titulo: 'Modo Relajado', artista: 'Ritmos Chill', duracion: '3:10', portada: portadas[1] },
          { id: 13, titulo: 'Caída de Ritmo', artista: 'Ritmos Chill', duracion: '2:55', portada: portadas[2] }
        ]
      },
      {
        id: 2,
        titulo: 'Noches Lofi',
        portada: portadas[1],
        canciones: [
          { id: 14, titulo: 'Vibras de Medianoche', artista: 'Ritmos Chill', duracion: '4:00', portada: portadas[1] },
          { id: 15, titulo: 'Lluvia Suave', artista: 'Ritmos Chill', duracion: '3:20', portada: portadas[3] }
        ]
      }
    ],
    relacionadas: [
      { id: 21, titulo: 'Olas Calmadas', artista: 'Melodías Relajadas', duracion: '3:15', portada: portadas[4] },
      { id: 22, titulo: 'Escucha Fácil', artista: 'Sonidos Zen', duracion: '2:50', portada: portadas[5] }
    ]
  },
  'Flujo Eléctrico': {
    albumes: [
      {
        id: 1,
        titulo: 'Pulso Electro',
        portada: portadas[1],
        canciones: [
          { id: 23, titulo: 'Vibras Electro', artista: 'Flujo Eléctrico', duracion: '3:20', portada: portadas[1] },
          { id: 24, titulo: 'Luces Neón', artista: 'Flujo Eléctrico', duracion: '3:45', portada: portadas[0] }
        ]
      }
    ],
    relacionadas: [
      { id: 25, titulo: 'Pulso Sintético', artista: 'Ritmos Digitales', duracion: '4:10', portada: portadas[2] }
    ]
  },
  'Trío Jazz Suave': {
    albumes: [{ id: 1, titulo: 'Noches de Jazz', portada: portadas[2], canciones: [{ id: 26, titulo: 'Flujo Jazz', artista: 'Trío Jazz Suave', duracion: '4:15', portada: portadas[2] }] }],
    relacionadas: [{ id: 27, titulo: 'Notas Azules', artista: 'Maestros del Jazz', duracion: '5:00', portada: portadas[3] }]
  },
  'Ritmos de Estudio': {
    albumes: [{ id: 1, titulo: 'Modo Enfoque', portada: portadas[3], canciones: [{ id: 28, titulo: 'Enfoque Profundo', artista: 'Ritmos de Estudio', duracion: '3:50', portada: portadas[3] }] }],
    relacionadas: [{ id: 29, titulo: 'Flujo de Concentración', artista: 'Sonidos Productivos', duracion: '3:30', portada: portadas[4] }]
  },
  'Mezcla Tropical': {
    albumes: [{ id: 1, titulo: 'Ritmos Insulares', portada: portadas[4], canciones: [{ id: 30, titulo: 'Olas de Verano', artista: 'Mezcla Tropical', duracion: '3:05', portada: portadas[4] }] }],
    relacionadas: [{ id: 31, titulo: 'Vibras de Playa', artista: 'Melodías Soleadas', duracion: '2:40', portada: portadas[5] }]
  },
  'Synthwave': {
    albumes: [{ id: 1, titulo: 'Conducción Retro', portada: portadas[5], canciones: [{ id: 32, titulo: 'Conducción Nocturna', artista: 'Synthwave', duracion: '4:30', portada: portadas[5] }] }],
    relacionadas: [{ id: 33, titulo: 'Eco de los 80', artista: 'Sueños de Vapor', duracion: '4:15', portada: portadas[0] }]
  }
};

const portadasArtistas = [
  { nombre: 'Conjunto Primavera', portadas: portadas },
  { nombre: 'Manuel Mijares', portadas: portadas },
  { nombre: 'Daddy Yankee', portadas: portadas },
  { nombre: '50 Cent', portadas: portadas },
  { nombre: 'Snoop Dogg', portadas: portadas },
  { nombre: 'Harry Styles', portadas: portadas }
];
/* Componente principal App: maneja estado de login, reproducción y navegación */

function App() {
  /* Estados para login, canción actual, reproducción, menú y referencia al audio */
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [canciónActual, setCanciónActual] = useState(null);
  const [canciónSeleccionada, setCanciónSeleccionada] = useState(null);
  const [artistaActual, setArtistaActual] = useState(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [menúActivo, setMenúActivo] = useState('Inicio');
  const audioRef = useRef(null);
/* Función para manejar registro de usuario */
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:3001/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        setIsLoggedIn(true);
      } else {
        setError(data.error);
      }
    } catch (e) {
      setError('Error de conexión - asegúrate de que el servidor esté en funcionamiento');
    }
  };
  /* Función para manejar login de usuario vía API */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:3001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        setIsLoggedIn(true);
      } else {
        setError(data.error);
      }
    } catch (e) {
      setError('Error de conexión - asegúrate de que el servidor esté en funcionamiento');
    }
  };
  /*condicional: formulario de login si no está autenticado */
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <form className="login-form">
          <h1>Verso Suave</h1>
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" onClick={handleRegister}>Register</button>
          <button type="button" onClick={handleLogin}>Login</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      </div>
    );
  }
  /* Función para reproducir una canción seleccionada */
  const reproducir = (canción) => {
    setCanciónActual(canción);
    setReproduciendo(true);
  };
  /* Función para ver detalles de un artista basado en la canción */
  const verArtista = (canción) => {
    setArtistaActual(canción.artista);
  };
  /* Función para alternar estado de reproducción */
  const alternarReproducción = () => {
    setReproduciendo(!reproduciendo);
  };
  /* Función para seleccionar un álbum de artista */
  const seleccionarÁlbum = (artista) => {
    setCanciónSeleccionada(artista);
  };
  /* Función para volver a la vista inicial */
  const volverAlInicio = () => {
    setArtistaActual(null);
  };
  /* Obtención de datos del artista actual si existe */

  const datosArtistaActual = artistaActual ? datosArtistas[artistaActual] : null;

  return (
    <div className="interfaz-spotify">
      {/* Sidebar: navegación y biblioteca de canciones */}
      <aside className="sidebar">
        <div className="logo-spotify">
          <strong style={{color: '#1db954', fontSize: '24px'}}>Verso Suave</strong>
        </div>
        
        <nav>
          <a className={`menu-item ${menúActivo === 'Inicio' ? 'active' : ''}`} 
             onClick={() => { setMenúActivo('Inicio'); volverAlInicio(); }}>
            <span>🏠</span> Inicio
          </a>
          <a className={`menu-item ${menúActivo === 'Buscar' ? 'active' : ''}`}
             onClick={() => setMenúActivo('Buscar')}>
            <span>🔍</span> Buscar
          </a>
        </nav>

        <div className="biblioteca">
          <div className="biblioteca-header">
            <span>📚</span>
            <span>Tu biblioteca</span>
          </div>
          
          <div className="lista-reproduccion">
            <ul>
              {canciones.map((canción) => (
                <li 
                  key={canción.id}
                  className={canciónActual?.id === canción.id ? 'activa' : ''}
                  onClick={() => verArtista(canción)}
                >
                  {canción.titulo}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
      {/* navegación y menú de usuario */}
      <header className="header">
        <div className="navegacion">
          <button className="btn-navegacion">‹</button>
          <button className="btn-navegacion">›</button>
        </div>
        
        <div className="user-menu">
          <div className="avatar">U</div>
          <span>{username}</span>
          <span>⌄</span>
        </div>
      </header>

      <main className="main-content">
        {/* Contenido principal: vista por artista o página de inicio */}
        {artistaActual ? (
          <div>
            <div className="welcome-banner">
              <button onClick={volverAlInicio} style={{background: 'none', border: 'none', color: '#b3b3b3', fontSize: '24px', cursor: 'pointer'}}>‹</button>
              <h1>{artistaActual}</h1>
            </div>

            <h2 style={{color: 'white', marginBottom: '20px'}}>Álbumes</h2>
            <div className="grid-canciones">
              {datosArtistaActual.albumes.map((álbum) => (
                <div key={álbum.id} className="tarjeta-cancion">
                  <div className="portada-cancion">
                    <img src={álbum.portada} alt={álbum.titulo} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px'}} />
                    <button className="play-button" onClick={() => reproducir(álbum.canciones[0])}>▶</button>
                  </div>
                  <div className="info-cancion">
                    <h3>{álbum.titulo}</h3>
                    <p>{álbum.canciones.length} canciones</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{color: 'white', margin: '30px 0 20px'}}>Canciones</h2>
            <div className="lista-reproduccion">
              <ul>
                {datosArtistaActual.albumes.flatMap(álbum => álbum.canciones).map((canción) => (
                  <li key={canción.id} onClick={() => reproducir(canción)}>
                    {canción.titulo} - {canción.duracion}
                  </li>
                ))}
              </ul>
            </div>

            <h2 style={{color: 'white', margin: '30px 0 20px'}}>Canciones relacionadas</h2>
            <div className="grid-canciones">
              {datosArtistaActual.relacionadas.map((canción) => (
                <div key={canción.id} className="tarjeta-cancion" onClick={() => reproducir(canción)}>
                  <div className="portada-cancion">
                    <img src={canción.portada} alt={canción.titulo} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px'}} />
                    <button className="play-button">▶</button>
                  </div>
                  <div className="info-cancion">
                    <h3>{canción.titulo}</h3>
                    <p>{canción.artista}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <> {/* Vista de inicio: banner de bienvenida, grid de canciones y carrusel de artistas */}
            <div className="welcome-banner"></div>
            <div className="welcome-banner">
              <h1>Buenas tardes, {username}</h1>
            </div>

            <div className="grid-canciones">
              {canciones.map((canción) => (
                <div 
                  key={canción.id} 
                  className="tarjeta-cancion"
                  onClick={() => verArtista(canción)}
                >
                  <div className="portada-cancion">
                    <img src={canción.portada} alt={canción.titulo} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px'}} />
                    <button className="play-button">▶</button>
                  </div>
                  <div className="info-cancion">
                    <h3>{canción.titulo}</h3>
                    <p>{canción.artista}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{color: 'white', margin: '30px 0 20px'}}>Artistas populares</h2>
            <div className="carrusel-fotos">
              {portadasArtistas.map((artista, índice) => (
                <span key={índice} className="cancion-item" onClick={() => seleccionarÁlbum(artista)}>
                  {artista.nombre}
                </span>
              ))}
            </div>
            
            {canciónSeleccionada && (
              <div className="fotos-canciones">
                {canciónSeleccionada.portadas.slice(0, 6).map((portada, índice) => (
                  <img key={índice} src={portada} alt="Portada de Álbum" style={{width: '56px', height: '56px', borderRadius: '4px'}} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* reproductor de música con info, controles y volumen */}
      <footer className="reproductor">
        <div className="info-reproduccion">
          {canciónActual && (
            <>
              <div style={{width: '56px', height: '56px', borderRadius: '4px', overflow: 'hidden'}}>
                <img src={canciónActual.portada} alt={canciónActual.titulo} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              <div className="detalles-cancion">
                <h4>{canciónActual.titulo}</h4>
                <p>{canciónActual.artista}</p>
              </div>
            </>
          )}
        </div>

        <div className="controles-principales">
          <div className="controles-botones">
            <button className="btn-control">🔀</button>
            <button className="btn-control">⏮</button>
            <button className="btn-play" onClick={alternarReproducción}>
              {reproduciendo ? '⏸' : '▶'}
            </button>
            <button className="btn-control">⏭</button>
            <button className="btn-control">🔄</button>
          </div>
          
          <div className="barra-progreso">
            <span className="tiempo">0:00</span>
            <div className="barra">
              <div className="progreso"></div>
            </div>
            <span className="tiempo">{canciónActual?.duracion || '0:00'}</span>
          </div>
        </div>

        <div className="controles-extra">
          <button className="btn-control">🎵</button>
          <button className="btn-control">💻</button>
          <div className="control-volumen">
            <button className="btn-control">🔊</button>
            <div className="barra-volumen">
              <div className="volumen-progreso"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;