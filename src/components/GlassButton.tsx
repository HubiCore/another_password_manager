import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Button, type ButtonRootProps } from "heroui-native";
import React, { useMemo } from "react";
import { Text, StyleSheet, TextProps } from "react-native";
import { tv } from "tailwind-variants";

interface GlassButtonContextValue {
  color: GlassButtonColor
};

type CreateContextReturn = [
  React.Provider<GlassButtonContextValue>,
  () => GlassButtonContextValue
];

function createContext(): CreateContextReturn {
  const Context = React.createContext<GlassButtonContextValue | undefined>(undefined);
  Context.displayName = "GlassButtonContext";

  function useContext() {
    const context = React.useContext(Context);

    if (!context) {
      const error = new Error("useContext error");
      error.name = "ContextError";
      throw error;
    }

    return context;
  }

  return [
    Context.Provider,
    useContext
  ]
}

const [GlassButtonProvider, useGlassButton] = createContext();

const glassButtonColorMap = tv({
  base: "flex-1 gap-2 overflow-hidden border bg-transparent",
  variants: {
    color: {
      emerald: "border-emerald-400/40 bg-emerald-600/30",
      amber: "border-amber-400/40 bg-amber-600/30",
      fuchsia: "border-fuchsia-400/40 bg-fuchsia-700/30",
      red: "border-red-400/40 bg-red-700/30",
      sky: "border-sky-400/40 bg-sky-600/30",
      rose: "border-rose-400/40 bg-rose-600/30",
      orange: "border-orange-400/40 bg-orange-600/30",
      yellow: "border-yellow-400/40 bg-yellow-500/30",
      lime: "border-lime-400/40 bg-lime-500/30",
      teal: "border-teal-400/40 bg-teal-600/30",
      cyan: "border-cyan-400/40 bg-cyan-600/30",
      blue: "border-blue-400/40 bg-blue-600/30",
      indigo: "border-indigo-400/40 bg-indigo-600/30",
      violet: "border-violet-400/40 bg-violet-600/30",
      pink: "border-pink-400/40 bg-pink-600/30",
      white: "border-white/20 bg-white/10",
    },
  },
  defaultVariants: { color: "white" },
});

export type GlassButtonColor = keyof typeof glassButtonColorMap.variants.color;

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
  sky: "#7dd3fc",
  rose: "#fda4af",
  orange: "#fdba74",
  yellow: "#fde047",
  lime: "#bef264",
  teal: "#5eead4",
  cyan: "#67e8f9",
  blue: "#93c5fd",
  indigo: "#a5b4fc",
  violet: "#c4b5fd",
  pink: "#f9a8d4",
  white: "#ffffff",
} as const;

type GlassButtonProps = Omit<ButtonRootProps, "feedbackVariant"> & { color?: GlassButtonColor };

export function GlassButton({ color = "white", className, children, ...rest }: GlassButtonProps) {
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
            tint="dark"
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

  return (
    <Text style={{ ...style, color: iconColors[color] }} {...rest}>
      {buttonLabel}
    </Text>
  )
}

type GlassButtonIconProps = TextProps & { iconName: keyof typeof Ionicons.glyphMap; size?: number }

function Icon({ iconName, size, ...rest }: GlassButtonIconProps) {
  const { color } = useGlassButton();

  return (
    <Ionicons name={iconName} size={size ?? 18} color={iconColors[color]} {...rest} />
  )
}

GlassButton.Label = Label;
GlassButton.Icon = Icon;