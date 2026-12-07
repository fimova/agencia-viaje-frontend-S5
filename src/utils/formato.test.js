import { describe, expect, test } from "vitest";
import { formatearFecha, formatearPrecio } from "./formato.js";

describe("formatearPrecio", () => {
    test("usa CLP por defecto y redondea el precio", () => {
        expect(formatearPrecio(12345.6)).toBe("CLP 12.346");
    });

    test("permite indicar otra moneda", () => {
        expect(formatearPrecio(12345.6, "USD")).toBe("USD 12.346");
    });
});

describe("formatearFecha", () => {
    test("indica cuando no se recibe una fecha", () => {
        expect(formatearFecha(null)).toBe("Fecha no disponible");
        expect(formatearFecha("")).toBe("Fecha no disponible");
    });

    test("devuelve el texto original cuando la fecha es inválida", () => {
        expect(formatearFecha("fecha-no-valida")).toBe("fecha-no-valida");
        expect(formatearFecha("2026-00-09")).toBe("2026-00-09");
        expect(formatearFecha("2026-11-00")).toBe("2026-11-00");
    });

    test("formatea una fecha válida", () => {
        expect(formatearFecha("2026-11-09")).toBe(
            "9 de noviembre de 2026",
        );
    });
});