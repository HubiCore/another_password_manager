import { HeroUINativeProvider } from "heroui-native";
import type { JSX } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useUniwind } from "uniwind";
import { SettingsProvider, useSettings } from "@/components/SettingsContext";
import CustomDrawer from "@/components/CustomDrawer";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import "../global.css";

export default function RootLayout(): JSX.Element {
  return (
    <SettingsProvider>
      <App />
    </SettingsProvider>
  );
}

function App(): JSX.Element {
  const { settings } = useSettings();
  const isDark = useUniwind().theme === "dark";

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider config={{ animation: settings.reduceMotion ? "disable-all" : undefined }}>
        <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
        <StatusBar style={isDark ? "light" : "dark"} />
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#000" : "#fff" }} edges={["top", "bottom"]}>
            <Drawer drawerContent={() => <CustomDrawer />}
              screenOptions={{
                //headerTransparent: true,
                headerStyle: { backgroundColor: isDark ? "#000" : "#fff", height: 20 },
                headerTintColor: isDark ? "#fff" : "#000",
                //headerTitleStyle: { color: "#fff" },
              }}
            >
              <Drawer.Screen name="index" options={{ title: "" }} />
              <Drawer.Screen name="OldStartScreen" options={{ title: "" }} />
              <Drawer.Screen name="tester" options={{ title: "" }} />
              <Drawer.Screen name="news" options={{ title: "" }} />
              <Drawer.Screen name="2fa" options={{ title: "" }} />
              <Drawer.Screen name="Authors" options={{ title: "", swipeEnabled: false }} />
              <Drawer.Screen name="Generator" options={{ title: "" }} />
              <Drawer.Screen name="Settings" options={{ title: "" }} />
            </Drawer>
          </SafeAreaView>
        </SafeAreaProvider>
        </ThemeProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView >
  );
}
