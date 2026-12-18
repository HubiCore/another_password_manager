import { HeroUINativeProvider } from "heroui-native";
import type { JSX } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import CustomDrawer from "@/components/CustomDrawer";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout(): JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }} edges={["top", "bottom"]}>
            <Drawer
              drawerContent={() => <CustomDrawer />}
              screenOptions={{
                //headerTransparent: true,
                headerStyle: { backgroundColor: "#000", height: 20 },
                headerTintColor: "#fff",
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
              <Drawer.Screen name="history" options={{ title: "" }} />
            </Drawer>
          </SafeAreaView>
        </SafeAreaProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
