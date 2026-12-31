import logo from "@/assets/brand/repuestos-universo-cuadro-negro.png.asset.json";

/** El logo de cuadro negro se usa en modo claro y oscuro. */
const Logo = ({ className }: { className?: string }) => (
  <img src={logo.url} alt="Repuestos El Universo – Compromiso y calidad" width={432} height={140} className={className} />
);

export default Logo;
