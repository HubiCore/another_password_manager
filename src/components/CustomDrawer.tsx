import { DrawerContentScrollView } from "@react-navigation/drawer";
import { View } from "react-native";
import MenuButton from "./MenuButton";

export default function CustomDrawer() {
  return (
    <DrawerContentScrollView
      className="bg-black"
      contentContainerStyle={{ backgroundColor: "#000", flexGrow: 1 }}
    >
      <View className="gap-2 p-4">
        <MenuButton iconName="key-outline" buttonLabel="Passwords" color="emerald" />
        <MenuButton
          iconName="shield-checkmark-outline"
          buttonLabel="2fa"
          color="amber"
          href="/2fa"
        />
        <MenuButton
          iconName="warning-outline"
          buttonLabel="Data leaks"
          href="/news/NewsScreen"
          color="fuchsia"
        />
        <MenuButton iconName="flask-outline" buttonLabel="Tester" href="/tester" color="red" />
        <MenuButton iconName="time-outline" buttonLabel="History" href="/history" color="sky" />
        <MenuButton iconName="person-outline" buttonLabel="Profile Picker" color="violet" />
        <MenuButton iconName="settings-outline" buttonLabel="Settings" color="teal" />
        <MenuButton
          iconName="people-outline"
          buttonLabel="Authors"
          href="/Authors"
          color="orange"
        />
      </View>
    </DrawerContentScrollView>
  );
}
