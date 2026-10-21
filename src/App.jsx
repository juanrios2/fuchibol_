import { useState } from "react";
import equipos from "./data.js";
import { calcularTabla } from "./calculos.js";
import ListaEquipos from "./components/ListaEquipos.jsx";
import FormularioPartido from "./components/FormularioPartido.jsx";
import HistorialPartidos from "./components/HistorialPartidos.jsx";
import TablaPosiciones from "./components/TablaPosiciones.jsx";

function App() {
  // Partidos registrados (en memoria, sin backend)
  const [partidos, setPartidos] = useState([]);

  // Agrega un partido nuevo al inicio de la lista
  const agregarPartido = (datos) => {
    setPartidos((actuales) => [{ id: Date.now(), ...datos }, ...actuales]);
  };

  // Elimina un partido: filter() deja todos menos el que tiene ese id
  const eliminarPartido = (id) => {
    setPartidos((actuales) => actuales.filter((partido) => partido.id !== id));
  };

  // La tabla no se guarda: se calcula a partir de los partidos en cada render,
  // por eso se actualiza sola al registrar o eliminar
  const tabla = calcularTabla(equipos, partidos);

  return (
    <div className="app">
      <header className="encabezado">
        <h1>⚽ Panel de resultados</h1>
        <p className="contador">Partidos registrados: {partidos.length}</p>
      </header>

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