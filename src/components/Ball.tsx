import { useEffect, useEffectEvent, useState, type RefObject } from "react";
import { Animated, type ViewProps } from "react-native";

export type Rect = { x: number; y: number; width: number; height: number };

type BallProps = ViewProps & {
  size: number;
  color?: string;
  arena: { width: number; height: number };
  paddle: RefObject<Rect | null>;
  speed?: number;
  onPaddleHit?: () => void;
};

export default function Ball({
  size,
  color = "#3b82f6",
  arena,
  paddle,
  speed = 300,
  onPaddleHit,
  style,
  ...rest
}: BallProps) {
  const [pos] = useState(() => new Animated.ValueXY());
  const handlePaddleHit = useEffectEvent(() => onPaddleHit?.());

  useEffect(() => {
    if (arena.width === 0 || arena.height === 0) return;

    let x = (arena.width - size) / 2;
    let y = 0;
    let vx = speed * 0.6;
    let vy = speed;
    let last = 0;
    let frame = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.032) : 0;
      last = now;

      x += vx * dt;
      y += vy * dt;

      //ściany
      if (x < 0) {
        x = 0;
        vx = Math.abs(vx);
      }
      if (x + size > arena.width) {
        x = arena.width - size;
        vx = -Math.abs(vx);
      }
      if (y < 0) {
        y = 0;
        vy = Math.abs(vy);
      }

      //paletka
      const p = paddle.current;
      if (
        p &&
        vy > 0 &&
        y + size >= p.y &&
        y < p.y + p.height &&
        x + size > p.x &&
        x < p.x + p.width
      ) {
        y = p.y - size;
        vy = -Math.abs(vy);
        //kąt
        const hit = (x + size / 2 - (p.x + p.width / 2)) / (p.width / 2);
        vx = hit * speed;
        handlePaddleHit();
      }

      //jak wypada to piłka wraca
      if (y > arena.height) {
        x = (arena.width - size) / 2;
        y = 0;
        vx = speed * 0.6;
        vy = speed;
      }

      pos.setValue({ x, y });
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [arena.width, arena.height, size, speed, paddle, pos]);

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: 0,
          top: 0,
          width: size,
          height: size,
          backgroundColor: color,
          borderRadius: size / 2,
        },
        style,
        { transform: pos.getTranslateTransform() },
      ]}
      {...rest}
    />
  );
}
