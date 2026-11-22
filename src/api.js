// api.js es la capa de acceso a la API REST de destinos
// graphQL se consulta con Apollo

const RUTA_DESTINOS = `${import.meta.env.BASE_URL}api/destinos`;

// reutiliza la lista tras una respuesta exitosa
// caché vive en memoria y se pierde al recargar la página
let destinosEnCache = null;

export function obtenerDestinosEnCache() {
    return destinosEnCache;
}

// concentra el comportamiento de las peticiones para no repetir el manejo del fetch
async function solicitarJSON(ruta, signal) {
    try {
        const respuesta = await fetch(ruta, {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            signal,
        });

        // lee el cuerpo de la respuesta como JSON
        // si no contiene un JSON válido, deja datos como null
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
        // si se canceló la petición, se deja pasar el error, 
        // para que la interfaz no lo muestre como un fallo normal
    } catch (error) {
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
    // si se prueba un error, se omite la caché para que la petición llegue a MSW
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