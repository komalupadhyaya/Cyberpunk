# Cyborg Clock SIS

A futuristic digital clock application with a cyberpunk/cyborg theme built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Real-time Clock**: Displays current time updating every second
- **Date Display**: Shows current date with day, month, and year
- **Format Toggle**: Switch between 12-hour and 24-hour time formats
- **Timezone Support**: Select from multiple timezones worldwide
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Cyberpunk Theme**: Neon glow effects, futuristic fonts, and dark aesthetic
- **Animations**: Smooth transitions, glowing effects, and animated background
- **Dark/Light Mode**: Toggle between dark and light themes
- **Grid Background**: Animated cyberpunk-style grid background
- **System Status**: Simulated system information display

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Custom CSS animations** for cyberpunk effects
- **Google Fonts** (Orbitron & Fira Code) for futuristic typography

## Installation

1. Navigate to the project directory:
   ```bash
   cd Cyborg-Clock-SIS
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
Cyborg-Clock-SIS/
├── src/
│   ├── components/
│   │   └── Clock.tsx          # Main clock component
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles with Tailwind
│   └── vite-env.d.ts          # Vite type definitions
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite configuration
```

## Customization

### Colors
The cyberpunk color scheme can be customized in `tailwind.config.js`:
- `cyber-blue`: #00f5ff
- `cyber-purple`: #bf00ff
- `cyber-pink`: #ff0080
- `cyber-green`: #00ff41
- `cyber-orange`: #ff8c00

### Animations
Custom animations are defined in the Tailwind config:
- `glow`: Pulsing glow effect
- `flicker`: Flickering effect
- `grid-move`: Moving grid background

### Fonts
The app uses two Google Fonts:
- **Orbitron**: For headings and main text
- **Fira Code**: For monospace elements like time display

## Browser Support

- Chrome/Chromium 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License

MIT License - feel free to use this project for personal or commercial purposes.
