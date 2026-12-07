import { Link } from "react-router";

export default function NoEncontrada() {
    return (
        <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
                ViajAndes
            </p>

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
                Página no encontrada
            </h1>

            <p className="mt-3 text-slate-600">
                No encontramos la página que estás buscando
            </p>

            <Link
                to="/#destinos"
                className="mt-6 rounded-lg bg-sky-800 px-5 py-3 font-semibold text-white hover:bg-sky-900"
            >
                Ver destinos
            </Link>
        </main>
    );
}