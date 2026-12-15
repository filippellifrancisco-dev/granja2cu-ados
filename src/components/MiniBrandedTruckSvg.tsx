export function MiniBrandedTruckSvg() {
  return (
    <svg
      viewBox="0 0 46 28"
      fill="none"
      className="h-7 w-auto"
      aria-hidden="true"
    >
      {/* Caja refrigerada blanca con borde violeta oscuro */}
      <rect
        x="2"
        y="4"
        width="26"
        height="16"
        rx="3"
        fill="#FFFFFF"
        stroke="#443E62"
        strokeWidth="2"
      />
      {/* Franja verde y sello rojo/amarillo de Granja 2 Cuñados */}
      <rect x="3" y="14" width="24" height="5" fill="#078D39" />
      <circle
        cx="15"
        cy="10"
        r="3.2"
        fill="#DB1D18"
        stroke="#EDD43E"
        strokeWidth="1.2"
      />
      {/* Cabina del camión */}
      <path
        d="M28 9 H36.5 L42 14.5 V20 H28 V9 Z"
        fill="#443E62"
        stroke="#443E62"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Parabrisas */}
      <path d="M31 11 H35.5 L39 14.5 H31 V11 Z" fill="#FAF9F5" />
      {/* Faro amarillo */}
      <rect x="40.5" y="16" width="2.2" height="2.2" rx="1" fill="#EDD43E" />
      {/* Ruedas */}
      <circle
        cx="11"
        cy="22"
        r="3.6"
        fill="#443E62"
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <circle cx="11" cy="22" r="1.2" fill="#EDD43E" />
      <circle
        cx="35"
        cy="22"
        r="3.6"
        fill="#443E62"
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <circle cx="35" cy="22" r="1.2" fill="#EDD43E" />
    </svg>
  );
}
