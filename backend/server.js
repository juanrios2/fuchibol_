import express from "express";
import cors from "cors";
import { equipos } from "./data.js";
import { calcularTabla } from "./calculos.js";

const app = express();
const PUERTO = 3001;

app.use(cors()); // permite que la página de React consulte esta API
app.use(express.json()); // permite leer el cuerpo JSON de las peticiones

// Los partidos viven en la memoria del servidor (se pierden al apagarlo)
const partidos = [];
let siguienteId = 1;

// Valida los datos de un partido. Devuelve el mensaje de error o null si todo está bien
function validarPartido(cuerpo) {
  const { localId, visitanteId, golesLocal, golesVisitante } = cuerpo ?? {};

  const existe = (id) => equipos.some((equipo) => equipo.id === id);
  if (!existe(localId) || !existe(visitanteId)) {
    return "Selecciona el equipo local y el visitante.";
  }
  if (localId === visitanteId) {
    return "El equipo local y el visitante no pueden ser el mismo.";
  }

  const esMarcadorValido = (numero) => Number.isInteger(numero) && numero >= 0;
  if (!esMarcadorValido(golesLocal) || !esMarcadorValido(golesVisitante)) {
    return "Los marcadores deben ser números enteros iguales o mayores que 0.";
  }

  return null;
}

// GET /api/equipos -> lista de equipos
app.get("/api/equipos", (req, res) => {
  res.json(equipos);
});

// GET /api/partidos -> lista de partidos registrados
app.get("/api/partidos", (req, res) => {
  res.json(partidos);
});

// POST /api/partidos -> registra un partido nuevo
app.post("/api/partidos", (req, res) => {
  const error = validarPartido(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { localId, visitanteId, golesLocal, golesVisitante } = req.body;
  const partido = { id: siguienteId++, localId, visitanteId, golesLocal, golesVisitante };
  partidos.unshift(partido); // el más reciente va primero
  res.status(201).json(partido);
});

// DELETE /api/partidos/:id -> elimina un partido
app.delete("/api/partidos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = partidos.findIndex((partido) => partido.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: "El partido no existe." });
  }

  partidos.splice(indice, 1);
  res.status(204).end();
});

// GET /api/tabla -> tabla de posiciones calculada por el servidor
app.get("/api/tabla", (req, res) => {
  res.json(calcularTabla(equipos, partidos));
});

app.listen(PUERTO, () => {
  console.log(`API lista en http://localhost:${PUERTO}`);
});