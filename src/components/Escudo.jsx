import { useId } from "react";

// Dibuja un escudo en SVG a partir de la sigla y dos colores.
function Escudo({ escudo, tamano = 64, nombre = "" }) {
  const { sigla, color1, color2 } = escudo;
  // id único para que cada degradado no choque con los de otros escudos
  const id = useId().replace(/:/g, "");

  return (
    <svg
      width={tamano}
      height={tamano * 1.17}
      viewBox="0 0 120 140"
      role="img"
      aria-label={`Escudo de ${nombre}`}
      className="escudo"
    >
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color1} />
          <stop offset="1" stopColor={color2} />
        </linearGradient>
      </defs>
      <path
        d="M60 6 L110 24 V70 C110 104 86 126 60 136 C34 126 10 104 10 70 V24 Z"
        fill={`url(#g-${id})`}
        stroke="#9cdcfe"
        strokeWidth="3"
      />
      <path
        d="M60 16 L101 30 V70 C101 98 82 116 60 126 C38 116 19 98 19 70 V30 Z"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".35"
        strokeWidth="1.5"
      />
      <path d="M19 62 L101 44 V58 L19 76 Z" fill="#ffffff" fillOpacity=".14" />
      <circle cx="60" cy="36" r="5" fill="#9cdcfe" />
      <text
        x="60"
        y="88"
        fontSize="30"
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
        fill="#ffffff"
        textAnchor="middle"
      >
        {sigla}
      </text>
    </svg>
  );
}

export default Escudo;