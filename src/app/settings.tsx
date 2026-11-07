import { Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";

export default function SettingsScreen(): JSX.Element {
  return (
    <View className="flex-1 gap-4 bg-background px-6 pt-20 pb-12">
      <Typography.Heading type="h2">Ustawienia</Typography.Heading>
    </View>
  );
}
