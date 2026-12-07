import { http, HttpResponse } from "msw";
import { beforeEach, expect, test } from "vitest";

import {
    limpiarCacheDestinos,
    obtenerDestinos,
    obtenerDestinosEnCache,
} from "./api.js";
import { server } from "./test/setup.js";

const urlDestinos = new URL(
    `${import.meta.env.BASE_URL}api/destinos`,
    window.location.origin,
).href;

beforeEach(() => {
    limpiarCacheDestinos();
});

test("obtiene los destinos y reutiliza la respuesta guardada en caché", async () => {
    const destinos = await obtenerDestinos();

    expect(destinos).toEqual(
        expect.arrayContaining([
            expect.objectContaining({ nombre: "Cusco" }),
        ]),
    );
    expect(obtenerDestinosEnCache()).toBe(destinos);

    // la segunda llamada devuelve el mismo objeto sin repetir la consulta
    await expect(obtenerDestinos()).resolves.toBe(destinos);
});

test("omite la caché cuando se solicita un error y maneja una respuesta 404 sin JSON", async () => {
    const destinosEnCache = await obtenerDestinos();

    server.use(
        http.get(
            urlDestinos,
            () => new HttpResponse(null, { status: 404 }),
        ),
    );

    await expect(
        obtenerDestinos({ error: "forzar-404" }),
    ).rejects.toThrow("No se encontraron destinos.");

    // una respuesta fallida no reemplaza los datos que ya estaban en caché
    expect(obtenerDestinosEnCache()).toBe(destinosEnCache);
});

test("usa el mensaje de error enviado por el servicio", async () => {
    server.use(
        http.get(urlDestinos, () =>
            HttpResponse.json(
                { mensaje: "Error controlado para la prueba." },
                { status: 503 },
            ),
        ),
    );

    await expect(
        obtenerDestinos({ error: "forzar-error" }),
    ).rejects.toThrow("Error controlado para la prueba.");
});

test("muestra un error HTTP genérico para estados sin mensaje propio", async () => {
    server.use(
        http.get(
            urlDestinos,
            () => new HttpResponse(null, { status: 503 }),
        ),
    );

    await expect(
        obtenerDestinos({ error: "forzar-503" }),
    ).rejects.toThrow("Error HTTP 503.");
});

test("convierte un fallo de conexión en un mensaje entendible", async () => {
    server.use(
        http.get(urlDestinos, () => HttpResponse.error()),
    );

    await expect(
        obtenerDestinos({ error: "forzar-conexion" }),
    ).rejects.toThrow(
        "No fue posible conectarse al servicio de destinos. Reintenta más tarde.",
    );
});

test("propaga la cancelación sin convertirla en un error de conexión", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
        obtenerDestinos({ signal: controller.signal }),
    ).rejects.toMatchObject({ name: "AbortError" });
});