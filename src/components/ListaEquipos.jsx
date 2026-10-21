import Escudo from "./Escudo.jsx";

// Muestra los equipos en tarjetas. Usa map() con una key única (el id del equipo).
function ListaEquipos({ equipos }) {
  return (
    <section className="seccion">
      <h2>Equipos</h2>
      <div className="equipos-grid">
        {equipos.map((equipo) => (
          <article className="equipo-card" key={equipo.id}>
            <Escudo escudo={equipo.escudo} nombre={equipo.nombre} tamano={64} />
            <h3>{equipo.nombre}</h3>
            <p className="equipo-id">ID: {equipo.id}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ListaEquipos;