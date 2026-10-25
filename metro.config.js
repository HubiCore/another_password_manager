const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = getDefaultConfig(__dirname);

const uniwindConfig = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
});

// Uniwind podmienia import "react-native" na własne opakowania komponentów,
// które nie eksportują AssetRegistry. Przez to expo-asset (ładowanie czcionek
// ikon) dostaje undefined. Dla tych paczek zostawiamy zwykły react-native.
const { resolve: metroResolve } = require("node:module").createRequire(
  require.resolve("metro/package.json"),
)("metro-resolver");
const uniwindResolveRequest = uniwindConfig.resolver.resolveRequest;
const SKIP_UNIWIND = ["expo-asset", "expo-font"].map(
  (name) => `${path.sep}node_modules${path.sep}${name}${path.sep}`,
);

uniwindConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    moduleName === "react-native" &&
    SKIP_UNIWIND.some((segment) => context.originModulePath.includes(segment))
  ) {
    return metroResolve({ ...context, resolveRequest: metroResolve }, moduleName, platform);
  }
  return uniwindResolveRequest(context, moduleName, platform);
};

module.exports = uniwindConfig;
