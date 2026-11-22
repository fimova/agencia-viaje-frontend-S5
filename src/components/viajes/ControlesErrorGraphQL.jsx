export default function ControlesErrorGraphQL({
    modoErrorActivo,
    onSimularError,
    onSimularErrorTransitorio,
    onDesactivarError,
}) {
    return (
        <details className="mt-8 rounded-xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-semibold text-slate-700">
                Herramientas para probar errores GraphQL
            </summary>

            <div className="mt-4 flex flex-wrap gap-3">
                <button
                    type="button"
                    onClick={onSimularError}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
                >
                    Simular error GraphQL
                </button>

                <button
                    type="button"
                    onClick={onSimularErrorTransitorio}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
                >
                    Simular error transitorio
                </button>

                {modoErrorActivo && (
                    <button
                        type="button"
                        onClick={onDesactivarError}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
                    >
                        Desactivar error simulado
                    </button>
                )}
            </div>
        </details>
    );
}