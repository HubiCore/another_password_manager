import { Stack } from "expo-router";
import { useSettings } from "@/components/SettingsContext";

export default function NewsStackLayout() {
  const { settings } = useSettings();

  return (
    <Stack 
      screenOptions={{
        headerShown: false,
        animation: settings.reduceMotion ? "none" : "default",
      }}
    >
      <Stack.Screen name="NewsScreen" options={{ title: "" }}/>
      <Stack.Screen name="NewsDetails" options={{ title: "" }} />
    </Stack>
  );
}