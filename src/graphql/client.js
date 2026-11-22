import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { GRAPHQL_ENDPOINT } from "./endpoint.js";

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
  // caché de apollo para guardar respuestas de graphql
  // Los mocks no incluyen __typename
  cache: new InMemoryCache({ addTypename: false }),
});