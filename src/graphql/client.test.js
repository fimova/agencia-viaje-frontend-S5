import { ApolloClient, InMemoryCache } from "@apollo/client";
import { expect, test } from "vitest";

import { apolloClient } from "./client.js";

test("crea el cliente Apollo con una caché", () => {
    expect(apolloClient).toBeInstanceOf(ApolloClient);
    expect(apolloClient.cache).toBeInstanceOf(InMemoryCache);
});