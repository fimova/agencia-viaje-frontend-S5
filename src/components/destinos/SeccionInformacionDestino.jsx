import EstadoError from "../EstadoError.jsx";

export default function SeccionInformacionDestino({
    destino,
    id,
    cargando,
    error,
    onReintentar,
    onDesactivarError,
}) {
    return (
        <section className="mt-8">
            {cargando && (
                <div
                    className="rounded-xl border border-slate-200 bg-white p-5"
                    role="status"
                    aria-busy="true"
                >
                    Cargando información del destino...
                </div>
            )}

            {!cargando && error && (
                <EstadoError
                    titulo="No se pudo cargar el destino"
                    mensaje={error.message}
                    onReintentar={onReintentar}
                    onDesactivarError={onDesactivarError}
                />
            )}

            {!cargando && !error && !destino && (
                <EstadoError
                    titulo="Destino no encontrado"
                    mensaje={`No encontramos un destino con el identificador "${id}".`}
                    enlace="/#destinos"
                />
            )}

            {!cargando && !error && destino && (
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="font-bold text-slate-900">
                        Actividades populares
                    </h2>

                    <ul className="mt-3 flex flex-wrap gap-2">
                        {destino.actividadesPopulares.map((actividad) => (
                            <li
                                key={actividad}
                                className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700"
                            >
                                {actividad}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}