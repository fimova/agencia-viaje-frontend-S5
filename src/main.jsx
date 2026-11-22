import { ApolloProvider } from "@apollo/client/react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { apolloClient } from "./graphql/client.js";
import "./index.css";

async function iniciarAplicacion() {
  const mocksHabilitados =
    import.meta.env.DEV || import.meta.env.VITE_MSW_ENABLED !== "false";

  if (mocksHabilitados) {
    const { worker } = await import("./mocks/browser.js");

    await worker.start({
      onUnhandledRequest: "bypass", // si una petición no coincide con ningún handler, MSW la deja pasar
      serviceWorker: {
        url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
        options: { scope: import.meta.env.BASE_URL },
      },
    });
  }

  const elementoRaiz = document.getElementById("root");

  if (!elementoRaiz) {
    throw new Error("No se encontró el elemento raíz de la aplicación.");
  }

  const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  createRoot(elementoRaiz).render(
    <ApolloProvider client={apolloClient}>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </ApolloProvider>,
  );
}

iniciarAplicacion().catch((error) => {
  console.error("No se pudo iniciar la aplicación:", error);

  const elementoRaiz = document.getElementById("root");

  if (elementoRaiz) {
    elementoRaiz.textContent =
      "No se pudo iniciar la aplicación. Revisa la consola del navegador.";
  }
});