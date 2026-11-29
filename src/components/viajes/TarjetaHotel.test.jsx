import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import TarjetaHotel from "./TarjetaHotel.jsx";
import {
    formatearFecha,
    formatearPrecio,
} from "../../utils/formato.js";

const hotelBase = {
    id: "hotel-casa-andina-cusco",
    nombre: "Casa Andina Cusco",
    categoria: "Hotel boutique",
    fechaEntrada: "2026-11-10",
    fechaSalida: "2026-11-15",
    precioPorNoche: 50000,
    moneda: "CLP",
    habitacionesDisponibles: 4,
};

test("muestra los datos del paquete y permite seleccionar el hotel", async () => {
    const user = userEvent.setup();
    const onSeleccionar = vi.fn();

    render(
        <TarjetaHotel
            hotel={hotelBase}
            seleccionado={false}
            onSeleccionar={onSeleccionar}
        />,
    );

    expect(
        screen.getByRole("heading", { name: "Casa Andina Cusco" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Hotel boutique")).toBeInTheDocument();
    expect(
        screen.getByText("4 habitaciones disponibles"),
    ).toBeInTheDocument();
    expect(
        screen.getByText("Paquete de alojamiento con fechas fijas"),
    ).toBeInTheDocument();

    const bloqueFechas = screen
        .getByText("Paquete de alojamiento con fechas fijas")
        .parentElement;

    expect(bloqueFechas).toHaveTextContent("Entrada:");
    expect(bloqueFechas).toHaveTextContent("Salida:");
    expect(bloqueFechas).toHaveTextContent(
        formatearFecha(hotelBase.fechaEntrada),
    );
    expect(bloqueFechas).toHaveTextContent(
        formatearFecha(hotelBase.fechaSalida),
    );

    expect(
        screen.getByText(
            `${formatearPrecio(
                hotelBase.precioPorNoche,
                hotelBase.moneda,
            )} por noche`,
        ),
    ).toBeInTheDocument();

    const boton = screen.getByRole("button", {
        name: "Seleccionar hotel",
    });

    expect(boton).toHaveAttribute("aria-pressed", "false");
    expect(boton).toBeEnabled();

    await user.click(boton);

    expect(onSeleccionar).toHaveBeenCalledWith(hotelBase.id);
});

test("deshabilita la selección de un hotel sin habitaciones", () => {
    const hotelSinHabitaciones = {
        ...hotelBase,
        habitacionesDisponibles: 0,
    };

    render(
        <TarjetaHotel
            hotel={hotelSinHabitaciones}
            seleccionado={false}
            onSeleccionar={vi.fn()}
        />,
    );

    expect(
        screen.getByText("Sin habitaciones disponibles"),
    ).toBeInTheDocument();
    expect(
        screen.getByRole("button", { name: "Seleccionar hotel" }),
    ).toBeDisabled();
});

test("permite quitar un hotel seleccionado aunque no tenga habitaciones disponibles", async () => {
    const user = userEvent.setup();
    const onSeleccionar = vi.fn();

    const hotelSinHabitaciones = {
        ...hotelBase,
        habitacionesDisponibles: 0,
    };

    render(
        <TarjetaHotel
            hotel={hotelSinHabitaciones}
            seleccionado={true}
            onSeleccionar={onSeleccionar}
        />,
    );

    const boton = screen.getByRole("button", { name: "Quitar hotel" });

    expect(boton).toHaveAttribute("aria-pressed", "true");
    expect(boton).toBeEnabled();

    await user.click(boton);

    expect(onSeleccionar).toHaveBeenCalledWith(hotelBase.id);
});