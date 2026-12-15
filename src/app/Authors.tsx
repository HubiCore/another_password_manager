import { useCallback, useRef, useState } from "react";
import { Text, View, type LayoutChangeEvent } from "react-native";
import DescriptionArea from "@/components/DescriptionArea";
import Racket from "@/components/Racket";
import Ball, { type Rect } from "@/components/Ball";

const PADDLE_WIDTH = 160;
const PADDLE_HEIGHT = 20;
const PADDLE_BOTTOM = 20;
const TEXTS = ["Hubert Stojek", "Marcin Majchrzyk", "Michał Nowakowski"];

export default function HomeScreen() {
  const [arena, setArena] = useState({ width: 0, height: 0 });

  const [textIndex, setTextIndex] = useState(0);

  const paddle = useRef<Rect | null>(null);

  const onPaddleHit = useCallback(() => setTextIndex((i) => (i + 1) % TEXTS.length), []);

  const onArenaLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setArena({ width, height });
    paddle.current = {
      x: (width - PADDLE_WIDTH) / 2,
      y: height - PADDLE_BOTTOM - PADDLE_HEIGHT,
      width: PADDLE_WIDTH,
      height: PADDLE_HEIGHT,
    };
  };

  const onPaddleMove = useCallback(
    (dx: number) => {
      if (!paddle.current) return;
      paddle.current.x = (arena.width - PADDLE_WIDTH) / 2 + dx;
    },
    [arena.width]
  );

  return (
    <View style={{ flex: 1 }}>
      <DescriptionArea value="Autorzy" />

      <View style={{ flex: 1 }} onLayout={onArenaLayout}>
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 32, fontWeight: "bold", color: "#888" }}>
            {TEXTS[textIndex]}
          </Text>
        </View>
        <Ball size={50} arena={arena} paddle={paddle} onPaddleHit={onPaddleHit} />
        <Racket
          width={PADDLE_WIDTH}
          height={PADDLE_HEIGHT}
          onMove={onPaddleMove}
          range={Math.max(0, (arena.width - PADDLE_WIDTH) / 2)}
          style={{
            position: "absolute",
            bottom: PADDLE_BOTTOM,
            left: (arena.width - PADDLE_WIDTH) / 2,
          }}
        />
      </View>
    </View>
  );
}
