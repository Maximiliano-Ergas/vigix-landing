/**
 * Bandera de Chile como SVG inline.
 * Reemplaza al emoji 🇨🇱, que en Windows y varios navegadores
 * se renderiza como las letras "CL" o no aparece. Esto se ve igual
 * en todos los dispositivos y combina con el resto de iconos.
 */
export default function ChileFlag({
  className = "",
  size = 18,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={(size * 2) / 3}
      viewBox="0 0 30 20"
      role="img"
      aria-label="Chile"
      className={`inline-block rounded-[2px] ${className}`}
    >
      {/* Franja inferior roja */}
      <rect width="30" height="20" fill="#D52B1E" />
      {/* Franja superior blanca */}
      <rect width="30" height="10" fill="#FFFFFF" />
      {/* Cantón azul */}
      <rect width="10" height="10" fill="#0039A6" />
      {/* Estrella blanca */}
      <path
        fill="#FFFFFF"
        d="M5,2 L5.67,4.07 L7.85,4.07 L6.09,5.35 L6.76,7.43 L5,6.15 L3.24,7.43 L3.91,5.35 L2.15,4.07 L4.33,4.07 Z"
      />
    </svg>
  );
}
