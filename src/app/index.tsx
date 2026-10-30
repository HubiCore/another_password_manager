import MenuButton from "@/components/MenuButton";
import { Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";
import { GlassButton } from "@/components/glass_button";
export default function HomeScreen(): JSX.Element {
  return (
    <View className="flex-1 gap-2 bg-background justify-start gap-4 px-6 pt-20 pb-12">
      <GlassButton label="Passwords" icon="key-outline" color="emerald" />
      <View className="flex-row">
        <Typography.Heading type="h2">Another Password Manager</Typography.Heading>
      </View>
      <View className="flex-row gap-4">
        <MenuButton iconName="key-outline" buttonLabel="Passwords" color="bg-emerald-600" href="/" />
        <MenuButton iconName="shield-checkmark-outline" buttonLabel="2fa" color="bg-amber-600" href="/" />
      </View>
      <View className="flex-row gap-4 ">
        <MenuButton iconName="warning-outline" buttonLabel="Data leaks" color="bg-fuchsia-700" href="/" />
        <MenuButton iconName="flask-outline" buttonLabel="Tester" color="bg-red-700" href="/" />
      </View>
      <View className="flex-row gap-4 mt-auto">
        <MenuButton iconName="person-outline" buttonLabel="Profile Picker" color="bg-red-500" href="/" />
        <MenuButton iconName="settings-outline" buttonLabel="Settings" color="bg-sky-500" href="/" />
      </View>
    </View>
  );
}
