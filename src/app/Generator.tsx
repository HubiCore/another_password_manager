import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Text, View } from "react-native"
import { Input } from 'heroui-native';
import { GlassButton } from "@/components/GlassButton";
import { QrScannerButton } from "@/components/QrScannerButton";

export default function Generator() {
  const [value, setValue] = useState("")
  const code = () => {
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10 pb-12">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-white mx-2 text-4xl font-bold self-center">
          Co byś zrobił?
        </Text>
      </View>
      <Input placeholder="Wklej kod" value={value} onChangeText={setValue} />
      <GlassButton color="sky" className="flex-none h-[50px]" onPress={code}>
        <GlassButton.Label buttonLabel="Potwierdź" />
      </GlassButton>
      <QrScannerButton onScan={setValue} />
    </View >

  );
}
