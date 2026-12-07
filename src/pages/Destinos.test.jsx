import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";

import Destinos from "./Destinos.jsx";
import useDestinos from "../hooks/useDestinos.js";

vi.mock("../hooks/useDestinos.js", () => ({
    default: vi.fn(),
}));

vi.mock("../components/destinos/PresentacionAgencia.jsx", () => ({
    default: () => <div>Presentación de la agencia</div>,
}));

vi.mock("../components/destinos/ListaDestinos.jsx", () => ({
    default: function ListaDestinosSimulada({
        destinos,
        cargando,
        error,
        onReintentar,
        onDesactivarError,
    }) {
        return (
            <section>
                <p data-testid="estado-lista">
                    {cargando
                        ? "Cargando"
                        : error?.message ?? `${destinos.length} destinos`}
                </p>

                <button type="button" onClick={onReintentar}>
                    Reintentar consulta
                </button>

                {onDesactivarError && (
                    <button type="button" onClick={onDesactivarError}>
                        Quitar error simulado
                    </button>
                )}
            </section>
        );
    },
}));

function BusquedaActual() {
    const { search } = useLocation();

    return <output data-testid="busqueda-actual">{search}</output>;
}

function renderizarPagina(ruta) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <Destinos />
            <BusquedaActual />
        </MemoryRouter>,
    );
}

beforeEach(() => {
    useDestinos.mockReset();
});

test("permite quitar el error REST y conserva los demás parámetros", async () => {
    const user = userEvent.setup();
    const reintentar = vi.fn();

    useDestinos.mockReturnValue({
        destinos: [],
        cargando: false,
        error: new Error("Error REST simulado"),
        reintentar,
    });

    renderizarPagina("/?error=500&utm_source=lista-destinos");

    expect(useDestinos).toHaveBeenCalledWith("500");
    expect(screen.getByTestId("busqueda-actual")).toHaveTextContent(
        "?error=500&utm_source=lista-destinos",
    );

    await user.click(
        screen.getByRole("button", { name: "Reintentar consulta" }),
    );
    expect(reintentar).toHaveBeenCalledTimes(1);

    await user.click(
        screen.getByRole("button", { name: "Quitar error simulado" }),
    );

    await waitFor(() => {
        expect(screen.getByTestId("busqueda-actual")).toHaveTextContent(
            "?utm_source=lista-destinos",
        );
    });

    expect(useDestinos).toHaveBeenLastCalledWith("");
    expect(
        screen.queryByRole("button", { name: "Quitar error simulado" }),
    ).not.toBeInTheDocument();
});

test("no activa la simulación REST para un parámetro de error ajeno a REST", () => {
    useDestinos.mockReturnValue({
        destinos: [],
        cargando: false,
        error: null,
        reintentar: vi.fn(),
    });

    renderizarPagina("/?error=graphql&utm_source=lista-destinos");

    expect(useDestinos).toHaveBeenCalledWith("");
    expect(
        screen.queryByRole("button", { name: "Quitar error simulado" }),
    ).not.toBeInTheDocument();

    // La página no elimina el parámetro; simplemente no lo trata como error REST.
    expect(screen.getByTestId("busqueda-actual")).toHaveTextContent(
        "?error=graphql&utm_source=lista-destinos",
    );
});