const apiBaseUrl = import.meta.env.VITE_API_URL;

if (!apiBaseUrl) {
  throw new Error("VITE_API_URL must be configured.");
}

const parsedApiBaseUrl = new URL(apiBaseUrl);

if (import.meta.env.PROD && parsedApiBaseUrl.protocol !== "https:") {
  throw new Error("VITE_API_URL must use HTTPS in production.");
}

export const API_BASE_URL = apiBaseUrl.replace(/\/+$/, "");
