import { delay, graphql, http, HttpResponse } from "msw";
import { GRAPHQL_ENDPOINT } from "../graphql/endpoint.js";

const destinos = [
    {
        id: "cusco",
        nombre: "Cusco",
        pais: "Perú",
        descripcion:
            "Una ciudad histórica rodeada de paisajes andinos y sitios arqueológicos.",
        actividadesPopulares: [
            "Visitar Machu Picchu",
            "Recorrer el Valle Sagrado",
            "Conocer el barrio de San Blas",
        ],
    },
    {
        id: "santiago",
        nombre: "Santiago",
        pais: "Chile",
        descripcion:
            "Una ciudad entre montañas, con barrios culturales y acceso a viñedos.",
        actividadesPopulares: [
            "Visitar el Cerro San Cristóbal",
            "Recorrer el barrio Lastarria",
            "Conocer viñedos cercanos",
        ],
    },
    {
        id: "buenos-aires",
        nombre: "Buenos Aires",
        pais: "Argentina",
        descripcion:
            "Una capital conocida por su arquitectura, gastronomía y vida cultural.",
        actividadesPopulares: [
            "Visitar el barrio de Palermo",
            "Conocer San Telmo",
            "Asistir a una presentación de tango",
        ],
    },
];

const opcionesPorDestino = {
    cusco: {
        vuelos: [
            {
                id: "vuelo-cusco-1",
                aerolinea: "LATAM Airlines",
                origen: "Santiago (SCL)",
                destino: "Cusco (CUZ)",
                fechaSalida: "2027-02-10",
                fechaLlegada: "2027-02-10",
                precio: 389990,
                moneda: "CLP",
                asientosDisponibles: 8,
            },
            {
                id: "vuelo-cusco-2",
                aerolinea: "Sky Airline",
                origen: "Santiago (SCL)",
                destino: "Cusco (CUZ)",
                fechaSalida: "2027-02-12",
                fechaLlegada: "2027-02-12",
                precio: 349990,
                moneda: "CLP",
                asientosDisponibles: 3,
            },
        ],
        hoteles: [
            {
                id: "hotel-cusco-1",
                nombre: "Casa Andina Cusco",
                categoria: "4 estrellas",
                fechaEntrada: "2027-02-10",
                fechaSalida: "2027-02-15",
                precioPorNoche: 72000,
                moneda: "CLP",
                habitacionesDisponibles: 4,
            },
            {
                id: "hotel-cusco-2",
                nombre: "Hotel Plaza de Armas",
                categoria: "3 estrellas",
                fechaEntrada: "2027-02-10",
                fechaSalida: "2027-02-15",
                precioPorNoche: 58000,
                moneda: "CLP",
                habitacionesDisponibles: 2,
            },
        ],
    },

    santiago: {
        vuelos: [
            {
                id: "vuelo-santiago-1",
                aerolinea: "LATAM Airlines",
                origen: "Lima (LIM)",
                destino: "Santiago (SCL)",
                fechaSalida: "2027-03-05",
                fechaLlegada: "2027-03-05",
                precio: 219990,
                moneda: "CLP",
                asientosDisponibles: 12,
            },
            {
                id: "vuelo-santiago-2",
                aerolinea: "JetSMART",
                origen: "Lima (LIM)",
                destino: "Santiago (SCL)",
                fechaSalida: "2027-03-08",
                fechaLlegada: "2027-03-08",
                precio: 189990,
                moneda: "CLP",
                asientosDisponibles: 0,
            },
        ],
        hoteles: [
            {
                id: "hotel-santiago-1",
                nombre: "Hotel Providencia",
                categoria: "4 estrellas",
                fechaEntrada: "2027-03-05",
                fechaSalida: "2027-03-09",
                precioPorNoche: 85000,
                moneda: "CLP",
                habitacionesDisponibles: 5,
            },
            {
                id: "hotel-santiago-2",
                nombre: "Hotel Lastarria",
                categoria: "3 estrellas",
                fechaEntrada: "2027-03-05",
                fechaSalida: "2027-03-09",
                precioPorNoche: 69000,
                moneda: "CLP",
                habitacionesDisponibles: 1,
            },
        ],
    },

    "buenos-aires": {
        vuelos: [
            {
                id: "vuelo-buenos-aires-1",
                aerolinea: "LATAM Airlines",
                origen: "Santiago (SCL)",
                destino: "Buenos Aires (EZE)",
                fechaSalida: "2027-04-14",
                fechaLlegada: "2027-04-14",
                precio: 159990,
                moneda: "CLP",
                asientosDisponibles: 6,
            },
            {
                id: "vuelo-buenos-aires-2",
                aerolinea: "Aerolineas Argentinas",
                origen: "Santiago (SCL)",
                destino: "Buenos Aires (AEP)",
                fechaSalida: "2027-04-16",
                fechaLlegada: "2027-04-16",
                precio: 179990,
                moneda: "CLP",
                asientosDisponibles: 4,
            },
        ],
        hoteles: [
            {
                id: "hotel-buenos-aires-1",
                nombre: "Hotel Palermo Central",
                categoria: "4 estrellas",
                fechaEntrada: "2027-04-14",
                fechaSalida: "2027-04-19",
                precioPorNoche: 76000,
                moneda: "CLP",
                habitacionesDisponibles: 3,
            },
            {
                id: "hotel-buenos-aires-2",
                nombre: "Hotel San Telmo",
                categoria: "3 estrellas",
                fechaEntrada: "2027-04-14",
                fechaSalida: "2027-04-19",
                precioPorNoche: 54000,
                moneda: "CLP",
                habitacionesDisponibles: 0,
            },
        ],
    },
};

