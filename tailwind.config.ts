import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        carbon: '#141414',
        graphite: '#1c1c1c',
        ash: '#2a2a2a',
        bone: '#f5f0e8',
        mist: '#b8b2a8',
        twist: {
          red: '#e63b2e',
          redDark: '#b82a20',
          redGlow: '#ff4d3a'
        },
        ember: '#ff6a3d'
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif']
      },
      letterSpacing: {
        tightest: '-0.04em'
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(to bottom, transparent, #0a0a0a)',
      }
    }
  }
}
