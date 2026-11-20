import { Ionicons } from "@expo/vector-icons"
import { Text, View } from "react-native"
import { Input } from 'heroui-native';
import { GlassButton } from "@/components/GlassButton";

export default function Generator() {
  const load = () => {
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10 pb-12">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-white mx-2 text-4xl font-bold self-center">
          Co byś zrobił?
        </Text>

      </View>
      <Input placeholder="Enter your email" />;
      <GlassButton color="sky" onPress={null}>
        <GlassButton.Label buttonLabel="Potwierdź" />
      </GlassButton>
      <GlassButton color="sky" onPress={null}>
        <GlassButton.Label buttonLabel="Aparat" />
      </GlassButton>
    </View >
  );
}
