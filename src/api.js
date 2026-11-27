// Funciones que hablan con la API del backend usando fetch
const API = "http://localhost:3001/api";

async function pedir(ruta, opciones) {
  let respuesta;
  try {
    respuesta = await fetch(`${API}${ruta}`, opciones);
  } catch {
    throw new Error("No se pudo conectar con el servidor. Revisa que la API esté encendida.");
  }

  // Si el servidor responde con error (400, 404...), usamos su mensaje
  if (!respuesta.ok) {
    let mensaje = "Ocurrió un error en el servidor.";
    try {
      const datos = await respuesta.json();
      if (datos.error) mensaje = datos.error;
    } catch {
      // la respuesta no traía mensaje
    }
    throw new Error(mensaje);
  }

  // 204 significa "sin contenido" (lo que devuelve DELETE)
  return respuesta.status === 204 ? null : respuesta.json();
}

export const obtenerEquipos = () => pedir("/equipos");
export const obtenerPartidos = () => pedir("/partidos");
export const obtenerTabla = () => pedir("/tabla");

export const registrarPartido = (partido) =>
  pedir("/partidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partido),
  });

export const borrarPartido = (id) => pedir(`/partidos/${id}`, { method: "DELETE" });