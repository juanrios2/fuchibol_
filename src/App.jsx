import { useState, useEffect } from "react";
import {
  obtenerEquipos,
  obtenerPartidos,
  obtenerTabla,
  registrarPartido,
  borrarPartido,
} from "./api.js";
import ListaEquipos from "./components/ListaEquipos.jsx";
import FormularioPartido from "./components/FormularioPartido.jsx";
import HistorialPartidos from "./components/HistorialPartidos.jsx";
import TablaPosiciones from "./components/TablaPosiciones.jsx";

// Pide al servidor los partidos y la tabla ya calculada
async function cargarPartidosYTabla() {
  const [partidos, tabla] = await Promise.all([obtenerPartidos(), obtenerTabla()]);
  return { partidos, tabla };
}

function App() {
  // Todo esto viene del servidor (API), no se inventa en el navegador
  const [equipos, setEquipos] = useState([]);
  const [partidos, setPartidos] = useState([]);
  const [tabla, setTabla] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorGlobal, setErrorGlobal] = useState("");

  // Al abrir la página se piden los datos iniciales a la API
  useEffect(() => {
    async function cargarInicial() {
      try {
        const [equiposServidor, datos] = await Promise.all([
          obtenerEquipos(),
          cargarPartidosYTabla(),
        ]);
        setEquipos(equiposServidor);
        setPartidos(datos.partidos);
        setTabla(datos.tabla);
        setErrorGlobal("");
      } catch (error) {
        setErrorGlobal(error.message);
      } finally {
        setCargando(false);
      }
    }
    cargarInicial();
  }, []);

  // Vuelve a pedir partidos y tabla (se usa después de registrar o eliminar)
  const refrescar = async () => {
    const datos = await cargarPartidosYTabla();
    setPartidos(datos.partidos);
    setTabla(datos.tabla);
  };

  // Registra un partido en el servidor. Si el servidor lo rechaza, el error sube al formulario
  const agregarPartido = async (datos) => {
    await registrarPartido(datos);
    await refrescar();
  };

  // Elimina un partido en el servidor y actualiza la pantalla
  const eliminarPartido = async (id) => {
    try {
      await borrarPartido(id);
      await refrescar();
      setErrorGlobal("");
    } catch (error) {
      setErrorGlobal(error.message);
    }
  };

  return (
    <div className="app">
      <header className="encabezado">
        <h1>⚽ Panel de resultados</h1>
        <p className="contador">Partidos registrados: {partidos.length}</p>
      </header>

      {cargando && <p className="sin-datos">Cargando datos del servidor...</p>}

      {errorGlobal && (
        <p className="mensaje-error" role="alert" style={{ marginBottom: 24 }}>
          {errorGlobal}
        </p>
      )}

      <div className="fila-completa">
        <ListaEquipos equipos={equipos} />
      </div>

      <div className="layout">
        <div className="columna">
          <FormularioPartido equipos={equipos} onAgregar={agregarPartido} />
          <HistorialPartidos
            partidos={partidos}
            equipos={equipos}
            onEliminar={eliminarPartido}
          />
        </div>
        <div className="columna">
          <TablaPosiciones tabla={tabla} hayPartidos={partidos.length > 0} />
        </div>
      </div>
    </div>
  );
}

export default App;