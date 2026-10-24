# Panel de resultados de fútbol

Esta es una aplicación web hecha con React y Vite para llevar los resultados de un torneo de fútbol,este permite registrar los marcadores de los partidos entre 8 equipos, revisar el historial de resultados y ver la tabla de posiciones, la cual se calcula sola cada vez que se registra o se elimina un partido.

# Cómo ejecutarlo

Para utilizarlo se necesita tener instalado Node.js(https://nodejs.org) (versión 18 o superior), que ya trae `npm`.

1. Descarga el repositorio:

bash
git clone https://github.com/juanrios2/fuchibol_.git


2. Entra a la carpeta del proyecto:

bash
cd fuchibol_


3. Instala las dependencias:

bash
npm install


4. Inicia la aplicación:

bash
npm run dev


5. Abre en el navegador la dirección que aparece en la terminal, normalmente http://localhost:5173.

# Funcionalidades

 Equipos: 8 equipos Junior, Millonarios, Nacional, América, Santa Fe, Cali, Chacaritas FC y Barranquilla FC en tarjetas, cada uno con nombre, escudo propio e identificador único.
Registro de partidos: formulario para elegir el equipo local y el visitante e ingresar el marcador. Este valida que no se elija el mismo equipo en ambos lados y que los goles sean números enteros iguales o mayores que 0.
Historial: muestra todos los partidos con escudos, nombres y marcador. Se puede filtrar por equipo y eliminar cualquier resultado.
 Tabla de posiciones calcula partidos jugados, ganados, empatados y perdidos, goles a favor, goles en contra, diferencia de goles y puntos 3 por victoria, 1 por empate y 0 por derrota. Se ordena por puntos, diferencia de goles y goles a favor.
 Mensajes: avisa cuando todavía no hay partidos registrados o cuando un equipo no tiene partidos.


# Estructura del proyecto


src/
 App.jsx              # Componente principal: estado de los partidos
 main.jsx             # Punto de entrada de React
 data.js              # Lista de equipos
 calculos.js          # Cálculo de la tabla de posiciones
 styles.css           # Estilos de la página
 components/
     Escudo.jsx            # Dibuja el escudo de un equipo
     ListaEquipos.jsx      # Tarjetas de equipos
     FormularioPartido.jsx # Formulario y validaciones
     HistorialPartidos.jsx # Lista de partidos, filtro y eliminar
     TablaPosiciones.jsx   # Tabla de posiciones


# Tecnologías

 React (componentes funcionales y Hooks) y JSX
 Vite
 JavaScript y CSS
 Conceptos usados: `useState`, props, `map()` con `key` única, `filter()`, `reduce()`, `sort()` y los eventos `onClick`, `onChange` y `onSubmit`

## Autor

Juan Ríos