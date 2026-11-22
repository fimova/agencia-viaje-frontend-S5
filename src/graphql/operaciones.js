import { gql } from "@apollo/client";

// solicita vuelos y hoteles del mismo destino en una sola operación graphql
export const OBTENER_OPCIONES_DESTINO = gql`
  query ObtenerOpcionesDestino(
    $destinoId: ID!
    $simularError: Boolean = false
    $simularErrorTransitorio: Boolean = false
  ) {
    opcionesDestino(
      destinoId: $destinoId
      simularError: $simularError
      simularErrorTransitorio: $simularErrorTransitorio
    ) {
      destinoId

      vuelos {
        id
        aerolinea
        origen
        destino
        fechaSalida
        fechaLlegada
        precio
        moneda
        asientosDisponibles
      }

      hoteles {
        id
        nombre
        categoria
        fechaEntrada
        fechaSalida
        precioPorNoche
        moneda
        habitacionesDisponibles
      }
    }
  }
`;