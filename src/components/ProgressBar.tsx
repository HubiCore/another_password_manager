import { View, ViewProps, Animated, useAnimatedValue, Easing, StyleSheet } from "react-native";
import { useEffect, useRef } from "react";
import { tv } from "tailwind-variants";

import { GlassClassNameColors, GlassColorsType } from "@/components/Colors";
import { BlurView } from "expo-blur";

const progressBarColorMap = tv({
  base: "w-[100%] h-[30px] gap-2 overflow-hidden border flex-row justify-end rounded-full",
  variants: {
    color: GlassClassNameColors,
  },
  defaultVariants: { color: "white" },
});

export type ProgressBarParams = ViewProps & { color?: GlassColorsType; progress: number };

export default function ProgressBar({ progress, color, className, ...rest }: ProgressBarParams) {
  const progressValue = useAnimatedValue(progress);
  const previousProgress = useRef(progress);

  useEffect(() => {
    // Wzrost wartości oznacza nowy cykl: zaczynamy od pełnego paska
    if (progress > previousProgress.current) progressValue.setValue(1);
    previousProgress.current = progress;

    Animated.timing(progressValue, {
      easing: Easing.linear,
      toValue: progress,
      useNativeDriver: true,
      duration: 1000,
    }).start();

    return () => progressValue.stopAnimation();
  }, [progress, progressValue]);

  return (
    <View className={progressBarColorMap({ color, className })} {...rest}>
      <BlurView intensity={40} tint="dark" pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Animated.View
          className={`h-[100%] w-[100%] gap-2 bg-black`}
          style={{
            transformOrigin: "100% 50% 0",
            transform: [
              {
                scaleX: progressValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0],
                  extrapolate: "clamp",
                }),
              },
            ],
          }}
        />
      </BlurView>
    </View>
  );
}
