import {
    formatearFecha,
    formatearPrecio,
} from "../../utils/formato.js";

export default function TarjetaHotel({ hotel, seleccionado, onSeleccionar }) {
    const disponible = hotel.habitacionesDisponibles > 0;

    return (
        <article data-cy="tarjeta-hotel" className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h4 data-cy="nombre-hotel" className="text-lg font-bold text-slate-900">
                        {hotel.nombre}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                        {hotel.categoria}
                    </p>
                </div>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${disponible
                        ? "bg-green-100 text-green-800"
                        : "bg-slate-100 text-slate-700"
                        }`}
                >
                    {disponible
                        ? `${hotel.habitacionesDisponibles} habitaciones disponibles`
                        : "Sin habitaciones disponibles"}
                </span>
            </div>

            <div className="mt-5 rounded-lg bg-sky-50 p-4 text-sm text-sky-900">
                <p className="font-semibold">
                    Paquete de alojamiento con fechas fijas
                </p>

                <p className="mt-2">
                    Entrada: {formatearFecha(hotel.fechaEntrada)}
                    {" · "}
                    Salida: {formatearFecha(hotel.fechaSalida)}
                </p>
            </div>

            <p className="mt-5 border-t border-slate-200 pt-4 font-bold text-slate-900">
                {formatearPrecio(hotel.precioPorNoche, hotel.moneda)} por noche
            </p>
            
            <button
                data-cy="seleccionar-hotel"
                type="button"
                aria-pressed={seleccionado}
                disabled={!disponible && !seleccionado}
                onClick={() => onSeleccionar(hotel.id)}
                className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300 ${seleccionado
                        ? "bg-emerald-700 hover:bg-emerald-800"
                        : "bg-sky-800 hover:bg-sky-900"
                    }`}
            >
                {seleccionado ? "Quitar hotel" : "Seleccionar hotel"}
            </button>

        </article>
    );
}