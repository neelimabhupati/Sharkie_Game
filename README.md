# Sharkie

A browser-based underwater adventure game built with HTML, CSS, and vanilla JavaScript. Play as Sharkie, collect coins and poison bottles, avoid sea enemies, and defeat the Endboss.

## Features

- Canvas-based gameplay with animated characters and enemies
- Collectible coins and poison bottles
- Tail-slap, bubble, and poison-bubble attacks
- Health bar and collectible counters
- Sound effects and background music, with a mute control
- Touch controls for mobile devices
- Fullscreen, replay, and home-screen controls
- Landscape-mode notice for smaller screens

## How to Play

Move Sharkie through the underwater level, collect items, avoid enemies, and defeat the Endboss.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | Arrow keys | Direction buttons |
| Tail-slap | `Space` | Tail slap |
| Bubble attack (Pufferfish and Jellyfish) | `Q` | Bubble |
| Poison attack (Endboss) | `E` | Poison bubble |

Each poison bottle gives one poison bubble. Four poison bubbles or eight tail slaps defeat the Endboss. Swim away when it attacks.

## Getting Started

### Requirements

- A modern web browser
- Visual Studio Code with the Live Server extension, or another local static web server

### Run locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with Live Server.
4. Play in landscape orientation for the best experience.

This project uses plain HTML, CSS, and JavaScript. No build step is required.

## Project Structure

```text
.
├── index.html
├── javascript/
│   └── game.js
├── models/
│   ├── levels/
│   │   └── level1.js
│   └── *.class.js
├── styles/
├── assets/
│   ├── audio/
│   └── ...
├── images/
└── docs/
```

## Technologies, Credits & Project Purpose

**Technologies:** HTML5, CSS3, JavaScript, and HTML Canvas

**Game development:** Neelima Bhupati  
**Graphics and character assets:** Sharkie asset pack  
**Icons:** Google Material Icons (Apache License 2.0)  
**Project inspiration:** El Pollo Loco tutorial project  
**Music sources:** Freesound and Pixabay Music

This is a personal learning project and is not intended for commercial use.