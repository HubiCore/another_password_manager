import { Menu, Typography } from "heroui-native";
import { View } from "react-native";
import { GlassButton } from "./GlassButton";
import { Link } from "expo-router";
import MenuButton from "./MenuButton";

type PassProps = {
  value: string | number;
};

export default function Pass({ value }: PassProps) {
  if (Number(value) === 0) {
    return (
      <View
        style={{
          backgroundColor: "#2b2b28",
          borderWidth: 1,
          borderColor: "#000000",
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 8,
        }}
      >
        <View className="flex-row">
          <MenuButton iconName="person-add-outline" buttonLabel="Dodaj" color="emerald" href={"/Generator"} />
        </View>
      </View>
    );
  }

  return (
    <View
      style={{
        backgroundColor: "#2b2b28",
        borderWidth: 1,
        borderColor: "#fff",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    >
      <Typography.Paragraph selectable style={{ fontSize: 20 }}>
        {value}
      </Typography.Paragraph>
    </View>
  );
}
