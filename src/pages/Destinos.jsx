import { useSearchParams } from "react-router";
import PresentacionAgencia from "../components/destinos/PresentacionAgencia.jsx";
import ListaDestinos from "../components/destinos/ListaDestinos.jsx";
import useDestinos from "../hooks/useDestinos.js";

// solo estos valores simulan errores de la API REST
// Los errores de graphQL usan parámetros distintos.
const ERRORES_REST = ["404", "500", "500-una-vez"];

export default function Destinos() {
    const [searchParams, setSearchParams] = useSearchParams();

    const parametroError = searchParams.get("error") ?? "";
    const codigoErrorREST = ERRORES_REST.includes(parametroError)
        ? parametroError
        : "";

    const { destinos, cargando, error, reintentar } =
        useDestinos(codigoErrorREST);

    function quitarErrorDePrueba() {
        // se quita solo "error" y se conservan los otros parámetros de la URL
        const nuevosParametros = new URLSearchParams(searchParams);
        nuevosParametros.delete("error");

        setSearchParams(nuevosParametros, { replace: true });
    }

    return (
        <main className="mx-auto min-h-[75vh] max-w-6xl px-5 py-8 sm:py-12">
            <PresentacionAgencia />

            <ListaDestinos
                destinos={destinos}
                cargando={cargando}
                error={error}
                onReintentar={reintentar}
                onDesactivarError={
                    codigoErrorREST ? quitarErrorDePrueba : undefined
                }
            />
        </main>
    );
}