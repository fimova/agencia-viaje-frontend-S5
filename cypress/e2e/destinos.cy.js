/* global describe, it, cy */

describe("Flujo de viajes en ViajAndes", () => {
    const selectores = {
        tarjetaDestino: '[data-cy="tarjeta-destino"]',
        abrirDestino: '[data-cy="abrir-destino"]',
        tarjetaVuelo: '[data-cy="tarjeta-vuelo"]',
        nombreAerolinea: '[data-cy="nombre-aerolinea"]',
        seleccionarVuelo: '[data-cy="seleccionar-vuelo"]',
        tarjetaHotel: '[data-cy="tarjeta-hotel"]',
        nombreHotel: '[data-cy="nombre-hotel"]',
        seleccionarHotel: '[data-cy="seleccionar-hotel"]',
        resumen: '[data-cy="resumen-viaje"]',
        reintentar: '[data-cy="reintentar"]',
        nombreDestino: '[data-cy="nombre-destino"]',
    };

    // prueba 1
    it("muestra los destinos disponibles", () => {
        cy.visit("/");

        cy.get(selectores.tarjetaDestino).should("have.length", 3);

        ["Cusco", "Santiago", "Buenos Aires"].forEach((nombre) => {
            cy.contains(selectores.tarjetaDestino, nombre)
                .should("be.visible")
                .find(selectores.abrirDestino)
                .should("be.visible");
        });
    });

    // prueba 2
    it("permite abrir Cusco y consultar sus vuelos y hoteles", () => {
        cy.visit("/");

        cy.contains(selectores.tarjetaDestino, /Cusco/i)
            .find(selectores.abrirDestino)
            .click();

        cy.location("pathname").should("eq", "/destinos/cusco");
        cy.get(selectores.nombreDestino).should("contain.text", "Cusco");
        cy.contains(selectores.nombreAerolinea, "LATAM Airlines").should("be.visible");
        cy.contains(selectores.nombreHotel, "Casa Andina Cusco").should("be.visible");
    });

    // prueba 3
    it("permite seleccionar y deseleccionar un vuelo y un hotel", () => {
        cy.visit("/destinos/cusco");

        cy.contains(selectores.nombreAerolinea, "LATAM Airlines")
            .closest(selectores.tarjetaVuelo)
            .find(selectores.seleccionarVuelo)
            .click();

        cy.contains(selectores.nombreHotel, "Casa Andina Cusco")
            .closest(selectores.tarjetaHotel)
            .find(selectores.seleccionarHotel)
            .click();

        cy.contains(selectores.nombreAerolinea, "LATAM Airlines")
            .closest(selectores.tarjetaVuelo)
            .find(selectores.seleccionarVuelo)
            .should("have.attr", "aria-pressed", "true");

        cy.contains(selectores.nombreHotel, "Casa Andina Cusco")
            .closest(selectores.tarjetaHotel)
            .find(selectores.seleccionarHotel)
            .should("have.attr", "aria-pressed", "true");

        cy.get(selectores.resumen)
            .should("contain.text", "LATAM Airlines")
            .and("contain.text", "Casa Andina Cusco")
            .and("contain.text", "Total estimado para 5 noches")
            .and("contain.text", "749.990");

        cy.contains(selectores.nombreAerolinea, "LATAM Airlines")
            .closest(selectores.tarjetaVuelo)
            .find(selectores.seleccionarVuelo)
            .click();

        cy.get(selectores.resumen)
            .should("contain.text", "Aún no se ha seleccionado un vuelo.")
            .and(
                "contain.text",
                "Selecciona un vuelo y un hotel para ver el total estimado.",
            );

        cy.contains(selectores.nombreHotel, "Casa Andina Cusco")
            .closest(selectores.tarjetaHotel)
            .find(selectores.seleccionarHotel)
            .click();

        cy.get(selectores.resumen).should(
            "contain.text",
            "Aún no se ha seleccionado un hotel.",
        );
    });

    // prueba 4
    it("recupera la consulta GraphQL al reintentar", () => {
        cy.visit("/destinos/cusco?error=graphql-una-vez");

        cy.contains(/No se pudieron cargar los vuelos y hoteles/i).should(
            "be.visible",
        );
        cy.get(selectores.reintentar).should("be.visible").click();

        cy.contains(selectores.nombreAerolinea, "LATAM Airlines").should("be.visible");
        cy.contains(selectores.nombreHotel, "Casa Andina Cusco").should("be.visible");
    });

    // prueba 5
    it("recupera la carga de destinos REST al reintentar", () => {
        cy.visit("/destinos/cusco?error=500-una-vez");

        cy.get(selectores.reintentar).should("be.visible").click();

        cy.get(selectores.nombreDestino).should("contain.text", "Cusco");
        cy.contains(selectores.nombreAerolinea, "LATAM Airlines").should("be.visible");
    });
});