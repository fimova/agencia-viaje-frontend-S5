import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const dependencias = vi.hoisted(() => ({
    crearRaiz: vi.fn(),
    iniciarWorker: vi.fn(),
}));

vi.mock("react-dom/client", () => ({
    createRoot: dependencias.crearRaiz,
}));

vi.mock("./mocks/browser.js", () => ({
    worker: { start: dependencias.iniciarWorker },
}));

vi.mock("@apollo/client/react", () => ({
    ApolloProvider: function ApolloProviderSimulado({ children }) {
        return children;
    },
}));

vi.mock("react-router", () => ({
    BrowserRouter: function BrowserRouterSimulado({ children }) {
        return children;
    },
}));

vi.mock("./App.jsx", () => ({
    default: function AppSimulada() {
        return null;
    },
}));

vi.mock("./graphql/client.js", () => ({
    apolloClient: {},
}));

vi.mock("./index.css", () => ({}));

let raizReact;

async function importarPuntoDeEntrada() {
    await import("./main.jsx");
}

beforeEach(() => {
    vi.resetModules();

    vi.stubEnv("DEV", true);
    vi.stubEnv("VITE_MSW_ENABLED", "true");
    vi.stubEnv("BASE_URL", "/agencia-viaje-frontend-S5/");

    document.body.innerHTML = '<div id="root"></div>';

    raizReact = { render: vi.fn() };

    dependencias.crearRaiz.mockReset().mockReturnValue(raizReact);
    dependencias.iniciarWorker.mockReset().mockResolvedValue(undefined);

    vi.spyOn(console, "error").mockImplementation(() => { });
});

afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
});

describe("inicio de la aplicación", () => {
    test("inicia MSW en desarrollo y monta la app bajo el basename configurado", async () => {
        const elementoRaiz = document.getElementById("root");

        await importarPuntoDeEntrada();

        await vi.waitFor(() => {
            expect(dependencias.crearRaiz).toHaveBeenCalledWith(elementoRaiz);
        });

        expect(dependencias.iniciarWorker).toHaveBeenCalledWith({
            onUnhandledRequest: "bypass",
            serviceWorker: {
                url: "/agencia-viaje-frontend-S5/mockServiceWorker.js",
                options: { scope: "/agencia-viaje-frontend-S5/" },
            },
        });

        expect(raizReact.render).toHaveBeenCalledTimes(1);

        const elementoApollo = raizReact.render.mock.calls[0][0];
        const elementoRouter = elementoApollo.props.children;

        expect(elementoRouter.props.basename).toBe(
            "/agencia-viaje-frontend-S5",
        );
    });

    test("permite habilitar MSW fuera del modo desarrollo", async () => {
        vi.stubEnv("DEV", false);
        vi.stubEnv("VITE_MSW_ENABLED", "true");

        await importarPuntoDeEntrada();

        await vi.waitFor(() => {
            expect(dependencias.crearRaiz).toHaveBeenCalled();
        });

        expect(dependencias.iniciarWorker).toHaveBeenCalledTimes(1);
    });

    test("omite MSW cuando está desactivado y usa / como basename", async () => {
        vi.stubEnv("DEV", false);
        vi.stubEnv("VITE_MSW_ENABLED", "false");
        vi.stubEnv("BASE_URL", "/");

        await importarPuntoDeEntrada();

        await vi.waitFor(() => {
            expect(dependencias.crearRaiz).toHaveBeenCalled();
        });

        expect(dependencias.iniciarWorker).not.toHaveBeenCalled();

        const elementoApollo = raizReact.render.mock.calls[0][0];
        const elementoRouter = elementoApollo.props.children;

        expect(elementoRouter.props.basename).toBe("/");
    });

    test("registra un error si no existe el elemento raíz", async () => {
        vi.stubEnv("DEV", false);
        vi.stubEnv("VITE_MSW_ENABLED", "false");
        document.body.innerHTML = "";

        await importarPuntoDeEntrada();

        await vi.waitFor(() => {
            expect(console.error).toHaveBeenCalledWith(
                "No se pudo iniciar la aplicación:",
                expect.objectContaining({
                    message:
                        "No se encontró el elemento raíz de la aplicación.",
                }),
            );
        });

        expect(dependencias.crearRaiz).not.toHaveBeenCalled();
    });

    test("muestra un mensaje si MSW no logra iniciarse", async () => {
        const error = new Error("Fallo de inicio de MSW");
        const elementoRaiz = document.getElementById("root");

        dependencias.iniciarWorker.mockRejectedValueOnce(error);

        await importarPuntoDeEntrada();

        await vi.waitFor(() => {
            expect(elementoRaiz.textContent).toBe(
                "No se pudo iniciar la aplicación. Revisa la consola del navegador.",
            );
        });

        expect(console.error).toHaveBeenCalledWith(
            "No se pudo iniciar la aplicación:",
            error,
        );
        expect(dependencias.crearRaiz).not.toHaveBeenCalled();
    });
});