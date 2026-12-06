import { useEffect, useRef } from "react";
import { Animated, PanResponder, type ViewProps } from "react-native";

type RacketProps = ViewProps & {
  width?: number;
  height?: number;
  color?: string;
  borderRadius?: number;
  onMove?: (x: number) => void;
};

export default function Racket({
  width = 200,
  height = 100,
  color = "#3b82f6",
  borderRadius = 8,
  onMove,
  style,
  ...rest
}: RacketProps) {
  const pan = useRef(new Animated.ValueXY()).current;

  useEffect(() => {
    const id = pan.x.addListener(({ value }) => onMove?.(value));
    return () => pan.x.removeListener(id);
  }, [pan, onMove]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.extractOffset();
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        { width, height, backgroundColor: color, borderRadius },
        style,
        { transform: pan.getTranslateTransform() },
      ]}
      {...rest}
    />
  );
}
