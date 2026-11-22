import { Link } from "react-router";

export default function Encabezado() {
    return (
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
            <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5">
                <Link to="/" className="font-bold text-slate-900">
                    ViajAndes
                    <span className="ml-2 font-normal text-slate-500">
                        Agencia de viajes
                    </span>
                </Link>

                <nav aria-label="Navegación principal">
                    <Link
                        to="/#destinos"
                        className="font-semibold text-sky-800 hover:underline"
                    >
                        Destinos
                    </Link>
                </nav>
            </div>
        </header>
    );
}