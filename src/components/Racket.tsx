import { useEffect, useRef, useState } from "react";
import { Animated, PanResponder, type ViewProps } from "react-native";

type RacketProps = ViewProps & {
  width?: number;
  height?: number;
  color?: string;
  borderRadius?: number;
  onMove?: (x: number) => void;
  /** max przesunięcie od środka w lewo/prawo (px) */
  range?: number;
};

export default function Racket({
  width = 200,
  height = 100,
  color = "#3b82f6",
  borderRadius = 8,
  onMove,
  range = Infinity,
  style,
  ...rest
}: RacketProps) {
  const [pan] = useState(() => new Animated.ValueXY());
  const startX = useRef(0);
  const posX = useRef(0);
  const rangeRef = useRef(range);

  useEffect(() => {
    rangeRef.current = range;
  }, [range]);

  useEffect(() => {
    const id = pan.x.addListener(({ value }) => {
      posX.current = value;
      onMove?.(value);
    });
    return () => pan.x.removeListener(id);
  }, [pan, onMove]);

  const [panResponder] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        startX.current = posX.current;
      },
      onPanResponderMove: (_, g) => {
        const r = rangeRef.current;
        pan.x.setValue(Math.max(-r, Math.min(r, startX.current + g.dx)));
      },
    })
  );

  return (
    <Animated.View
      {...panResponder.panHandlers}
      hitSlop={{ top: 40, bottom: 40, left: 20, right: 20 }}
      style={[
        { width, height, backgroundColor: color, borderRadius },
        style,
        { transform: [{ translateX: pan.x }] },
      ]}
      {...rest}
    />
  );
}
