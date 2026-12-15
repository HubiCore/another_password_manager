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

type DragState = { startX: number; posX: number; range: number };

function createResponder(pan: Animated.ValueXY, drag: { current: DragState }) {
  return PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: () => {
      drag.current.startX = drag.current.posX;
    },
    onPanResponderMove: (_, g) => {
      const r = drag.current.range;
      pan.x.setValue(Math.max(-r, Math.min(r, drag.current.startX + g.dx)));
    },
  });
}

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
  // stan przeciągania: mutowany tylko w callbackach i efektach, nigdy w renderze
  const drag = useRef({ startX: 0, posX: 0, range });

  useEffect(() => {
    drag.current.range = range;
  }, [range]);

  useEffect(() => {
    const id = pan.x.addListener(({ value }) => {
      drag.current.posX = value;
      onMove?.(value);
    });
    return () => pan.x.removeListener(id);
  }, [pan, onMove]);

  // ref jest czytany wyłącznie w callbackach gestów, nie w renderze
  // eslint-disable-next-line react-hooks/refs
  const [panResponder] = useState(() => createResponder(pan, drag));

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
