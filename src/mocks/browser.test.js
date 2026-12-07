import { expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    setupWorker: vi.fn(() => ({ start: vi.fn() })),
}));

vi.mock("msw/browser", () => ({
    setupWorker: mocks.setupWorker,
}));

// comprueba que browser.js conecta los handlers y exporta el worker devuelto
test("crea el worker de MSW con los handlers de la aplicación", async () => {
    const { worker } = await import("./browser.js");

    expect(mocks.setupWorker).toHaveBeenCalledTimes(1);
    expect(mocks.setupWorker.mock.calls[0].length).toBeGreaterThan(0);
    expect(worker).toBe(mocks.setupWorker.mock.results[0].value);
});