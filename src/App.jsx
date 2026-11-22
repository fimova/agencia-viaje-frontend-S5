import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Encabezado from "./components/Encabezado.jsx";
import PieDePagina from "./components/PieDePagina.jsx";
import Destinos from "./pages/Destinos.jsx";
import DetalleDestino from "./pages/DetalleDestino.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

function DesplazamientoHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      {/* para que el enlace del encabezado /#destinos funcione también al venir desde otra ruta */}
      <DesplazamientoHash /> 
      <Encabezado />

      <Routes>
        <Route path="/" element={<Destinos />} />
        <Route path="/destinos/:id" element={<DetalleDestino />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>

      <PieDePagina />
    </>
  );
}