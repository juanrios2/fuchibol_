# Panel de resultados de fútbol

Aplicación web para llevar los resultados de un torneo de fútbol aficionado. Permite registrar partidos entre 8 equipos, ver el historial de resultados y consultar la tabla de posiciones, que se actualiza sola cuando se registra o se elimina un partido.

El proyecto tiene dos partes:

- **Frontend:** hecho con React y Vite. Muestra los datos y envía las acciones del usuario.
- **Backend (API):** hecho con Node.js y Express. Guarda los equipos y los partidos en la memoria del servidor (no usa base de datos) y calcula la tabla de posiciones.

## Cómo ejecutarlo

Necesitas tener instalado [Node.js](https://nodejs.org) (versión 18 o superior), que ya trae `npm`. El proyecto necesita **dos terminales abiertas a la vez**: una para la API y otra para la página.

1. Descarga el repositorio y entra a la carpeta:

```bash
git clone https://github.com/juanrios2/fuchibol_.git
cd fuchibol_
```

2. Instala las dependencias del frontend:

```bash
npm install
```

3. Instala las dependencias del backend:

```bash
cd backend
npm install
```

4. **Terminal 1:** inicia la API (desde la carpeta `backend`). Debe aparecer `API lista en http://localhost:3001`:

```bash
npm run dev
```

5. **Terminal 2:** abre otra terminal en la carpeta principal `fuchibol_` (no en `backend`) e inicia la página:

```bash
npm run dev
```

6. Abre en el navegador `http://localhost:5173`.

Si la API no está encendida, la página muestra un mensaje de error rojo avisando que no pudo conectarse al servidor.

## Funcionalidades

- **Equipos:** 8 equipos (Junior, Millonarios, Nacional, América, Santa Fe, Cali, Chacaritas FC y Barranquilla FC), cada uno con nombre, escudo propio e identificador único.
- **Registro de partidos:** formulario para elegir el equipo local y el visitante e ingresar el marcador. Valida que no se elija el mismo equipo en ambos lados y que los goles sean números enteros iguales o mayores que 0. La validación se hace en la página y también en el servidor.
- **Historial:** muestra los partidos con escudos, nombres y marcador. Se puede filtrar por equipo y eliminar un resultado.
- **Tabla de posiciones:** calculada por el servidor. Incluye partidos jugados, ganados, empatados y perdidos, goles a favor, goles en contra, diferencia de goles y puntos (3 por victoria, 1 por empate y 0 por derrota). Se ordena por puntos, diferencia de goles y goles a favor.
- **Mensajes** cuando no hay partidos registrados.
- **Diseño adaptable** a computador y celular.

## API

La API corre en `http://localhost:3001`.

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/equipos` | Lista los equipos |
| GET | `/api/partidos` | Lista los partidos registrados |
| POST | `/api/partidos` | Registra un partido. Cuerpo JSON: `localId`, `visitanteId`, `golesLocal`, `golesVisitante` |
| DELETE | `/api/partidos/:id` | Elimina un partido |
| GET | `/api/tabla` | Devuelve la tabla de posiciones calculada |

Si el partido no es válido, la API responde con error `400` y un mensaje en el campo `error`. Si se intenta eliminar un partido que no existe, responde `404`.

Los datos se guardan en la memoria del servidor: si se apaga o se reinicia la API, los partidos registrados se pierden.

## Estructura del proyecto

```
fuchibol_/
├── backend/
│   ├── server.js        # API con Express y sus rutas
│   ├── data.js          # Lista de equipos
│   └── calculos.js      # Cálculo de la tabla de posiciones
└── src/                 # Frontend
    ├── App.jsx          # Componente principal: pide los datos a la API
    ├── api.js           # Funciones fetch hacia la API
    ├── main.jsx         # Punto de entrada de React
    ├── styles.css       # Estilos de la página
    └── components/
        ├── Escudo.jsx            # Dibuja el escudo de un equipo
        ├── ListaEquipos.jsx      # Tarjetas de equipos
        ├── FormularioPartido.jsx # Formulario y validaciones
        ├── HistorialPartidos.jsx # Lista de partidos, filtro y eliminar
        └── TablaPosiciones.jsx   # Tabla de posiciones
```

## Tecnologías

- Frontend: React (componentes funcionales y Hooks), Vite, JavaScript y CSS
- Backend: Node.js y Express
- Conceptos usados: `useState`, `useEffect`, `fetch`, props, `map()`, `filter()`, `reduce()`, `sort()` y los eventos `onClick`, `onChange` y `onSubmit`

## Autor

Juan Ríos