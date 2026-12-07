import { Link } from "react-router";

export default function EstadoError({
    titulo = "Ocurrió un problema",
    mensaje,
    onReintentar,
    onDesactivarError,
    enlace,
    textoEnlace = "Volver a los destinos",
}) {
    return (
        <div
            className="rounded-xl border border-red-200 bg-red-50 p-5"
            role="alert"
        >
            <h3 className="font-bold text-red-900">{titulo}</h3>
            <p className="mt-2 text-sm leading-6 text-red-800">
                {mensaje || "No se pudo cargar la información solicitada."}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
                {onReintentar && (
                    <button
                        data-cy="reintentar"
                        type="button"
                        onClick={onReintentar}
                        className="rounded-lg bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900"
                    >
                        Reintentar
                    </button>
                )}

                {onDesactivarError && (
                    <button
                        type="button"
                        onClick={onDesactivarError}
                        className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-900 hover:bg-red-100"
                    >
                        Quitar error de prueba
                    </button>
                )}

                {enlace && (
                    <Link
                        to={enlace}
                        className="self-center text-sm font-semibold text-red-900 underline"
                    >
                        {textoEnlace}
                    </Link>
                )}
            </div>
        </div>
    );
}