import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "expo-router";
import { Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";
import DescriptionArea from "@/components/DescriptionArea";

export default function HomeScreen(): JSX.Element {
  const iconColor = useTheme().colors.primary as string;
  return (
    <View className="flex-1 gap-2 bg-background justify-start gap-4 px-6 pt-20 pb-12">
      <View className="flex-row items-center gap-2">
        <Ionicons name="lock-closed" size={28} color={iconColor} />
        <Typography.Heading type="h2">Another Password Manager</Typography.Heading>

      </View>
      <DescriptionArea value="Prosty program stworzony, żeby stworzyć miejsce ze wszystkimi przydatnymi funkcjami związanymi z hasłami" />
      <View className="flex-row items-center gap-2">
        <Ionicons name="help-circle" size={28} color={iconColor} />
        <Typography.Heading type="h2">Dlaczego ta aplikacja?</Typography.Heading>
      </View>
      <DescriptionArea value="Dobre pytanie xd" />
    </View>
  );
}
//do zmiany Dobre pytanie xd, ale bawi więc obecnie zostaje
