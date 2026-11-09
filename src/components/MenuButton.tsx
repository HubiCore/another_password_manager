import { Ionicons } from "@expo/vector-icons"
import { Link, type Href } from "expo-router"
import type { ComponentProps } from "react"
import { GlassButton } from "./glass_button"
type MenuButtonParams = {
  iconName: keyof typeof Ionicons.glyphMap;
  buttonLabel: string;
  href?: Href;
  color?: ComponentProps<typeof GlassButton>["color"];
}


export default function MenuButton({ iconName, buttonLabel, href, color }: MenuButtonParams) {
  const button = <GlassButton label={buttonLabel} icon={iconName} color={color} />
  if (!href) return button
  return (
    <Link href={href} asChild>
      {button}
    </Link>
  )
}

export { MenuButtonParams }
