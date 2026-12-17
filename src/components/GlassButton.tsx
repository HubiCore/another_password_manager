import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Button, type ButtonRootProps } from "heroui-native";
import { useMemo } from "react";
import { Text, StyleSheet, TextProps } from "react-native";
import { tv } from "tailwind-variants";
import { useUniwind } from "uniwind";

import { GlassClassNameColors, GlassColorsType, GlassIconColors } from "./Colors";
import { createContext } from "@/components/GenericContext";

interface GlassButtonContextValue {
  color: GlassColorsType
};

const [GlassButtonProvider, useGlassButton] = createContext<GlassButtonContextValue>("GlassButtonContext");

const glassButtonColorMap = tv({
  base: "flex-1 gap-2 overflow-hidden border bg-transparent",
  variants: {
    color: GlassClassNameColors
  },
  defaultVariants: { color: "white" },
});

const pressAnimation = {
  highlight: {
    backgroundColor: { value: "#000000" },
    opacity: { value: [0, 0.15] as [number, number] },
  },
};

function useThemeName() {
  return useUniwind().theme === "dark" ? "dark" : "light";
}

type GlassButtonProps = Omit<ButtonRootProps, "feedbackVariant"> & { color?: GlassColorsType };

export function GlassButton({ color = "white", className, children, ...rest }: GlassButtonProps) {
  const theme = useThemeName();
  const contextValue = useMemo(
    () => ({
      color
    } as GlassButtonContextValue),
    [color]
  );

  return (
    <GlassButtonProvider value={contextValue}>
      <Button
        className={glassButtonColorMap({ color, className })}
        animation={pressAnimation}
        background={
          <BlurView
            intensity={40}
            tint={theme}
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
          />
        }
        {...rest}
      >
        { children }
      </Button>
    </GlassButtonProvider>
  );
}

type GlassButtonLabelProps = Omit<TextProps, "ref"> & { buttonLabel: string; }

function Label({ buttonLabel, style, ...rest } : GlassButtonLabelProps) {
  const { color } = useGlassButton();
  const theme = useThemeName();

  return (
    <Text className="text-sm" style={[style, { color: GlassIconColors[theme][color] }]} {...rest}>
      {buttonLabel}
    </Text>
  )
}

type GlassButtonIconProps = TextProps & { iconName: keyof typeof Ionicons.glyphMap; size?: number }

function Icon({ iconName, size, ...rest }: GlassButtonIconProps) {
  const { color } = useGlassButton();
  const theme = useThemeName();

  return (
    <Ionicons name={iconName} size={size ?? 18} color={GlassIconColors[theme][color]} {...rest} />
  )
}

GlassButton.Label = Label;
GlassButton.Icon = Icon;