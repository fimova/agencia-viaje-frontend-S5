import { useQuery } from "@apollo/client/react";
import { Link, useParams, useSearchParams } from "react-router";
import SeccionInformacionDestino from "../components/destinos/SeccionInformacionDestino.jsx";
import SeccionOpcionesViaje from "../components/viajes/SeccionOpcionesViaje.jsx";
import useDestinos from "../hooks/useDestinos.js";
import { OBTENER_OPCIONES_DESTINO } from "../graphql/operaciones.js";
import { useState } from "react";

const ERRORES_REST = ["404", "500", "500-una-vez"];

export default function DetalleDestino() {
    const { id } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();

    const [seleccion, setSeleccion] = useState({
        destinoId: id,
        vueloId: null,
        hotelId: null,
    });

    const seleccionActual =
        seleccion.destinoId === id
            ? seleccion
            : { destinoId: id, vueloId: null, hotelId: null };

    const parametroError = searchParams.get("error") ?? "";
    const codigoErrorREST = ERRORES_REST.includes(parametroError)
        ? parametroError
        : "";

    const simularErrorGraphQL = parametroError === "graphql";
    const simularErrorGraphQLTransitorio =
        parametroError === "graphql-una-vez";

    // el ID ya viene en la ruta, así REST y graphQL pueden comenzar en paralelo
    const {
        destinos,
        cargando: cargandoDestino,
        error: errorDestino,
        reintentar: reintentarDestino,
    } = useDestinos(codigoErrorREST);

    const destino = destinos.find((elemento) => elemento.id === id);

    const {
        data,
        loading: cargandoOpciones,
        error: errorGraphQL,
        refetch,
    } = useQuery(OBTENER_OPCIONES_DESTINO, {
        variables: {
            destinoId: id,
            simularError: simularErrorGraphQL,
            simularErrorTransitorio: simularErrorGraphQLTransitorio,
        },
        fetchPolicy: "cache-first",
        notifyOnNetworkStatusChange: true,
    });

    // evita mostrar opciones de otro destino si cambia el ID de la ruta
    const opcionesRecibidas = data?.opcionesDestino;
    const opciones =
        opcionesRecibidas?.destinoId === id ? opcionesRecibidas : null;

    function seleccionarVuelo(vueloId) {
        setSeleccion((anterior) => {
            const mismoDestino = anterior.destinoId === id;

            return {
                destinoId: id,
                vueloId:
                    mismoDestino && anterior.vueloId === vueloId
                        ? null
                        : vueloId,
                hotelId: mismoDestino ? anterior.hotelId : null,
            };
        });
    }

    function seleccionarHotel(hotelId) {
        setSeleccion((anterior) => {
            const mismoDestino = anterior.destinoId === id;

            return {
                destinoId: id,
                vueloId: mismoDestino ? anterior.vueloId : null,
                hotelId:
                    mismoDestino && anterior.hotelId === hotelId
                        ? null
                        : hotelId,
            };
        });
    }

    function actualizarError(tipoError) {
        const nuevosParametros = new URLSearchParams(searchParams);

        if (tipoError) {
            nuevosParametros.set("error", tipoError);
        } else {
            nuevosParametros.delete("error");
        }

        setSearchParams(nuevosParametros);
    }

    function reintentarGraphQL() {
        // refetch repite la consulta y useQuery actualiza loading, data o error.
        // El catch evita dejar una promesa rechazada sin manejar
        void refetch().catch(() => { });
    }

    const modoErrorGraphQL =
        simularErrorGraphQL || simularErrorGraphQLTransitorio;

    return (
        <main className="mx-auto min-h-[75vh] max-w-6xl px-5 py-8 sm:py-12">
            <Link
                to="/#destinos"
                className="font-semibold text-sky-800 hover:underline"
            >
                Volver a los destinos
            </Link>

            <header className="mt-6">
                <p className="text-sm font-bold uppercase tracking-wide text-sky-800">
                    Destino seleccionado
                </p>

                <h1 data-cy="nombre-destino" className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                    {destino?.nombre ?? "Planifica tu viaje"}
                </h1>

                {destino && (
                    <>
                        <p className="mt-1 font-semibold text-slate-600">
                            {destino.pais}
                        </p>
                        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                            {destino.descripcion}
                        </p>
                    </>
                )}
            </header>

            <SeccionInformacionDestino
                destino={destino}
                id={id}
                cargando={cargandoDestino}
                error={errorDestino}
                onReintentar={reintentarDestino}
                onDesactivarError={
                    codigoErrorREST ? () => actualizarError("") : undefined
                }
            />

            <SeccionOpcionesViaje
                opciones={opciones}
                cargando={cargandoOpciones}
                error={errorGraphQL}
                modoErrorGraphQL={modoErrorGraphQL}
                onReintentar={reintentarGraphQL}
                onDesactivarError={() => actualizarError("")}
                onSimularError={() => actualizarError("graphql")}
                onSimularErrorTransitorio={() =>
                    actualizarError("graphql-una-vez")
                }
                destinoNombre={destino?.nombre ?? id}
                vueloSeleccionadoId={seleccionActual.vueloId}
                hotelSeleccionadoId={seleccionActual.hotelId}
                onSeleccionarVuelo={seleccionarVuelo}
                onSeleccionarHotel={seleccionarHotel}
            />
        </main>
    );
}