import { Stack } from "expo-router";

export default function NewsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="NewsScreen" options={{ title: "" }} />
      <Stack.Screen name="NewsDetails" options={{ title: "" }} />
    </Stack>
  );
}
