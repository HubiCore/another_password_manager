import { hmac } from "@noble/hashes/hmac.js";
import { sha1 } from "@noble/hashes/legacy.js";
import { Typography } from "heroui-native";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import { useSettings } from "./SettingsContext";
import MenuButton from "./MenuButton";
import ProgressBar from "./ProgressBar";
import { GlassClassNameColors, GlassColorsType } from "./Colors";
type PassProps = {
  id: string;
  name?: string;
  code?: string;
};

const PERIOD = 30;
const BAR_COLORS = (Object.keys(GlassClassNameColors) as GlassColorsType[]).filter((c) => c !== "white");

function randomColor(): GlassColorsType {
  return BAR_COLORS[Math.floor(Math.random() * BAR_COLORS.length)];
}
const B32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function extractSecret(input: string): string {
  if (!input.startsWith("otpauth://")) return input;
  const match = input.match(/[?&]secret=([^&]+)/i);
  return match ? decodeURIComponent(match[1]) : "";
}

function base32Decode(input: string): Uint8Array {
  const s = input.replace(/\s+/g, "").toUpperCase().replace(/=+$/, "");
  const out: number[] = [];
  let bits = 0;
  let value = 0;

  for (const ch of s) {
    const idx = B32_ALPHABET.indexOf(ch);
    if (idx === -1) throw new Error(`Invalid base32 character: ${ch}`);
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      out.push((value >>> bits) & 0xff);
      value &= (1 << bits) - 1;
    }
  }
  return new Uint8Array(out);
}

export function totp(secret: string, time: number, digits = 6, period = PERIOD): string | null {
  let key: Uint8Array;
  try {
    key = base32Decode(extractSecret(secret));
  } catch {
    return null;
  }
  if (key.length === 0) return null;

  const counter = new Uint8Array(8);
  new DataView(counter.buffer).setUint32(4, Math.floor(time / 1000 / period));

  const h = hmac(sha1, key, counter);
  const o = h[h.length - 1] & 0x0f;
  const code = (new DataView(h.buffer, h.byteOffset).getUint32(o) & 0x7fffffff) % 10 ** digits;

  return code.toString().padStart(digits, "0");
}

function HiddenCode({ code }: { code: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Pressable
      onPress={() => setRevealed((prev) => !prev)}
      accessibilityRole="button"
      accessibilityLabel={revealed ? "Ukryj kod" : "Pokaż kod"}
    >
      <Typography.Paragraph selectable={revealed} className="text-3xl">
        {revealed ? code : "•".repeat(code.length)}
      </Typography.Paragraph>
    </Pressable>
  );
}

function TotpCode({ secret }: { secret: string }) {
  const [now, setNow] = useState(() => Date.now());
  const [color] = useState(randomColor);
  const { hideCodes } = useSettings().settings;

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(Date.now());
      timeout = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
    return () => clearTimeout(timeout);
  }, []);

  const code = totp(secret, now);

  if (code === null) {
    return <Typography.Paragraph className="text-base">Nieprawidłowy sekret</Typography.Paragraph>;
  }

  const secondsLeft = PERIOD - (Math.floor(now / 1000) % PERIOD);

  return (
    <View className="gap-2">
      <View className="flex-row justify-between items-center">
        {hideCodes ? (
          <HiddenCode code={code} />
        ) : (
          <Typography.Paragraph selectable className="text-3xl">{code}</Typography.Paragraph>
        )}
        <Typography.Paragraph className="text-xl">{secondsLeft} s</Typography.Paragraph>
      </View>
      <ProgressBar progress={(secondsLeft - 1) / PERIOD} color={color} />
    </View>
  );
}

export default function Pass({ id, name, code }: PassProps) {
  if (!code) {
    return (
      <View
        style={{
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: "transparent",
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 8,
        }}
      >
        <View className="flex-row">
          <MenuButton iconName="person-add-outline" buttonLabel="Dodaj" color="emerald" href={{ pathname: "/Generator", params: { id } }} />
        </View>
      </View>
    );
  }

  return (
    <View
      style={{
        backgroundColor: "tranparent",
        borderWidth: 1,
        borderColor: "transparent",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    >
      <Typography.Paragraph className="text-base">{name}</Typography.Paragraph>
      <TotpCode secret={code} />
      <View className="w-full h-1 mt-2 rounded-full bg-foreground/40" />
    </View>
  );
}
