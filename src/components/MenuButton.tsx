import { Button } from "heroui-native"
import { Ionicons } from "@expo/vector-icons"
import { Link, type Href } from "expo-router"

type MenuButtonParams = {
  iconName: keyof typeof Ionicons.glyphMap;
  buttonLabel: string;
  href: Href;
  color?: string;
}

//Kilka rzeczy informacyjnych: bez tego animation przyciski zamieniają się na niebieskie po naciśnięciu,
//więc to zostaje. Może jak będą przejścia to nie będzie sensu tego mieć, więc to wywalimy

export default function MenuButton({ iconName, buttonLabel, href, color } : MenuButtonParams) {
  return (
    <Link href={href} push asChild>
      <Button className={"flex-1 gap-2 " + color} animation={{
        highlight: {
        backgroundColor: { value: "#000000" },
        opacity: { value: [0, 0.15] },
        },
      }}>
        <Ionicons name={iconName} size={18} color="white" />
        <Button.Label>{buttonLabel}</Button.Label>
      </Button>
    </Link>
  )
}

export { MenuButtonParams }