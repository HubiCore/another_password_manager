import { DrawerContentScrollView, type DrawerContentComponentProps } from "@react-navigation/drawer";
import { View } from "react-native";
import MenuButton from "./MenuButton";

function CustomDrawer(_props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView className="bg-black" contentContainerStyle={{ backgroundColor: "#000", flexGrow: 1 }}>
      <View className="gap-2 p-4">
        <MenuButton iconName="home" buttonLabel="Home" href="/" color="sky" />
        <MenuButton iconName="key-outline" buttonLabel="Passwords" href="/" color="emerald" />
        <MenuButton iconName="shield-checkmark-outline" buttonLabel="2fa" href="/" color="amber" />
        <MenuButton iconName="warning-outline" buttonLabel="Data leaks" href="/" color="fuchsia" />
        <MenuButton iconName="flask-outline" buttonLabel="Tester" href="/" color="red" />
        <MenuButton iconName="person-outline" buttonLabel="Profile Picker" href="/" color="violet" />
        <MenuButton iconName="settings-outline" buttonLabel="Settings" color="teal" />
        <MenuButton iconName="people-outline" buttonLabel="Autorzy" color="orange" />
      </View>
    </DrawerContentScrollView>
  );
}

export default CustomDrawer;
