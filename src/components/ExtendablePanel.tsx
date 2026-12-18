import { ReactNode, useEffect, useState, useMemo } from "react";
import { View, Text, useAnimatedValue, Animated, Easing } from "react-native";

import { GlassButton } from "./GlassButton";
import { createContext } from "./GenericContext";

type ExtendablePanelParams = { header: string, height: number, children: ReactNode };

export type ExtendablePanelContextValue = { extended: boolean };
const [ExtendablePanelProvider, useExtendablePanel] = createContext<ExtendablePanelContextValue>("ExtendablePanelContext");

export function getExtendablePanelConetext() {
  return useExtendablePanel();
}

export default function ExtendablePanel({ header, height, children }: ExtendablePanelParams) {
  const [extended, setExtended] = useState(false);
  const extension = useAnimatedValue(0);

  const contextValue = useMemo(
    () => ({
      extended
    } as ExtendablePanelContextValue),
    [extended]
  );

  useEffect(() => {
    Animated.timing(extension, {
      easing: Easing.ease,
      toValue: extended ? 1 : 0,
      useNativeDriver: false,
      duration: 200
    }).start();
  }, [extended]);

  return (
    <View className="flex-col outline-1 outline-zinc-500 m-2 rounded-[24px]">
      <View className="flex-row items-center outline-1 outline-zinc-500 p-2 rounded-[24px]">
        <Text className="flex-9 text-white">{header}</Text>
        <GlassButton onPress={() => setExtended(!extended)}>
          <GlassButton.Icon iconName={extended ? "arrow-down" : "arrow-back"} />
        </GlassButton>
      </View>
      <Animated.View
        style={{
          height: extension.interpolate({
            inputRange: [0, 1],
            outputRange: [0, height],
            extrapolate: "clamp",
          })
        }}
      >
        <ExtendablePanelProvider value={contextValue}>
          {children}
        </ExtendablePanelProvider>
      </Animated.View>
    </View>
  )

}