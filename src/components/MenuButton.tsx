import { Ionicons } from "@expo/vector-icons"
import { Link, type Href } from "expo-router"
import type { ComponentProps } from "react"
import { GlassButton } from "./glass_button"
type MenuButtonParams = {
  iconName: keyof typeof Ionicons.glyphMap;
  buttonLabel: string;
  href: Href;
  color?: ComponentProps<typeof GlassButton>["color"];
}


export default function MenuButton({ iconName, buttonLabel, href, color }: MenuButtonParams) {
  return (
    <Link href={href} push asChild>
      <GlassButton label={buttonLabel} icon={iconName} color={color} />
    </Link>
  )
}

export { MenuButtonParams }
