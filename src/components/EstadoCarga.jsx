export default function EstadoCarga({ mensaje = "Cargando..." }) {
    return (
        <div
            className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600"
            role="status"
            aria-live="polite"
            aria-busy="true"
        >
            {mensaje}
        </div>
    );
}