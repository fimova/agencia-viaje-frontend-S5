import {
    ApolloClient,
    HttpLink,
    InMemoryCache,
} from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, test } from "vitest";

import App from "./App.jsx";
import { limpiarCacheDestinos } from "./api.js";
import { GRAPHQL_ENDPOINT } from "./graphql/endpoint.js";

function crearClienteDePrueba() {
    // Node necesita una URL completa para enviar la petición
    const endpoint = new URL(
        GRAPHQL_ENDPOINT,
        window.location.origin,
    ).href;

    return new ApolloClient({
        link: new HttpLink({ uri: endpoint }),
        cache: new InMemoryCache({ addTypename: false }),
    });
}

function renderizarAplicacion(ruta = "/") {
    // cada prueba recibe su propio cliente y caché de Apollo
    const cliente = crearClienteDePrueba();

    return render(
        <ApolloProvider client={cliente}>
            <MemoryRouter initialEntries={[ruta]}>
                <App />
            </MemoryRouter>
        </ApolloProvider>,
    );
}

beforeEach(() => {
    // evita que una prueba reutilice la lista REST guardada por otra
    limpiarCacheDestinos();
});

test("permite seleccionar y deseleccionar vuelo y hotel", async () => {
    const user = userEvent.setup();

    renderizarAplicacion();

    const enlaceCusco = await screen.findByRole(
        "link",
        { name: /Cusco/ },
        { timeout: 4000 },
    );

    await user.click(enlaceCusco);

    const resumen = await screen.findByRole(
        "region",
        { name: "Resumen de tu viaje" },
        { timeout: 4000 },
    );

    // selecciona, deselecciona y vuelve a seleccionar el vuelo
    const vuelos = await screen.findAllByRole(
        "button",
        { name: "Seleccionar vuelo" },
        { timeout: 4000 },
    );
    const botonVuelo = vuelos[0];

    await user.click(botonVuelo);
    expect(botonVuelo).toHaveAttribute("aria-pressed", "true");
    expect(botonVuelo).toBeEnabled();

    await user.click(botonVuelo);
    expect(botonVuelo).toHaveAttribute("aria-pressed", "false");
    expect(
        within(resumen).getByText("Aún no se ha seleccionado un vuelo."),
    ).toBeInTheDocument();

    await user.click(botonVuelo);
    expect(botonVuelo).toHaveAttribute("aria-pressed", "true");

    // selecciona, deselecciona y vuelve a seleccionar el hotel
    const hoteles = await screen.findAllByRole(
        "button",
        { name: "Seleccionar hotel" },
        { timeout: 4000 },
    );
    const botonHotel = hoteles[0];

    await user.click(botonHotel);
    expect(botonHotel).toHaveAttribute("aria-pressed", "true");
    expect(botonHotel).toBeEnabled();

    await user.click(botonHotel);
    expect(botonHotel).toHaveAttribute("aria-pressed", "false");
    expect(botonVuelo).toHaveAttribute("aria-pressed", "true");
    expect(
        within(resumen).getByText("Aún no se ha seleccionado un hotel."),
    ).toBeInTheDocument();

    await user.click(botonHotel);
    expect(botonHotel).toHaveAttribute("aria-pressed", "true");

    // comprueba que las dos opciones elegidas aparecen en el resumen
    expect(within(resumen).getByText("LATAM Airlines")).toBeInTheDocument();
    expect(within(resumen).getByText("Casa Andina Cusco")).toBeInTheDocument();
    expect(
        within(resumen).getByText(/Total estimado para 5 noches/),
    ).toBeInTheDocument();
});

test("muestra el error GraphQL simulado", async () => {
    renderizarAplicacion("/destinos/cusco?error=graphql");

    expect(
        await screen.findByRole(
            "heading",
            { name: "No se pudieron cargar los vuelos y hoteles" },
            { timeout: 4000 },
        ),
    ).toBeInTheDocument();

    expect(
        screen.getByText("No se pudieron cargar los vuelos y hoteles."),
    ).toBeInTheDocument();
});

test("muestra la página para una ruta inexistente", () => {
    renderizarAplicacion("/ruta-que-no-existe");

    expect(
        screen.getByRole("heading", { name: "Página no encontrada" }),
    ).toBeInTheDocument();
});