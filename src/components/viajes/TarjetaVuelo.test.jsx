import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import TarjetaVuelo from "./TarjetaVuelo.jsx";
import {
    formatearFecha,
    formatearPrecio,
} from "../../utils/formato.js";

const vueloBase = {
    id: "vuelo-latam-cusco",
    aerolinea: "LATAM Airlines",
    origen: "Santiago",
    destino: "Cusco",
    fechaSalida: "2026-11-09",
    fechaLlegada: "2026-11-10",
    precio: 499990,
    moneda: "CLP",
    asientosDisponibles: 3,
};

test("muestra los datos del vuelo y permite seleccionarlo", async () => {
    const user = userEvent.setup();
    const onSeleccionar = vi.fn();

    render(
        <TarjetaVuelo
            vuelo={vueloBase}
            seleccionado={false}
            onSeleccionar={onSeleccionar}
        />,
    );

    expect(
        screen.getByRole("heading", { name: "LATAM Airlines" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Santiago a Cusco")).toBeInTheDocument();
    expect(screen.getByText("3 asientos disponibles")).toBeInTheDocument();

    expect(
        screen.getByText(formatearFecha(vueloBase.fechaSalida)),
    ).toBeInTheDocument();
    expect(
        screen.getByText(formatearFecha(vueloBase.fechaLlegada)),
    ).toBeInTheDocument();
    expect(
        screen.getByText(
            formatearPrecio(vueloBase.precio, vueloBase.moneda),
        ),
    ).toBeInTheDocument();

    const boton = screen.getByRole("button", {
        name: "Seleccionar vuelo",
    });

    expect(boton).toHaveAttribute("aria-pressed", "false");
    expect(boton).toBeEnabled();

    await user.click(boton);

    expect(onSeleccionar).toHaveBeenCalledWith(vueloBase.id);
});

test("deshabilita la selección de un vuelo sin asientos", () => {
    const vueloSinAsientos = {
        ...vueloBase,
        asientosDisponibles: 0,
    };

    render(
        <TarjetaVuelo
            vuelo={vueloSinAsientos}
            seleccionado={false}
            onSeleccionar={vi.fn()}
        />,
    );

    expect(screen.getByText("Sin asientos disponibles")).toBeInTheDocument();
    expect(
        screen.getByRole("button", { name: "Seleccionar vuelo" }),
    ).toBeDisabled();
});

test("permite quitar un vuelo seleccionado aunque no tenga asientos disponibles", async () => {
    const user = userEvent.setup();
    const onSeleccionar = vi.fn();

    const vueloSinAsientos = {
        ...vueloBase,
        asientosDisponibles: 0,
    };

    render(
        <TarjetaVuelo
            vuelo={vueloSinAsientos}
            seleccionado={true}
            onSeleccionar={onSeleccionar}
        />,
    );

    const boton = screen.getByRole("button", { name: "Quitar vuelo" });

    expect(boton).toHaveAttribute("aria-pressed", "true");
    expect(boton).toBeEnabled();

    await user.click(boton);

    expect(onSeleccionar).toHaveBeenCalledWith(vueloBase.id);
});