// registran qué fallos de prueba ya se simularon para que fallen solo una vez
const fallosRESTTransitorios = new Set();
const fallosGraphQLTransitorios = new Set();

const rutaDestinos = `${import.meta.env.BASE_URL}api/destinos`;

const endpointGraphQLAbsoluto = new URL(
    GRAPHQL_ENDPOINT,
    globalThis.location.origin,
).href;

const apiGraphQL = graphql.link(endpointGraphQLAbsoluto);

function respuestaConErrorGraphQL(mensaje) {
    // este mock responde HTTP 200 y apollo detecta el error en el campo "errors"
    return HttpResponse.json({
        errors: [{ message: mensaje }],
    });
}

export const handlers = [
    http.get(rutaDestinos, async ({ request }) => {
        await delay(700);

        const url = new URL(request.url);
        const error = url.searchParams.get("error");

        if (error === "404") {
            return HttpResponse.json(
                { mensaje: "No se encontraron destinos." },
                { status: 404 },
            );
        }

        if (error === "500") {
            return HttpResponse.json(
                { mensaje: "El servicio de destinos no está disponible." },
                { status: 500 },
            );
        }

        if (
            error === "500-una-vez" &&
            !fallosRESTTransitorios.has("lista-destinos")
        ) {
            fallosRESTTransitorios.add("lista-destinos");

            return HttpResponse.json(
                { mensaje: "El servicio de destinos falló temporalmente." },
                { status: 500 },
            );
        }

        return HttpResponse.json(destinos);
    }),

    apiGraphQL.query(
        "ObtenerOpcionesDestino",
        async ({ variables }) => {
            await delay(1000);

            if (variables.simularError) {
                return respuestaConErrorGraphQL(
                    "No se pudieron cargar los vuelos y hoteles.",
                );
            }

            if (variables.simularErrorTransitorio) {
                const clave = variables.destinoId;

                if (!fallosGraphQLTransitorios.has(clave)) {
                    fallosGraphQLTransitorios.add(clave);

                    return respuestaConErrorGraphQL(
                        "La consulta de vuelos y hoteles falló temporalmente.",
                    );
                }
            }

            const opciones = opcionesPorDestino[variables.destinoId];

            if (!opciones) {
                return respuestaConErrorGraphQL(
                    "No encontramos vuelos u hoteles para este destino.",
                );
            }

            return HttpResponse.json({
                data: {
                    opcionesDestino: {
                        destinoId: variables.destinoId,
                        ...opciones,
                    },
                },
            });
        },
    ),
];