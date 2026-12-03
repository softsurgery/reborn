const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

config.watchFolders = [
  path.resolve(workspaceRoot, "packages/api-client"),
  path.resolve(workspaceRoot, "packages/i18n"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/mobile-components"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/mobile-ui"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/hooks"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/lib"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/mobile-form-builder"),
  path.resolve(workspaceRoot, "packages/softsurgery-abstractions/mobile-hooks"),
];

config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve("react-native-svg-transformer"),
};

config.resolver = {
  ...config.resolver,
  nodeModulesPaths: [
    path.resolve(projectRoot, "node_modules"),
    path.resolve(workspaceRoot, "node_modules"),
  ],
  extraNodeModules: {
    "api-client": path.resolve(workspaceRoot, "packages/api-client"),
    i18n: path.resolve(workspaceRoot, "packages/i18n"),
    "@softsurgery/mobile-components": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/mobile-components",
    ),
    "@softsurgery/mobile-ui": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/mobile-ui",
    ),
    "@softsurgery/hooks": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/hooks",
    ),
    "@softsurgery/lib": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/lib",
    ),
    "@softsurgery/mobile-form-builder": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/mobile-form-builder",
    ),
    "@softsurgery/mobile-hooks": path.resolve(
      workspaceRoot,
      "packages/softsurgery-abstractions/mobile-hooks",
    ),
  },
  disableHierarchicalLookup: true,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== "svg"),
  sourceExts: [...config.resolver.sourceExts, "svg"],
};

const metroPort = process.env.PORT || process.env.RCT_METRO_PORT;
if (metroPort) {
  config.server = {
    ...config.server,
    port: Number(metroPort),
  };
}

module.exports = withNativeWind(config, { input: "./global.css", inlineRem: 16 });
