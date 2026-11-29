import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";

import ResumenViaje from "./ResumenViaje.jsx";
import { formatearPrecio } from "../../utils/formato.js";

const vueloBase = {
    aerolinea: "LATAM Airlines",
    origen: "Santiago",
    destino: "Cusco",
    fechaSalida: "2026-11-09",
    fechaLlegada: "2026-11-10",
    precio: 499990,
    moneda: "CLP",
};

const hotelBase = {
    nombre: "Casa Andina Cusco",
    categoria: "Hotel boutique",
    fechaEntrada: "2026-11-10",
    fechaSalida: "2026-11-15",
    precioPorNoche: 50000,
    moneda: "CLP",
};

test("indica qué falta seleccionar cuando el viaje está vacío", () => {
    render(
        <ResumenViaje
            destinoNombre="Cusco"
            vuelo={null}
            hotel={null}
        />,
    );

    const resumen = screen.getByRole("region", {
        name: "Resumen de tu viaje",
    });

    expect(within(resumen).getByText("Destino: Cusco")).toBeInTheDocument();
    expect(
        within(resumen).getByText("Aún no se ha seleccionado un vuelo."),
    ).toBeInTheDocument();
    expect(
        within(resumen).getByText("Aún no se ha seleccionado un hotel."),
    ).toBeInTheDocument();
    expect(
        within(resumen).getByText(
            "Selecciona un vuelo y un hotel para ver el total estimado.",
        ),
    ).toBeInTheDocument();
});

test("muestra el paquete, las noches y el total estimado", () => {
    render(
        <ResumenViaje
            destinoNombre="Cusco"
            vuelo={vueloBase}
            hotel={hotelBase}
        />,
    );

    const resumen = screen.getByRole("region", {
        name: "Resumen de tu viaje",
    });

    expect(
        within(resumen).getByText("LATAM Airlines"),
    ).toBeInTheDocument();
    expect(
        within(resumen).getByText("Casa Andina Cusco"),
    ).toBeInTheDocument();
    expect(
        within(resumen).getByText(/Fechas del paquete:/),
    ).toBeInTheDocument();
    expect(
        within(resumen).getByText(/Total estimado para 5 noches/),
    ).toBeInTheDocument();

    // 499.990 del vuelo + 5 noches x 50.000 por noche
    expect(
        within(resumen).getByText(formatearPrecio(749990, "CLP")),
    ).toBeInTheDocument();
});

test("usa el singular cuando el hotel corresponde a una noche", () => {
    const hotelDeUnaNoche = {
        ...hotelBase,
        fechaEntrada: "2026-11-10",
        fechaSalida: "2026-11-11",
    };

    render(
        <ResumenViaje
            destinoNombre="Cusco"
            vuelo={vueloBase}
            hotel={hotelDeUnaNoche}
        />,
    );

    expect(
        screen.getByText(/Total estimado para 1 noche/),
    ).toBeInTheDocument();
    expect(
        screen.getByText(formatearPrecio(549990, "CLP")),
    ).toBeInTheDocument();
});

test("no calcula el total si los precios tienen monedas diferentes", () => {
    const hotelEnDolares = {
        ...hotelBase,
        moneda: "USD",
    };

    render(
        <ResumenViaje
            destinoNombre="Cusco"
            vuelo={vueloBase}
            hotel={hotelEnDolares}
        />,
    );

    expect(
        screen.getByText(
            /No se puede calcular el total porque los precios están en monedas diferentes/,
        ),
    ).toBeInTheDocument();
    expect(
        screen.queryByText(/Total estimado para/),
    ).not.toBeInTheDocument();
});

test("muestra un aviso si las fechas del hotel no permiten calcular las noches", () => {
    const hotelConFechasInvertidas = {
        ...hotelBase,
        fechaEntrada: "2026-11-15",
        fechaSalida: "2026-11-10",
    };

    render(
        <ResumenViaje
            destinoNombre="Cusco"
            vuelo={vueloBase}
            hotel={hotelConFechasInvertidas}
        />,
    );

    expect(
        screen.getByText(
            "No se pudo calcular la cantidad de noches del alojamiento.",
        ),
    ).toBeInTheDocument();
});