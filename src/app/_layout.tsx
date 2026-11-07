//import { Stack } from "expo-router";
import { HeroUINativeProvider } from "heroui-native";
import type { JSX } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import CustomDrawer from "@/components/CustomDrawer";
import "../global.css";

export default function RootLayout(): JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <Drawer drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
            //headerTransparent: true,
            headerStyle: { backgroundColor: "#000", height: 20 },
            headerTintColor: "#fff",
            headerTitleStyle: { color: "#fff" },
          }}
        >
          <Drawer.Screen name="index" options={{ title: "" }} />
          <Drawer.Screen name="start_screen" options={{ title: "" }} />
          <Drawer.Screen name="settings" options={{ title: "Ustawienia" }} />
        </Drawer>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
