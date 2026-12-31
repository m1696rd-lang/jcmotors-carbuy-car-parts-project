import logo from "@/assets/brand/repuestos-universo-cuadro-negro.png.asset.json";
import darkLogo from "@/assets/brand/repuestos-universo-letras-negras.png.asset.json";
import { useTheme } from "next-themes";

const Logo = ({ className }: { className?: string }) => {
  const { resolvedTheme } = useTheme();
  return (
    <img src={resolvedTheme === "dark" ? darkLogo.url : logo.url} alt="Repuestos El Universo – Compromiso y calidad" width={432} height={140} className={className} />
  );
};

export default Logo;
