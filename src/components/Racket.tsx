import { useEffect, useState } from "react";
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
  // stan przeciągania: mutowany tylko w callbackach i efektach, nigdy w renderze
  const [drag] = useState({ startX: 0, posX: 0, range });

  useEffect(() => {
    // celowa mutacja: PanResponder czyta aktualny range poza renderem
    // eslint-disable-next-line react-hooks/immutability
    drag.range = range;
  }, [drag, range]);

  useEffect(() => {
    const id = pan.x.addListener(({ value }) => {
      // eslint-disable-next-line react-hooks/immutability
      drag.posX = value;
      onMove?.(value);
    });
    return () => pan.x.removeListener(id);
  }, [pan, drag, onMove]);

  const [panResponder] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        // eslint-disable-next-line react-hooks/immutability
        drag.startX = drag.posX;
      },
      onPanResponderMove: (_, g) => {
        const r = drag.range;
        pan.x.setValue(Math.max(-r, Math.min(r, drag.startX + g.dx)));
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
