import { DrawerContentScrollView } from "@react-navigation/drawer";
import { View } from "react-native";
import MenuButton from "./MenuButton";

export default function CustomDrawer() {
  return (
    <DrawerContentScrollView className="bg-black" contentContainerStyle={{ backgroundColor: "#000", flexGrow: 1 }}>
      <View className="gap-2 p-4">
        <MenuButton iconName="home" buttonLabel="Home" href="/" color="sky" />
        <MenuButton iconName="key-outline" buttonLabel="Passwords" href="/tester" color="emerald" />
        <MenuButton iconName="shield-checkmark-outline" buttonLabel="2fa" href="/2fa" color="amber" />
        <MenuButton iconName="warning-outline" buttonLabel="Data leaks" href="/news" color="fuchsia" />
        <MenuButton iconName="flask-outline" buttonLabel="Tester" color="red" />
        <MenuButton iconName="person-outline" buttonLabel="Profile Picker" color="violet" />
        <MenuButton iconName="settings-outline" buttonLabel="Settings" color="teal" />
        <MenuButton iconName="people-outline" buttonLabel="Authors" href="/Authors" color="orange" />
      </View>
    </DrawerContentScrollView>
  );
}
