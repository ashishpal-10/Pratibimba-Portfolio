import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    screens: { xs: '360px', sm: '480px', md: '640px', tab: '768px', nav: '900px', lg: '1024px', xl: '1280px', '2xl': '1536px', '3xl': '1920px' },
    extend: {
      colors: { bg: '#111111', outer: '#0d0d0d', hi: '#f5f5f5', line: 'rgba(255,255,255,0.15)', mute: 'rgba(255,255,255,0.6)' },
      fontFamily: { mono: ['var(--font-mono)', 'Fira Mono', 'monospace'], sans: ['var(--font-sans)', 'system-ui', 'sans-serif'], display: ['var(--font-display)', 'system-ui', 'sans-serif'] },
      fontSize: {
        hero: ['clamp(48px, 9vw, 110px)', { lineHeight: '1.05' }],
        title: ['clamp(36px, 7vw, 80px)', { lineHeight: '1.05' }],
        giant: ['clamp(44px, 10vw, 130px)', { lineHeight: '1' }]
      },
      borderRadius: { card: '24px', shell: '32px' },
      maxWidth: { content: '1200px' }
    }
  },
  plugins: []
};
export default config;
