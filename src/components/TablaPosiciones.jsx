import Escudo from "./Escudo.jsx";

function TablaPosiciones({ tabla, hayPartidos }) {
  return (
    <section className="seccion">
      <h2>Tabla de posiciones</h2>

      {!hayPartidos && (
        <p className="sin-datos">
          No hay partidos registrados todavía. La tabla se actualizará cuando registres el primero.
        </p>
      )}

      <div className="tabla-contenedor" style={{ marginTop: hayPartidos ? 0 : 14 }}>
        <table className="tabla">
          <thead>
            <tr>
              <th>#</th>
              <th className="col-equipo">Equipo</th>
              <th title="Partidos jugados">PJ</th>
              <th title="Partidos ganados">PG</th>
              <th title="Partidos empatados">PE</th>
              <th title="Partidos perdidos">PP</th>
              <th title="Goles a favor">GF</th>
              <th title="Goles en contra">GC</th>
              <th title="Diferencia de goles">DG</th>
              <th title="Puntos">PTS</th>
            </tr>
          </thead>
          <tbody>
            {tabla.map((fila, indice) => (
              <tr key={fila.equipo.id} className={hayPartidos && indice === 0 ? "lider" : ""}>
                <td>{indice + 1}</td>
                <td className="col-equipo">
                  <div className="celda-equipo">
                    <Escudo escudo={fila.equipo.escudo} nombre={fila.equipo.nombre} tamano={26} />
                    <span>{fila.equipo.nombre}</span>
                  </div>
                </td>
                <td>{fila.pj}</td>
                <td>{fila.pg}</td>
                <td>{fila.pe}</td>
                <td>{fila.pp}</td>
                <td>{fila.gf}</td>
                <td>{fila.gc}</td>
                <td className={fila.dg > 0 ? "dg-positiva" : fila.dg < 0 ? "dg-negativa" : ""}>
                  {fila.dg > 0 ? `+${fila.dg}` : fila.dg}
                </td>
                <td className="puntos">{fila.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="leyenda">
        PJ: jugados · PG: ganados · PE: empatados · PP: perdidos · GF: goles a favor · GC: goles
        en contra · DG: diferencia de goles · PTS: puntos. Orden: puntos, diferencia de goles y
        goles a favor.
      </p>
    </section>
  );
}

export default TablaPosiciones;