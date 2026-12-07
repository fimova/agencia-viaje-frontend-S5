import { Link } from "react-router";

export default function TarjetaDestino({ destino }) {
    return (
        <article
            data-cy="tarjeta-destino"
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 hover:border-sky-700"
        >
            <div className="flex-1">
                <p className="text-sm font-semibold text-sky-800">
                    {destino.pais}
                </p>

                <h3 className="mt-1 text-xl font-bold text-slate-900">
                    {destino.nombre}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                    {destino.descripcion}
                </p>

                <h4 className="mt-5 font-semibold text-slate-800">
                    Actividades populares
                </h4>

                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
                    {destino.actividadesPopulares.map((actividad) => (
                        <li key={actividad}>{actividad}</li>
                    ))}
                </ul>
            </div>

            <Link
                data-cy="abrir-destino"
                to={`/destinos/${destino.id}`}
                className="mt-5 font-semibold text-sky-800 hover:underline"
            >
                Ver vuelos y hoteles
            </Link>
        </article>
    );
}