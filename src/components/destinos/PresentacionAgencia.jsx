export default function PresentacionAgencia() {
    return (
        <section className="rounded-2xl bg-sky-50 p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
                Agencia de viajes
            </p>

            <h1 className="mt-3 max-w-2xl text-3xl font-bold text-slate-900 sm:text-5xl">
                Elige tu próximo destino
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Explora destinos, revisa actividades populares y compara opciones
                de vuelos y hoteles para planificar tu viaje.
            </p>

            <a
                href="#destinos"
                className="mt-6 inline-block rounded-lg bg-sky-800 px-5 py-3 font-semibold text-white hover:bg-sky-900"
            >
                Ver destinos
            </a>
        </section>
    );
}