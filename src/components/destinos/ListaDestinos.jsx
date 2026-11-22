import EstadoError from "../EstadoError.jsx";
import EsqueletoTarjetas from "../EsqueletoTarjetas.jsx";
import TarjetaDestino from "./TarjetaDestino.jsx";

export default function ListaDestinos({
    destinos,
    cargando,
    error,
    onReintentar,
    onDesactivarError,
}) {
    return (
        <section id="destinos" className="scroll-mt-24 pt-12">
            <div className="mb-6">
                <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
                    Explora
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Destinos disponibles
                </h2>

                <p className="mt-2 text-slate-600">
                    Selecciona un destino para revisar vuelos y alojamientos.
                </p>
            </div>

            {cargando && (
                <EsqueletoTarjetas cantidad={3} etiqueta="Cargando destinos..." />
            )}

            {!cargando && error && (
                <EstadoError
                    titulo="No se pudieron cargar los destinos"
                    mensaje={error.message}
                    onReintentar={onReintentar}
                    onDesactivarError={onDesactivarError}
                />
            )}

            {!cargando && !error && destinos.length === 0 && (
                <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600">
                    No hay destinos disponibles en este momento.
                </p>
            )}

            {!cargando && !error && destinos.length > 0 && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {destinos.map((destino) => (
                        <TarjetaDestino key={destino.id} destino={destino} />
                    ))}
                </div>
            )}
        </section>
    );
}