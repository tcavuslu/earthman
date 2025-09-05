# EarthMan Game 🌍

A retro-style arcade game where you play as Earth and must save the planet by collecting trees while avoiding pollution obstacles. Designed by **Iremnur Celilogullari**, **Arsen Tsntsgoukian**, and **Taha Cavuslu** to raise awareness about global warming and inspire actions to reduce CO₂ emissions.

## Game Overview

EarthMan is a Pac-Man-inspired game with an environmental twist. You control Earth (represented by an animated sprite) and must navigate through a maze to collect all the trees while avoiding dangerous pollution entities. The game features power-ups, multiple enemy types, and environmental allies to help you on your mission.

## Objective

- **Primary Goal**: Collect all the trees scattered throughout the maze to restore Earth's health
- **Secondary Goal**: Survive as long as possible while avoiding pollution obstacles
- **Lives**: You start with 3 lives (hearts)
- **Score**: Earn points by collecting trees and eating enemies when powered up

## 🎮 Controls

| Key | Action |
|-----|--------|
| `W` or `↑` | Move Up |
| `S` or `↓` | Move Down |
| `A` or `←` | Move Left |
| `D` or `→` | Move Right |
| `ESC` | Pause/Resume Game |
| `Enter` | Select Menu Option |

## 🎮 Gameplay Features

### Characters & Entities

#### 🌍 Player (Earth)
- Animated sprite with smooth movement
- 3 lives to complete the mission
- Invulnerability period after taking damage
- Power-up abilities when collecting allies

#### 🌳 Collectibles
- **Trees**: Primary collectibles that restore Earth's health
- **Environmental Allies**: Power-up items that grant special abilities
  - Sun
  - Recycle
  - Water
  - Wind Tirbunes

#### 🏭 Enemies (Pollution)
- **Factory**: Industrial pollution
- **Oil**: Oil spill contamination
- **Plastic**: Plastic waste
- **Jet**: Air pollution
- **Forest Fire**: Fire damage
- **Tank**: Military pollution

### Power-Up System

When you collect an environmental ally:
- **Duration**: 5 seconds of power-up time
- **Effects**:
  - All enemies become frightened (blue tinted)
  - You can eat enemies for bonus points (1000 points each)
  - Enemies move faster when frightened
  - Visual timer shows remaining power-up time

### Special Features

- **Tunnel System**: Special portals on row 10 allow instant travel from left to right edge
- **Smooth Animation**: 60 FPS gameplay with sprite animations
- **Audio System**: Environmental sound effects for different interactions
- **FPS Display**: Real-time performance monitoring
- **Timer**: Track your completion time
- **Score System**: Points for trees (10 each) and enemies (1000 each)

## 🚀 How to Run

### Prerequisites
- Go 1.21 or later
- Modern web browser with JavaScript enabled

### Installation & Setup

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd make-your-game
   ```

2. **Install dependencies** (for CSS compilation)
   ```bash
   npm install
   ```

3. **Compile CSS** (optional, for development)
   ```bash
   npm run watch
   ```

4. **Start the server**
   ```bash
   go run main.go
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

### Alternative: Direct File Access
You can also open `index.html` directly in your browser, but some features may not work due to CORS restrictions.

## 🎨 Technical Details

### Architecture
- **Frontend**: Vanilla JavaScript with ES6 modules
- **Styling**: Tailwind CSS with custom animations
- **Server**: Go HTTP server for local development
- **Assets**: WebP images and MP3 audio files

### File Structure
```
make-your-game/
├── assets/                 # Game assets (images, audio)
├── src/
│   ├── js/
│   │   ├── main.js        # Main application entry point
│   │   ├── game.js        # Core game logic
│   │   ├── player.js      # Player character
│   │   ├── map.js         # Game map and rendering
│   │   ├── config.js      # Game configuration
│   │   ├── ghosts/        # Enemy and ally AI
│   │   ├── menu/          # Menu system
│   │   └── systems/       # Game systems (audio, collision, etc.)
│   ├── input.css          # CSS source
│   └── output.css         # Compiled CSS
├── index.html             # Main HTML file
├── main.go               # Go server
├── package.json          # Node.js dependencies
└── go.mod               # Go module file
```

### Game Systems

1. **Collision System**: Handles player-enemy and player-ally interactions
2. **Audio System**: Manages sound effects and music
3. **Score System**: Tracks collectibles and scoring
4. **Timer System**: Game time tracking with pause/resume
5. **Menu System**: Main menu, instructions, and settings
6. **Animation System**: Sprite animations and visual effects

## 🎯 Game Modes

### Main Menu
- **Start Game**: Begin a new game
- **Instructions**: View game rules and controls
- **Settings**: Toggle sound effects and FPS display

### In-Game
- **Pause**: Press ESC or click pause button
- **Resume**: Continue from where you left off
- **New Game**: Start fresh (resets everything)

## 🏆 Scoring System

| Action | Points |
|--------|--------|
| Collect Tree | 10 points |
| Eat Enemy (when powered up) | 1000 points |

## 🎵 Audio

The game includes environmental sound effects:
- Different sounds for each pollution type
- Power-up collection sound
- Win/lose music
- Background environmental audio

## ⚙️ Settings

- **Sound Effects**: Toggle audio on/off
- **FPS Display**: Show/hide frame rate counter
- Settings are saved in browser localStorage

## 🐛 Debug Features

The game includes debug options in `config.js`:
- `QUICK_WIN`: Enable for faster testing
- `WIN_AFTER_COLLECTS`: Set minimum collectibles for win condition

## 🎨 Visual Style

- **Retro pixel art** aesthetic
- **Smooth animations** at 60 FPS
- **Environmental theme** with nature vs. pollution
- **Responsive design** with CSS Grid layout
- **Custom cursors** for enhanced immersion

## 🚀 Performance

- Optimized for 60 FPS gameplay
- Efficient collision detection
- Smooth sprite animations
- Minimal memory usage
- Hardware-accelerated CSS transforms

## 🤝 Contributing

This game was designed and developed by:
- **Iremnur** - Game Design & Development
- **Arsen** - Game Design & Development  
- **Taha** - Game Design & Development

## 📄 License

This project is created for educational purposes. Feel free to use and modify for learning.

---

**Save the planet, one tree at a time! 🌍🌳**
