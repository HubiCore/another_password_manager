import { useEffect, useRef } from "react"
import { Animated, PanResponder, type ViewProps } from "react-native"

type RacketProps = ViewProps & {
  width?: number
  height?: number
  color?: string
  borderRadius?: number
  onMove?: (x: number) => void
  /** max przesunięcie od środka w lewo/prawo (px) */
  range?: number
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
  const pan = useRef(new Animated.ValueXY()).current
  const startX = useRef(0)
  const posX = useRef(0)
  const rangeRef = useRef(range)
  rangeRef.current = range

  useEffect(() => {
    const id = pan.x.addListener(({ value }) => {
      posX.current = value
      onMove?.(value)
    })
    return () => pan.x.removeListener(id)
  }, [pan, onMove])

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        startX.current = posX.current
      },
      onPanResponderMove: (_, g) => {
        const r = rangeRef.current
        pan.x.setValue(Math.max(-r, Math.min(r, startX.current + g.dx)))
      },
    })
  ).current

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
  )
}
