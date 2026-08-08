/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0D12',
        panel: '#12161D',
        panel2: '#171C25',
        edge: '#232933',
        amber: '#E3A544',
        cyan: '#4FD1C5',
        coral: '#E2665A',
        slate: {
          light: '#D8DCE3',
          mid: '#88909C',
          dim: '#565D68'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at 1px 1px, rgba(216,220,227,0.06) 1px, transparent 0)'
      }
    }
  },
  plugins: []
}
