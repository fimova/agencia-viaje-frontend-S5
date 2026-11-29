import EstadoError from "../EstadoError.jsx";
import EsqueletoTarjetas from "../EsqueletoTarjetas.jsx";
import TarjetaVuelo from "./TarjetaVuelo.jsx";
import TarjetaHotel from "./TarjetaHotel.jsx";
import ControlesErrorGraphQL from "./ControlesErrorGraphQL.jsx";
import ResumenViaje from "./ResumenViaje.jsx";

function ListaVuelos({
    vuelos,
    vueloSeleccionadoId,
    onSeleccionarVuelo,
}) {
    if (vuelos.length === 0) {
        return (
            <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600">
                No hay vuelos disponibles para este destino.
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {vuelos.map((vuelo) => (
                <TarjetaVuelo
                    key={vuelo.id}
                    vuelo={vuelo}
                    seleccionado={vuelo.id === vueloSeleccionadoId}
                    onSeleccionar={onSeleccionarVuelo}
                />
            ))}
        </div>
    );
}

function ListaHoteles({
    hoteles,
    hotelSeleccionadoId,
    onSeleccionarHotel,
}) {
    if (hoteles.length === 0) {
        return (
            <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600">
                No hay hoteles disponibles para este destino.
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {hoteles.map((hotel) => (
                <TarjetaHotel
                    key={hotel.id}
                    hotel={hotel}
                    seleccionado={hotel.id === hotelSeleccionadoId}
                    onSeleccionar={onSeleccionarHotel}
                />
            ))}
        </div>
    );
}

export default function SeccionOpcionesViaje({
    opciones,
    cargando,
    error,
    modoErrorGraphQL,
    onReintentar,
    onDesactivarError,
    onSimularError,
    onSimularErrorTransitorio,
    destinoNombre,
    vueloSeleccionadoId,
    hotelSeleccionadoId,
    onSeleccionarVuelo,
    onSeleccionarHotel,
}) {
    const vueloSeleccionado =
        opciones?.vuelos?.find((vuelo) => vuelo.id === vueloSeleccionadoId) ?? null;

    const hotelSeleccionado =
        opciones?.hoteles?.find((hotel) => hotel.id === hotelSeleccionadoId) ?? null;

    return (
        <section className="mt-10">
            <div className="mb-5">
                <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
                    Opciones de viaje
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Vuelos y hoteles
                </h2>
                <p className="mt-2 text-slate-600">
                    Se consultan las opciones de este destino mediante GraphQL.
                </p>
            </div>

            {cargando && (
                <div className="space-y-8">
                    <section>
                        <h3 className="mb-3 text-lg font-bold">Vuelos</h3>
                        <EsqueletoTarjetas cantidad={2} etiqueta="Cargando vuelos..." />
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-bold">Hoteles</h3>
                        <EsqueletoTarjetas cantidad={2} etiqueta="Cargando hoteles..." />
                    </section>
                </div>
            )}

            {!cargando && error && (
                <EstadoError
                    titulo="No se pudieron cargar los vuelos y hoteles"
                    mensaje={error.message}
                    onReintentar={onReintentar}
                    onDesactivarError={
                        modoErrorGraphQL ? onDesactivarError : undefined
                    }
                />
            )}

            {!cargando && !error && opciones && (
                <div className="space-y-8">
                    <section>
                        <h3 className="mb-3 text-lg font-bold text-slate-900">
                            Vuelos
                        </h3>
                        <ListaVuelos
                            vuelos={opciones.vuelos}
                            vueloSeleccionadoId={vueloSeleccionadoId}
                            onSeleccionarVuelo={onSeleccionarVuelo}
                        />
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-bold text-slate-900">
                            Hoteles
                        </h3>
                        <ListaHoteles
                            hoteles={opciones.hoteles}
                            hotelSeleccionadoId={hotelSeleccionadoId}
                            onSeleccionarHotel={onSeleccionarHotel}
                        />
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-bold text-slate-900">
                            Resumen de tu viaje
                        </h3>
                        <ResumenViaje
                            destinoNombre={destinoNombre}
                            vuelo={vueloSeleccionado}
                            hotel={hotelSeleccionado}
                        />
                    </section>
                </div>
            )}

            {!cargando && !error && !opciones && (
                <EstadoError
                    titulo="No recibimos opciones de viaje"
                    mensaje="Intenta cargar nuevamente los vuelos y hoteles."
                    onReintentar={onReintentar}
                />
            )}

            <ControlesErrorGraphQL
                modoErrorActivo={modoErrorGraphQL}
                onSimularError={onSimularError}
                onSimularErrorTransitorio={onSimularErrorTransitorio}
                onDesactivarError={onDesactivarError}
            />
        </section>
    );
}