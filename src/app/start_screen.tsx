import { TextArea, Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";
//<Textarea value={text} onValueChange={"Chuj wam w kurwy jebane"} label="Description" />

export default function HomeScreen(): JSX.Element {
  return (
    <View className="flex-1 gap-2 bg-background justify-start gap-4 px-6 pt-20 pb-12">
      <View className="flex-row">
        <Typography.Heading type="h2">Another Password Manager</Typography.Heading>

      </View>
      <TextArea style={{ fontSize: 20 }}
        value="Prosty program stworzony, żeby stworzyć miejsce ze wszystkimi przydatnymi funkcjami związanymi z hasłami"
        editable={false}
        selectTextOnFocus
      />
      <View className="flex-row">
        <Typography.Heading type="h2">Dlaczego ta aplikacja?</Typography.Heading>
      </View>
      <TextArea style={{ fontSize: 20 }}
        value="Dobre pytanie xd"
        editable={false}
        selectTextOnFocus
      />
    </View>

  );
}
