import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import {
    obtenerDestinos,
    obtenerDestinosEnCache,
} from "../api.js";

// centraliza la consulta REST de destinos y sus estados de carga, error y reintento
export default function useDestinos(codigoError = "") {
    const location = useLocation();
    const [intento, setIntento] = useState(0);

    // cambia si cambia la ubicación, el error que se prueba o el número de intento
    const clavePeticion = `${location.key}:${codigoError}:${intento}`;

    const [resultado, setResultado] = useState({
        clave: null,
        destinos: null,
        error: null,
    });

    useEffect(() => {
        const controlador = new AbortController();

        obtenerDestinos({
            signal: controlador.signal,
            error: codigoError,
        })
            .then((datos) => {
                if (!controlador.signal.aborted) {
                    setResultado({
                        clave: clavePeticion,
                        destinos: datos,
                        error: null,
                    });
                }
            })
            .catch((errorDePeticion) => {
                if (
                    !controlador.signal.aborted &&
                    errorDePeticion?.name !== "AbortError"
                ) {
                    setResultado({
                        clave: clavePeticion,
                        destinos: null,
                        error: errorDePeticion,
                    });
                }
            });

        return () => controlador.abort();
    }, [codigoError, clavePeticion]);

    // los errores de prueba deben consultar MSW, no se reutiliza la caché normal
    const destinosEnCache = codigoError
        ? null
        : obtenerDestinosEnCache();

    // si cambió la ubicación, no se muestra el resultado de una petición anterior
    const resultadoActual =
        resultado.clave === clavePeticion ? resultado : null;

    const destinos =
        destinosEnCache ?? resultadoActual?.destinos ?? [];

    const error = destinosEnCache
        ? null
        : resultadoActual?.error ?? null;

    // sin caché ni resultado para esta petición, la consulta sigue cargando
    const cargando = !destinosEnCache && !resultadoActual;

    function reintentar() {
        // cambia la clave y vuelve a ejecutar el efecto
        setIntento((numero) => numero + 1);
    }

    return {
        destinos,
        cargando,
        error,
        reintentar,
    };
}