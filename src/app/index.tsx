import { Ionicons } from "@expo/vector-icons";
import { Button, Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";
import { Link } from "expo-router"

//Kilka rzeczy informacyjnych: bez tego animation przyciski zamieniają się na niebieskie po naciśnięciu,
//więc to zostaje. Może jak będą przejścia to nie będzie sensu tego mieć, więc to wywalimy

export default function HomeScreen(): JSX.Element {
  return (
    <View className="flex-1 gap-2 bg-background justify-start gap-4 px-6 pt-20 pb-12">
      <View className="flex-row">
        <Typography.Heading type="h2">Another Password Manager</Typography.Heading>
      </View>
      <View className="flex-row gap-4">
        <Button className="flex-1 gap-2 bg-emerald-600" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Ionicons name="key-outline" size={18} color="white" />
          <Button.Label>Passwords</Button.Label>
        </Button>
        <Button className="flex-1 gap-2 bg-amber-600" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Ionicons name="shield-checkmark-outline" size={18} color="white" />
          <Button.Label>2fa</Button.Label>
        </Button>
      </View>
      <View className="flex-row gap-4 ">
        <Button className="flex-1 gap-2 bg-fuchsia-700" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Ionicons name="warning-outline" size={18} color="white" />
          <Button.Label>Data leaks</Button.Label>
        </Button>
        <Link href="/tester" push asChild>
          <Button className="flex-1 gap-2 bg-red-700" animation={{
            highlight: {
              backgroundColor: { value: "#000000" },
              opacity: { value: [0, 0.15] },
            },
          }}>
            <Ionicons name="flask-outline" size={18} color="white" />
            <Button.Label>Tester</Button.Label>
          </Button>
        </Link>
      </View>
      <View className="flex-row gap-4 mt-auto">
        <Button className="flex-1 gap-2 bg-red-500" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Ionicons name="person-outline" size={18} color="white" />
          <Button.Label>Profile Picker</Button.Label>
        </Button>
        <Button className="flex-1 gap-2 bg-sky-500" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Ionicons name="settings-outline" size={18} color="white" />
          <Button.Label>Settings</Button.Label>
        </Button>
      </View>
    </View>
  );
}
