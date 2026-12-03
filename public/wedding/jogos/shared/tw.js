// Configuração do Tailwind (CDN) — mesmas fontes do site do casamento.
// As cores do DaisyUI (tema "fla" em games.css) também viram utilitários com opacidade.
const dv = (v) => `oklch(var(--${v}) / <alpha-value>)`;
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Nunito', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: dv('p'), 'primary-content': dv('pc'),
        secondary: dv('s'), 'secondary-content': dv('sc'),
        accent: dv('a'), 'accent-content': dv('ac'),
        neutral: dv('n'), 'neutral-content': dv('nc'),
        'base-100': dv('b1'), 'base-200': dv('b2'), 'base-300': dv('b3'), 'base-content': dv('bc'),
        info: dv('in'), success: dv('su'), warning: dv('wa'), error: dv('er'),
      },
    },
  },
};
