import { useState } from "react";

// Solo dígitos: acepta 0, 1, 2... y rechaza vacíos, negativos y decimales
const ENTERO_NO_NEGATIVO = /^\d+$/;

function FormularioPartido({ equipos, onAgregar }) {
  // Cada campo del formulario es un estado
  const [localId, setLocalId] = useState("");
  const [visitanteId, setVisitanteId] = useState("");
  const [golesLocal, setGolesLocal] = useState("");
  const [golesVisitante, setGolesVisitante] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Evento onSubmit: valida en el navegador y luego envía el partido a la API
  const manejarEnvio = async (e) => {
    e.preventDefault(); // evita que la página se recargue
    setExito("");

    if (localId === "" || visitanteId === "") {
      setError("Selecciona el equipo local y el visitante.");
      return;
    }
    if (localId === visitanteId) {
      setError("El equipo local y el visitante no pueden ser el mismo.");
      return;
    }
    if (!ENTERO_NO_NEGATIVO.test(golesLocal) || !ENTERO_NO_NEGATIVO.test(golesVisitante)) {
      setError("Los marcadores deben ser números enteros iguales o mayores que 0.");
      return;
    }

    try {
      // Si el servidor rechaza el partido, lanza un error que se muestra abajo
      await onAgregar({
        localId: Number(localId),
        visitanteId: Number(visitanteId),
        golesLocal: Number(golesLocal),
        golesVisitante: Number(golesVisitante),
      });
    } catch (errorServidor) {
      setError(errorServidor.message);
      return;
    }

    // Limpia los marcadores y deja los equipos para registrar otro rápido
    setGolesLocal("");
    setGolesVisitante("");
    setError("");
    setExito("Partido registrado correctamente.");
  };

  return (
    <section className="seccion">
      <h2>Registrar partido</h2>
      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <div className="fila-equipos">
          <div className="campo">
            <label htmlFor="local">Equipo local</label>
            <select id="local" value={localId} onChange={(e) => setLocalId(e.target.value)}>
              <option value="">Selecciona...</option>
              {equipos.map((equipo) => (
                <option key={equipo.id} value={equipo.id}>
                  {equipo.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="visitante">Equipo visitante</label>
            <select
              id="visitante"
              value={visitanteId}
              onChange={(e) => setVisitanteId(e.target.value)}
            >
              <option value="">Selecciona...</option>
              {equipos.map((equipo) => (
                <option key={equipo.id} value={equipo.id}>
                  {equipo.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="fila-marcador">
          <div className="campo">
            <label htmlFor="golesLocal">Goles local</label>
            <input
              id="golesLocal"
              type="number"
              min="0"
              step="1"
              value={golesLocal}
              onChange={(e) => setGolesLocal(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="golesVisitante">Goles visitante</label>
            <input
              id="golesVisitante"
              type="number"
              min="0"
              step="1"
              value={golesVisitante}
              onChange={(e) => setGolesVisitante(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <p className="mensaje-error" role="alert">
            {error}
          </p>
        )}
        {exito && <p className="mensaje-ok">{exito}</p>}

        <button type="submit" className="btn">
          Registrar partido
        </button>
      </form>
    </section>
  );
}

export default FormularioPartido;