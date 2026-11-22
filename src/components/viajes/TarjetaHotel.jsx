import {
    formatearFecha,
    formatearPrecio,
} from "../../utils/formato.js";

export default function TarjetaHotel({ hotel }) {
    const disponible = hotel.habitacionesDisponibles > 0;

    return (
        <article className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h4 className="text-lg font-bold text-slate-900">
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

            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                    <dt className="text-slate-500">Entrada</dt>
                    <dd className="mt-1 font-semibold">
                        {formatearFecha(hotel.fechaEntrada)}
                    </dd>
                </div>

                <div>
                    <dt className="text-slate-500">Salida</dt>
                    <dd className="mt-1 font-semibold">
                        {formatearFecha(hotel.fechaSalida)}
                    </dd>
                </div>
            </dl>

            <p className="mt-5 border-t border-slate-200 pt-4 font-bold text-slate-900">
                {formatearPrecio(hotel.precioPorNoche, hotel.moneda)} por noche
            </p>
        </article>
    );
}