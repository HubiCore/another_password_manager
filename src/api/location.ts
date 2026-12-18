import * as Location from "expo-location";

const IP_URL = "https://api.ipify.org?format=json";
const TIMEOUT_MS = 8000;

export type LocationEntry = {
  id: string;
  ip: string;
  latitude: number;
  longitude: number;
  city?: string;
  createdAt: Date;
};

async function fetchPublicIp(): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(IP_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { ip } = (await res.json()) as { ip: string };
    return ip;
  } catch {
    throw new Error("Nie udało się pobrać IP. Sprawdź połączenie z internetem.");
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPosition(): Promise<Location.LocationObjectCoords> {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) throw new Error("Brak zgody na dostęp do lokalizacji.");

  try {
    const { coords } = await Location.getCurrentPositionAsync();
    return coords;
  } catch {
    throw new Error("Nie udało się pobrać lokalizacji. Sprawdź, czy GPS jest włączony.");
  }
}

async function fetchCity(latitude: number, longitude: number): Promise<string | undefined> {
  try {
    const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
    return address?.city ?? undefined;
  } catch {
    return undefined;
  }
}

export async function fetchLocationEntry(): Promise<LocationEntry> {
  const { latitude, longitude } = await fetchPosition();
  const [ip, city] = await Promise.all([fetchPublicIp(), fetchCity(latitude, longitude)]);
  const createdAt = new Date();

  return { id: String(createdAt.getTime()), ip, latitude, longitude, city, createdAt };
}
