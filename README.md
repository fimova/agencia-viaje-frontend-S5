# Sumativa semana 5: ViajAndes - Agencia de viaje

Aplicación web de una agencia de viajes donde se pueden explorar destinos y consultar vuelos y hoteles
disponibles.

## Tecnologías

- React
- Vite
- React Router
- Tailwind CSS
- Apollo Client
- GraphQL
- MSW (Mock Service Worker)

## Requisitos

- Node.js
- npm

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la dirección que indique Vite, normalmente:

```text
http://localhost:5173
```

No se necesita iniciar un servidor REST o GraphQL por separado. MSW intercepta las peticiones y devuelve
los datos simulados.

## Funcionalidades

- Consulta los destinos disponibles mediante una API REST simulada
- Cada destino incluye su país, una descripción y actividades populares
- Al elegir un destino, consulta sus vuelos y hoteles mediante GraphQL
- Muestra información de precios, fechas y disponibilidad
- Permite navegar entre el catálogo y el detalle sin recargar la página
- Incluye indicadores de carga, mensajes de error y opciones para reintentar

## Cómo se organiza la consulta de datos

### REST: destinos

El catálogo de destinos se solicita desde `src/api.js` mediante `fetch`:

```text
GET /api/destinos
```

Los handlers que simulan esta ruta están en `src/mocks/handlers.js`.

La lista se guarda en una caché sencilla en memoria para no volver a solicitarla al navegar de 
regreso al catálogo. Esta caché se reinicia al recargar la página completa.

### GraphQL: vuelos y hoteles

Al abrir un destino, Apollo consulta el endpoint:

```text
POST /graphql
```

La operación se define en `src/graphql/operaciones.js`. Una sola consulta solicita los vuelos 
y los hoteles de ese destino.

Apollo administra el estado de la consulta y expone sus resultados en `data`, `loading` 
y `error`. También incluye una caché en memoria, configurada en `src/graphql/client.js`.

Los handlers REST y GraphQL se encuentran en `src/mocks/handlers.js`. El worker se inicia 
antes de montar React, en `src/main.jsx`.

## Rutas de la aplicación

| Ruta | Contenido |
|---|---|
| `/` | Catálogo de destinos |
| `/destinos/:id` | Información del destino, vuelos y hoteles |
| Cualquier otra ruta | Página no encontrada |

## Probar errores simulados

Los errores se prueban abriendo estas direcciones. Si Vite muestra un puerto distinto 
de `5173`, se debe reemplazar en los ejemplos por el puerto que indique la terminal.

### Errores REST

| Prueba | Dirección | Resultado esperado |
|---|---|---|
| Destinos normales | `http://localhost:5173/` | Se muestran los destinos |
| Error 404 | `http://localhost:5173/?error=404` | Se muestra un mensaje de error |
| Error 500 | `http://localhost:5173/?error=500` | Se muestra un mensaje de error del servidor |
| Error transitorio | `http://localhost:5173/?error=500-una-vez` | La primera consulta falla, al pulsar **Reintentar** la consulta funciona |

El error transitorio REST se recuerda en el handler de MSW durante la sesión de la página. Si 
se recarga toda la aplicación, vuelve a ser el primer intento.

### Errores GraphQL

| Prueba | Dirección | Resultado esperado |
|---|---|---|
| Vuelos y hoteles normales | `http://localhost:5173/destinos/cusco` | Se muestran las opciones de viaje |
| Error persistente | `http://localhost:5173/destinos/cusco?error=graphql` | Se muestra el error de GraphQL |
| Error transitorio | `http://localhost:5173/destinos/cusco?error=graphql-una-vez` | La primera consulta falla, al pulsar **Reintentar** la consulta funciona |

También se pueden probar los botones de simulación de error disponibles en el detalle del destino.

El error GraphQL persistente seguirá apareciendo al reintentar mientras el parámetro `error=graphql` 
esté activo. Se debe usar **Quitar error de prueba** o eliminar el parámetro de la dirección para 
volver a la consulta normal.

## Ver las peticiones y respuestas

1. Abrir las herramientas del navegador
2. Seleccionar **Network/Red**
3. Activar el filtro **Fetch/XHR**
4. Abrir la página de un destino
5. Seleccionar la petición `/graphql`
6. Revisar **Payload** para ver la consulta y las variables
7. Revisar **Response** o **Preview** para ver los datos o el error

Una respuesta correcta de GraphQL contiene una propiedad `data` con `opcionesDestino`, 
y dentro de ella las listas `vuelos` y `hoteles`.

Un error GraphQL puede aparecer con estado HTTP `200` y una propiedad `errors` en la respuesta. 
Eso significa que la petición HTTP llegó correctamente, pero GraphQL no pudo completar la consulta. 
Apollo detecta ese campo y lo entrega a la interfaz mediante su propiedad `error`.

## Caché y navegación

- Los destinos REST se guardan en una variable en memoria de `src/api.js`
- Apollo usa `InMemoryCache` para los datos GraphQL
- Ambas cachés se reinician al recargar la página completa
- React Router permite navegar entre las vistas sin recargar el documento

## Compilar el proyecto

Para comprobar que la aplicación compila:

```bash
npm run build
```

Vite genera los archivos de producción en `dist/`. Para probar esa versión localmente:

```bash
npm run preview
```

El worker de MSW se genera en `public/mockServiceWorker.js` y no debe editarse manualmente

## Pruebas

El proyecto utiliza **Vitest** con **React Testing Library** y `user-event`. Se eligió Vitest como 
alternativa a Jest porque el proyecto usa Vite, de acuerdo con la opción permitida en la asignatura.

Las pruebas cubren:

- **Integración (`src/App.test.jsx`):** carga de destinos mediante REST, consulta de vuelos y hoteles 
mediante GraphQL, selección y deselección de opciones, errores simulados y rutas inexistentes.
- **Componentes:** visualización, disponibilidad e interacciones de las tarjetas de vuelo y hotel, y cálculo del resumen del viaje.

**MSW** simula las respuestas REST y GraphQL en las pruebas de integración.
Las pruebas unitarias de componentes los renderizan con datos de ejemplo.

Para ejecutar las pruebas:

```bash
npm run test
```

Para generar el reporte de cobertura:

```bash
npm run test:coverage
```

El comando muestra el resumen en la terminal y genera también un informe HTML en `coverage/index.html`.
La configuración fija un mínimo global del 50% para statements, functions y lines.

Captura de pantalla con cobertura tras ejecutar los tests (29-11-2026):

![Resumen de cobertura de las pruebas](docs/imagenes/coverage_29112026.png)