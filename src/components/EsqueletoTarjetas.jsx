export default function EsqueletoTarjetas({
    cantidad = 2,
    etiqueta = "Cargando opciones...",
}) {
    return (
        <div
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
            role="status"
            aria-label={etiqueta}
            aria-busy="true"
        >
            <span className="sr-only">{etiqueta}</span>

            {Array.from({ length: cantidad }, (_, indice) => (
                <div
                    key={indice}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                >
                    <div className="animate-pulse space-y-4">
                        <div className="h-5 w-2/3 rounded bg-slate-200" />
                        <div className="h-4 w-1/2 rounded bg-slate-200" />
                        <div className="h-4 w-full rounded bg-slate-200" />
                        <div className="h-4 w-4/5 rounded bg-slate-200" />
                    </div>
                </div>
            ))}
        </div>
    );
}