import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Button, type ButtonRootProps } from "heroui-native";
import type { ComponentProps, JSX } from "react";
import { StyleSheet } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";



const glassButton = tv({
  base: "flex-1 gap-2 overflow-hidden border bg-transparent",
  variants: {
    color: {
      emerald: "border-emerald-400/40 bg-emerald-600/30",
      amber: "border-amber-400/40 bg-amber-600/30",
      fuchsia: "border-fuchsia-400/40 bg-fuchsia-700/30",
      red: "border-red-400/40 bg-red-700/30",
      white: "border-white/20 bg-white/10",
    },
  },
  defaultVariants: { color: "white" },
});

const pressAnimation = {
  highlight: {
    backgroundColor: { value: "#000000" },
    opacity: { value: [0, 0.15] as [number, number] },
  },
};

const iconColors = {
  emerald: "#6ee7b7",
  amber: "#fcd34d",
  fuchsia: "#f0abfc",
  red: "#fca5a5",
  white: "#ffffff",
} as const;

// zwykłe Omit zlewa unię po feedbackVariant, więc omijamy każdy jej człon osobno
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

type Props = DistributiveOmit<ButtonRootProps, "children" | "background" | "animation" | "feedbackVariant"> &
  VariantProps<typeof glassButton> & {
    label: string;
    icon: ComponentProps<typeof Ionicons>["name"];
  };

export function GlassButton({
  label,
  icon,
  color = "white",
  className,
  ...rest
}: Props): JSX.Element {
  return (
    <Button
      className={glassButton({ color, className })}
      animation={pressAnimation}
      background={
        <BlurView
          intensity={40}
          tint="dark"
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
        />
      }
      {...rest}
    >
      <Ionicons name={icon} size={18} color={iconColors[color]} />
      <Button.Label style={{ color: iconColors[color] }}>{label}</Button.Label>
    </Button>
  );
}
