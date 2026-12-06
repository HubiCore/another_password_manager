import Constants from "expo-constants";
import { Platform } from "react-native";

// TODO: ustawić jakiś port
const API_PORT = 8080;

function detectDevHost(): string | null {
  const hostUri = Constants.expoConfig?.hostUri;
  if (!hostUri) return null;
  const host = hostUri.split(":")[0];
  if (host.endsWith(".exp.direct")) return null;
  return host;
}

function fallbackHost(): string {
  return Platform.OS === "android" ? "10.0.2.2" : "localhost";
}

export const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? `http://${detectDevHost() ?? fallbackHost()}:${API_PORT}`;
