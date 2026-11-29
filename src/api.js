// capa de acceso a la API REST de destinos
// graphQL se consulta con Apollo

const RUTA_DESTINOS = `${import.meta.env.BASE_URL}api/destinos`;

function convertirARutaAbsoluta(ruta) {
    const origen = globalThis.location?.origin ?? "http://localhost";
    return new URL(ruta, origen).href;
}

// se reutiliza tras una respuesta exitosa
// caché vive en memoria y se pierde al recargar la página
let destinosEnCache = null;

export function obtenerDestinosEnCache() {
    return destinosEnCache;
}

export function limpiarCacheDestinos() {
    destinosEnCache = null;
}

// centraliza fetch y el manejo de errores de la API REST
async function solicitarJSON(ruta, signal) {
    try {
        const respuesta = await fetch(convertirARutaAbsoluta(ruta), {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            signal,
        });

        // si el cuerpo no es JSON válido, datos será null
        const datos = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            const mensajesPorEstado = {
                404: "No se encontraron destinos.",
                500: "El servicio de destinos no está disponible.",
            };

            throw new Error(
                datos?.mensaje ||
                mensajesPorEstado[respuesta.status] ||
                `Error HTTP ${respuesta.status}.`,
            );
        }

        return datos;
    } catch (error) {
        // se propaga la cancelación para que no se muestre como un fallo normal
        if (error?.name === "AbortError") {
            throw error;
        }

        if (error instanceof TypeError) {
            throw new Error(
                "No fue posible conectarse al servicio de destinos. Reintenta más tarde.",
                { cause: error },
            );
        }

        throw error;
    }
}

export async function obtenerDestinos({ signal, error = "" } = {}) {
    // las pruebas de error deben llegar a MSW, así que omiten la caché
    if (!error && destinosEnCache) {
        return destinosEnCache;
    }

    const parametros = new URLSearchParams();

    if (error) {
        parametros.set("error", error);
    }

    const consulta = parametros.toString();
    const ruta = consulta ? `${RUTA_DESTINOS}?${consulta}` : RUTA_DESTINOS;

    const datos = await solicitarJSON(ruta, signal);

    destinosEnCache = datos;
    return datos;
}