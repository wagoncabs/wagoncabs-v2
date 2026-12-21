import { Client, createClient } from "@prismicio/client";

const REPOSITORY = import.meta.env.PUBLIC_PRISMIC_REPOSITORY;
const ACCESS_TOKEN = import.meta.env.PUBLIC_PRISMIC_ACCESS_TOKEN;
let prismicClient: Client;

export function getClient() {
  if (!prismicClient) {
    prismicClient = initializeClient();
  }

  return prismicClient;
}

function initializeClient() {
  checkCredentials();
  return createClient(REPOSITORY, {
    accessToken: ACCESS_TOKEN,
    documentAPIEndpoint: "https://wagoncabs.cdn.prismic.io/api/v2",
  });
}

function checkCredentials() {
  if (!REPOSITORY || !ACCESS_TOKEN) {
    throw new Error("Prismic Credentials Not Set");
  }
}
