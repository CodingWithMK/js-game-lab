# 🎮 js-game-lab 🚀  
A JavaScript Game Development Playground

**js-game-lab** is a personal game development laboratory where I document my journey of learning and building games using modern JavaScript.  
This repository includes mini-games, engine components, experiments, learning notes, and reusable structures that form the foundation of 2D game development in JavaScript.

> Tech Stack: **JavaScript (ES6+), HTML5 Canvas**, optional **PixiJS**, **Phaser**, **Three.js**

---

## 📂 Repository Contents

This repository contains:

- 🕹️ **Mini Games**
  - Pong  
  - Snake  
  - Breakout  
  - Tetris  
  - Flappy Bird clone  
  - Space Shooter  
  - Top-down movement demos  
- 🧠 **Game Programming Fundamentals**
  - Game loop  
  - Delta time, time scaling, frame control  
  - Input handling  
  - Collision detection  
  - Sprite animations  
  - Entity updates & state
- 🏗️ **Reusable Engine Utilities**
  - Core `Game` class  
  - Scene manager  
  - Input manager  
  - Asset loader  
  - Physics helpers  
  - Math utilities
- 🧪 **Experimental Prototypes**
  - Particle systems  
  - AI movement / simple steering  
  - Camera follow system  
  - Canvas optimization tests
- 📘 **Learning Notes**
  - HTML5 canvas basics  
  - Architecture patterns  
  - Performance optimization  
  - Debugging tools

---

## 🛠️ Technologies Used

- **Language:** JavaScript (ES6+)
- **Rendering:** HTML5 Canvas
- **Optional Libraries:**
  - Phaser  
  - PixiJS  
  - Matter.js  
  - Three.js  
- **Development Tools:**
  - Node.js  
  - npm / pnpm / bun  
  - Vite (optional dev server)  
  - Git & GitHub  

---

## 📁 Project Structure

> Example structure — your actual structure may vary.

```bash
js-game-lab/
├─ README.md
├─ package.json
├─ vite.config.js (optional)
├─ public/
│  └─ index.html
├─ assets/
│  ├─ images/
│  ├─ sounds/
│  └─ sprites/
├─ src/
│  ├─ engine/
│  │  ├─ Game.js
│  │  ├─ Scene.js
│  │  ├─ Input.js
│  │  ├─ Loader.js
│  │  ├─ Physics.js
│  │  └─ Utils.js
│  ├─ games/
│  │  ├─ pong/
│  │  │  ├─ pong.js
│  │  ├─ snake/
│  │  │  ├─ snake.js
│  │  ├─ breakout/
│  │  │  ├─ breakout.js
│  │  ├─ flappy/
│  │  │  ├─ flappy.js
│  │  └─ ...
│  ├─ experiments/
│  │  ├─ particles.js
│  │  ├─ collisions.js
│  │  └─ movement.js
│  └─ main.js
└─ docs/
   ├─ game_loop.md
   ├─ canvas_basics.md
   └─ architecture_notes.md

---

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/CodingWithMK/js-game-lab.git
cd js-game-lab
```

### 2. Install dependencies

Choose your package manager:

```bash
npm install
# or
pnpm install
# or
bun install
```

---

## ▶️ Running the Project

### Start the development server (Recommended)

If the project uses Vite:

```bash
npm run dev
```

Then open:

```
http://localhost:5173
```

---

### Running a specific game manually

For Canvas-only projects that don’t rely on a bundler, you can simply open:

```
public/index.html
```

You can switch between games by changing the script reference inside `index.html`, e.g.:

```html
<script src="/src/games/pong/pong.js"></script>
```

---


## 📌 Roadmap

Planned or ongoing additions:

* [x] Basic game loop implementation
* [ ] Pong
* [ ] Snake
* [ ] Breakout
* [ ] Tetris
* [ ] Flappy Bird clone
* [ ] Particle effects engine
* [ ] Simple physics helpers
* [ ] Camera system
* [ ] Small reusable JavaScript game engine
* [ ] Audio manager

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch:

   ```bash
   git checkout -b feature/new-game
   ```
3. Commit your changes:

   ```bash
   git commit -m "Added a new mini-game"
   ```
4. Push to your fork:

   ```bash
   git push origin feature/new-game
   ```
5. Open a Pull Request 🎉

---

## 🧾 License

Example:

```
MIT License
```

---

## 📬 Contact

* GitHub Issues
* Email: [musabkaya007@gmail.com](mailto:musabkaya007@gmail.com)
* LinkedIn: [https://www.linkedin.com/in/muhammed-musab-kaya-9817a222a/](https://www.linkedin.com/in/muhammed-musab-kaya-9817a222a/)

---

## ⭐ Support This Project

If you find this repository helpful:

* ⭐ Give it a star
* Share it with other JavaScript game developers

> Keep experimenting, keep building, and most importantly — have fun.
> Your imagination is the only limit in JavaScript game development! 🎮🔥
