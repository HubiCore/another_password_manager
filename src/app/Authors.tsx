import { useCallback, useRef, useState } from "react"
import { View, type LayoutChangeEvent } from "react-native"
import DescriptionArea from "@/components/DescriptionArea"
import Racket from "@/components/Racket"
import Ball, { type Rect } from "@/components/Ball"

const PADDLE_WIDTH = 160
const PADDLE_HEIGHT = 20
const PADDLE_BOTTOM = 20

export default function HomeScreen() {
  const [arena, setArena] = useState({ width: 0, height: 0 })

  const paddle = useRef<Rect | null>(null)

  const onArenaLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout
    setArena({ width, height })
    paddle.current = {
      x: (width - PADDLE_WIDTH) / 2,
      y: height - PADDLE_BOTTOM - PADDLE_HEIGHT,
      width: PADDLE_WIDTH,
      height: PADDLE_HEIGHT,
    }
  }

  const onPaddleMove = useCallback(
    (dx: number) => {
      if (!paddle.current) return
      paddle.current.x = (arena.width - PADDLE_WIDTH) / 2 + dx
    },
    [arena.width]
  )

  return (
    <View style={{ flex: 1 }}>
      <DescriptionArea value="Autorzy" />

      <View style={{ flex: 1 }} onLayout={onArenaLayout}>
        <Ball size={50} arena={arena} paddle={paddle} />
        <Racket
          width={PADDLE_WIDTH}
          height={PADDLE_HEIGHT}
          onMove={onPaddleMove}
          style={{
            position: "absolute",
            bottom: PADDLE_BOTTOM,
            left: (arena.width - PADDLE_WIDTH) / 2,
          }}
        />
      </View>
    </View>
  )
}
