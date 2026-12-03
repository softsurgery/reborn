const tailwindcss = require("tailwindcss");

function tailwindWrapper(opts) {
  const tw = tailwindcss(opts);
  return {
    postcssPlugin: "tailwindcss-skip-node-modules",
    plugins: tw.plugins.map((fn) => {
      if (typeof fn !== "function") return fn;
      return async (root, result) => {
        const file = root.source?.input?.file || result.opts?.from || "";
        if (file.includes("node_modules")) {
          return;
        }
        return fn(root, result);
      };
    }),
  };
}
tailwindWrapper.postcss = true;

module.exports = {
  plugins: [
    tailwindWrapper(),
    require("autoprefixer"),
  ],
};

