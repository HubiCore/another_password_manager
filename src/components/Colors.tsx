export const GlassClassNameColors = {
  emerald: "border-emerald-400/40 bg-emerald-600/30",
  amber: "border-amber-400/40 bg-amber-600/30",
  fuchsia: "border-fuchsia-400/40 bg-fuchsia-700/30",
  red: "border-red-400/40 bg-red-700/30",
  sky: "border-sky-400/40 bg-sky-600/30",
  rose: "border-rose-400/40 bg-rose-600/30",
  orange: "border-orange-400/40 bg-orange-600/30",
  yellow: "border-yellow-400/40 bg-yellow-500/30",
  lime: "border-lime-400/40 bg-lime-500/30",
  teal: "border-teal-400/40 bg-teal-600/30",
  cyan: "border-cyan-400/40 bg-cyan-600/30",
  blue: "border-blue-400/40 bg-blue-600/30",
  indigo: "border-indigo-400/40 bg-indigo-600/30",
  violet: "border-violet-400/40 bg-violet-600/30",
  pink: "border-pink-400/40 bg-pink-600/30",
  white: "border-black/15 bg-black/5 dark:border-white/20 dark:bg-white/10",
} as const;

export type GlassColorsType = keyof typeof GlassClassNameColors;

const GlassIconColorsDark = {
  emerald: "#6ee7b7",
  amber: "#fcd34d",
  fuchsia: "#f0abfc",
  red: "#fca5a5",
  sky: "#7dd3fc",
  rose: "#fda4af",
  orange: "#fdba74",
  yellow: "#fde047",
  lime: "#bef264",
  teal: "#5eead4",
  cyan: "#67e8f9",
  blue: "#93c5fd",
  indigo: "#a5b4fc",
  violet: "#c4b5fd",
  pink: "#f9a8d4",
  white: "#ffffff",
} as const;

const GlassIconColorsLight: Record<GlassColorsType, string> = {
  emerald: "#047857",
  amber: "#b45309",
  fuchsia: "#a21caf",
  red: "#b91c1c",
  sky: "#0369a1",
  rose: "#be123c",
  orange: "#c2410c",
  yellow: "#a16207",
  lime: "#4d7c0f",
  teal: "#0f766e",
  cyan: "#0e7490",
  blue: "#1d4ed8",
  indigo: "#4338ca",
  violet: "#6d28d9",
  pink: "#be185d",
  white: "#27272a",
};

export const GlassIconColors = {
  light: GlassIconColorsLight,
  dark: GlassIconColorsDark,
};
