import {
    formatearFecha,
    formatearPrecio,
} from "../../utils/formato.js";

function calcularNoches(fechaEntrada, fechaSalida) {
    function convertirAUTC(fecha) {
        const [anio, mes, dia] = String(fecha ?? "")
            .slice(0, 10)
            .split("-")
            .map(Number);

        if (!anio || !mes || !dia) {
            return null;
        }

        return Date.UTC(anio, mes - 1, dia);
    }

    const entrada = convertirAUTC(fechaEntrada);
    const salida = convertirAUTC(fechaSalida);

    if (entrada === null || salida === null || salida <= entrada) {
        return null;
    }

    return Math.round((salida - entrada) / (1000 * 60 * 60 * 24));
}

export default function ResumenViaje({ destinoNombre, vuelo, hotel }) {
    const noches = hotel
        ? calcularNoches(hotel.fechaEntrada, hotel.fechaSalida)
        : null;

    const monedasCoinciden =
        vuelo && hotel && vuelo.moneda === hotel.moneda;

    const totalEstimado =
        vuelo && hotel && monedasCoinciden && noches !== null
            ? Number(vuelo.precio) + Number(hotel.precioPorNoche) * noches
            : null;

    return (
        <section
            data-cy="resumen-viaje"
            className="rounded-xl border border-slate-200 bg-white p-5"
            role="region"
            aria-labelledby="resumen-viaje-titulo"
            aria-live="polite"
        >
            <h3
                id="resumen-viaje-titulo"
                className="text-lg font-bold text-slate-900"
            >
                Resumen de tu viaje
            </h3>

            <p className="mt-1 text-sm text-slate-600">
                Destino: {destinoNombre}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <h4 className="font-semibold text-slate-800">Vuelo</h4>

                    {vuelo ? (
                        <div className="mt-2 space-y-1 text-sm text-slate-600">
                            <p>{vuelo.aerolinea}</p>
                            <p>
                                {vuelo.origen} a {vuelo.destino}
                            </p>
                            <p>
                                {formatearFecha(vuelo.fechaSalida)} —{" "}
                                {formatearFecha(vuelo.fechaLlegada)}
                            </p>
                            <p className="font-semibold text-slate-900">
                                {formatearPrecio(vuelo.precio, vuelo.moneda)}
                            </p>
                        </div>
                    ) : (
                        <p className="mt-2 text-sm text-slate-500">
                            Aún no se ha seleccionado un vuelo.
                        </p>
                    )}
                </div>

                <div>
                    <h4 className="font-semibold text-slate-800">Hotel</h4>

                    {hotel ? (
                        <div className="mt-2 space-y-1 text-sm text-slate-600">
                            <p>{hotel.nombre}</p>
                            <p>{hotel.categoria}</p>
                            <p>
                                Fechas del paquete:{" "}
                                {formatearFecha(hotel.fechaEntrada)} —{" "}
                                {formatearFecha(hotel.fechaSalida)}
                            </p>
                            <p className="font-semibold text-slate-900">
                                {formatearPrecio(hotel.precioPorNoche, hotel.moneda)} por noche
                            </p>
                        </div>
                    ) : (
                        <p className="mt-2 text-sm text-slate-500">
                            Aún no se ha seleccionado un hotel.
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4">
                {!vuelo || !hotel ? (
                    <p className="text-sm text-slate-600">
                        Selecciona un vuelo y un hotel para ver el total estimado.
                    </p>
                ) : !monedasCoinciden ? (
                    <p className="text-sm text-slate-600">
                        No se puede calcular el total porque los precios están en monedas
                        diferentes.
                    </p>
                ) : noches === null ? (
                    <p className="text-sm text-slate-600">
                        No se pudo calcular la cantidad de noches del alojamiento.
                    </p>
                ) : (
                    <>
                        <p className="text-sm text-slate-600">
                            Total estimado para {noches}{" "}
                            {noches === 1 ? "noche" : "noches"}
                        </p>
                        <p className="mt-1 text-xl font-bold text-slate-900">
                            {formatearPrecio(totalEstimado, vuelo.moneda)}
                        </p>
                    </>
                )}
            </div>
        </section>
    );
}