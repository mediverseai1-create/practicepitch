module.exports = {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { ink: "#202020", panel: "#262626", paper: "#e9e9e4", muted: "#bebeb8", dim: "#a7a7a0", bone: "#deded5", edge: "#8d8d85", rule: "#50504c", good: "#9fd8a8", bad: "#e8968a" },
    fontFamily: { sans: ["var(--font-geist-sans)", "sans-serif"], mono: ["var(--font-geist-mono)", "monospace"] },
  } },
};
