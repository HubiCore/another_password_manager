import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { Input } from "heroui-native";
import { GlassButton } from "@/components/GlassButton";
import { QrScannerButton } from "@/components/QrScannerButton";

export default function Generator() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [name, setName] = useState("");
  const [value, setValue] = useState("");

  const confirm = () => {
    if (!name.trim() || !value.trim()) return;
    const params = { id, name: name.trim(), code: value.trim() };
    setName("");
    setValue("");
    router.navigate({ pathname: "/2fa", params });
  };

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10 pb-12">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-white mx-2 text-4xl font-bold self-center">
          Co byś zrobił?
        </Text>
      </View>
      <Input placeholder="Podaj nazwę" value={name} onChangeText={setName} />
      <Input secureTextEntry placeholder="Wklej kod" value={value} onChangeText={setValue} />
      <GlassButton color="sky" className="flex-none h-[50px]" onPress={confirm}>
        <GlassButton.Label buttonLabel="Potwierdź" />
      </GlassButton>
      <QrScannerButton onScan={setValue} />
    </View>
  );
}
