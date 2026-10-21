import { useState } from "react";
import Escudo from "./Escudo.jsx";

function HistorialPartidos({ partidos, equipos, onEliminar }) {
  // Estado del filtro: "" significa "todos los equipos"
  const [equipoFiltro, setEquipoFiltro] = useState("");

  // Busca un equipo por su id para mostrar su nombre y su escudo
  const buscarEquipo = (id) => equipos.find((equipo) => equipo.id === id);

  // filter(): deja solo los partidos donde juega el equipo elegido (como local o visitante)
  const partidosFiltrados = partidos.filter(
    (partido) =>
      equipoFiltro === "" ||
      partido.localId === Number(equipoFiltro) ||
      partido.visitanteId === Number(equipoFiltro)
  );

  return (
    <section className="seccion">
      <h2>Historial de resultados</h2>

      <div className="barra-filtro">
        <label htmlFor="filtro-equipo">Filtrar por equipo</label>
        <select
          id="filtro-equipo"
          value={equipoFiltro}
          onChange={(e) => setEquipoFiltro(e.target.value)}
        >
          <option value="">Todos los equipos</option>
          {equipos.map((equipo) => (
            <option key={equipo.id} value={equipo.id}>
              {equipo.nombre}
            </option>
          ))}
        </select>
      </div>

      {partidos.length === 0 ? (
        <p className="sin-datos">
          Aún no hay partidos registrados. Registra el primero con el formulario.
        </p>
      ) : partidosFiltrados.length === 0 ? (
        <p className="sin-datos">Este equipo todavía no tiene partidos registrados.</p>
      ) : (
        <ul className="lista-partidos">
          {partidosFiltrados.map((partido) => {
            const local = buscarEquipo(partido.localId);
            const visitante = buscarEquipo(partido.visitanteId);

            return (
              <li className="partido" key={partido.id}>
                <div className="lado lado-local">
                  <span className="lado-nombre">{local.nombre}</span>
                  <Escudo escudo={local.escudo} nombre={local.nombre} tamano={36} />
                </div>

                <div className="marcador">
                  {partido.golesLocal} - {partido.golesVisitante}
                </div>

                <div className="lado lado-visitante">
                  <Escudo escudo={visitante.escudo} nombre={visitante.nombre} tamano={36} />
                  <span className="lado-nombre">{visitante.nombre}</span>
                </div>

                <button className="btn-eliminar" onClick={() => onEliminar(partido.id)}>
                  Eliminar
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default HistorialPartidos;