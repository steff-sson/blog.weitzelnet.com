module.exports = {
  content: ["./layouts/**/*.html"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        text: "var(--color-text)",
        muted: "var(--color-text-muted)",
        accent: "var(--color-accent)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        hand: ["var(--font-hand)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
}
