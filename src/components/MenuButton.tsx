import { Ionicons } from "@expo/vector-icons";
import { Link, type Href } from "expo-router";
import { GlassButton } from "./GlassButton";
import type { GlassColorsType } from "./Colors";

export type MenuButtonParams = {
  iconName: keyof typeof Ionicons.glyphMap;
  buttonLabel: string;
  href?: Href;
  color?: GlassColorsType;
};

export default function MenuButton({ iconName, buttonLabel, href, color }: MenuButtonParams) {
  return (
    <Link href={href ?? "/"} asChild>
      <GlassButton color={color}>
        <GlassButton.Label buttonLabel={buttonLabel} />
        <GlassButton.Icon iconName={iconName} />
      </GlassButton>
    </Link>
  );
}
