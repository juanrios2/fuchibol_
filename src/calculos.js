// Crea las estadísticas en cero para cada equipo, indexadas por su id
function crearEstadisticasIniciales(equipos) {
  return equipos.reduce((acumulado, equipo) => {
    acumulado[equipo.id] = { equipo, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0 };
    return acumulado;
  }, {});
}

export function calcularTabla(equipos, partidos) {
  // 1. reduce(): recorre todos los partidos y acumula las estadísticas de cada equipo
  const estadisticas = partidos.reduce((acumulado, partido) => {
    const local = acumulado[partido.localId];
    const visitante = acumulado[partido.visitanteId];

    // Partidos jugados
    local.pj += 1;
    visitante.pj += 1;

    // Goles a favor y en contra
    local.gf += partido.golesLocal;
    local.gc += partido.golesVisitante;
    visitante.gf += partido.golesVisitante;
    visitante.gc += partido.golesLocal;

    // Ganados, empatados y perdidos
    if (partido.golesLocal > partido.golesVisitante) {
      local.pg += 1;
      visitante.pp += 1;
    } else if (partido.golesLocal < partido.golesVisitante) {
      visitante.pg += 1;
      local.pp += 1;
    } else {
      local.pe += 1;
      visitante.pe += 1;
    }

    return acumulado;
  }, crearEstadisticasIniciales(equipos));

  // 2. map(): agrega la diferencia de goles y los puntos (3 por victoria, 1 por empate)
  const filas = Object.values(estadisticas).map((fila) => ({
    ...fila,
    dg: fila.gf - fila.gc,
    pts: fila.pg * 3 + fila.pe,
  }));

  // 3. sort(): puntos, luego diferencia de goles, luego goles a favor
  //    (si todo empata, se ordena por nombre para que el orden sea estable)
  return filas.sort(
    (a, b) =>
      b.pts - a.pts ||
      b.dg - a.dg ||
      b.gf - a.gf ||
      a.equipo.nombre.localeCompare(b.equipo.nombre)
  );
}