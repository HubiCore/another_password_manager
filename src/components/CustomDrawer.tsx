import { DrawerContentScrollView, type DrawerContentComponentProps } from "@react-navigation/drawer";
import { View } from "react-native";
import MenuButton from "./MenuButton";

function CustomDrawer(_props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView className="bg-black" contentContainerStyle={{ backgroundColor: "#000", flexGrow: 1 }}>
      <View className="gap-2 p-4">
        <MenuButton iconName="home" buttonLabel="Home" href="/start_screen" />
        <MenuButton iconName="key-outline" buttonLabel="Passwords" color="emerald" href="/start_screen" />
        <MenuButton iconName="shield-checkmark-outline" buttonLabel="2fa" color="amber" href="/" />
        <MenuButton iconName="warning-outline" buttonLabel="Data leaks" color="fuchsia" href="/" />
        <MenuButton iconName="flask-outline" buttonLabel="Tester" color="red" href="/" />
        <MenuButton iconName="person-outline" buttonLabel="Profile Picker" color="red" href="/" />
        <MenuButton iconName="settings-outline" buttonLabel="Settings" color="sky" href="/settings" />
      </View>
    </DrawerContentScrollView>
  );
}

export default CustomDrawer;
