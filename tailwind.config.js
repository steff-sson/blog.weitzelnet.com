module.exports = {
  content: [
    "./layouts/**/*.html",
    "./content/**/*.md",
  ],
  safelist: ['bg-cream', 'border-accent', 'bg-deep', 'text-deep', 'border-deep', 'text-el-blue', 'bg-el-blue', 'border-el-blue'],
  theme: {
    extend: {
      colors: {
        accent: "#DA4848",
        deep: "#3C0555",
        cream: "#F7F5E5",
        "el-blue": "#2E5CFF",
      },
      fontFamily: {
        serif: ['Georgia', '"Times New Roman"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 2rem + 2vw, 4rem)', { lineHeight: '1.0', fontWeight: '700' }],
        'heading-1': ['clamp(1.75rem, 1.5rem + 0.8vw, 2.5rem)', { lineHeight: '1.15', fontWeight: '700' }],
        'heading-2': ['clamp(1.375rem, 1.2rem + 0.5vw, 1.875rem)', { lineHeight: '1.2', fontWeight: '600' }],
        body: ['clamp(1.125rem, 1.0625rem + 0.2vw, 1.25rem)', { lineHeight: '1.7' }],
        'body-sm': ['clamp(0.9375rem, 0.875rem + 0.2vw, 1rem)', { lineHeight: '1.6' }],
        detail: ['clamp(0.75rem, 0.6875rem + 0.15vw, 0.875rem)', { lineHeight: '1.4', letterSpacing: '0.06em' }],
      },
      spacing: {
        section: 'clamp(4rem, 2rem + 6vw, 8rem)',
        'section-sm': 'clamp(2rem, 1rem + 3vw, 4rem)',
      },
    },
  },
}
