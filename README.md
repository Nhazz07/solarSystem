# Solaris 3D

**Solaris 3D** is an interactive 3D solar system exploration website, Keplerian planetary motion simulator, and astronomy learning platform built with **Vanilla JavaScript (ES6+)**, **Three.js**, **GSAP**, **Lucide Icons**, and **Vite**.

---

## Features

### 1. Solar System Explorer (3D Scene)
- Complete interactive 3D model of the **Sun** and all eight major planets (**Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**), plus major natural satellites (**Earth's Moon**, Jupiter's four **Galilean moons** Io/Europa/Ganymede/Callisto in 1:2:4 orbital resonance, and Saturn's **Titan & Enceladus**).
- High-resolution spherical-noise planetary textures (19 equirectangular PNGs including albedo, crater/topography **bump maps**, **Earth ocean specular roughness map**, **Earth night-side city lights**, cloud deck, and radial ring alpha strips) stored in `public/textures/` with an automatic runtime procedural fallback.
- **Animated solar photosphere shader** with convective plasma turbulence, solar limb darkening, and gently breathing radial corona sprites.
- **Analytic ring shadowing** on Saturn and Uranus: planets cast soft-penumbra eclipse shadows onto their rings, and Saturn's rings (including the Cassini Division) project concentric shadow bands onto Saturn's clouds.
- **Instanced Main Asteroid Belt**: 1,200 faceted rocky bodies orbiting between Mars and Jupiter rendered in a single draw call with differential Keplerian rates.
- 3,800-star multi-spectral starfield background with a tilted galactic plane band.
- Smooth `OrbitControls` navigation (rotate, zoom, pan, touch gestures), raycast click selection, hover tooltips, clickable 3D screen-projected labels, **3D Perihelion & Aphelion orbit markers**, and GSAP camera focus transitions that seamlessly track orbiting planets.

### 2. Keplerian Planetary Motion Simulator
- Solves **Kepler's Equation** ($M = E - e \sin E$) via Newton-Raphson iteration from the **J2000.0** reference epoch (`Jan 01, 2000 12:00 TT`).
- Incorporates NASA JPL orbital **eccentricity** ($e$), **inclination** ($i$), **longitude of ascending node** ($\Omega$), **argument of perihelion** ($\omega$), and **mean anomaly at epoch** ($M_0$).
- Axial rotation with true obliquities—including retrograde spin on **Venus** (`177.36°`) and sideways rotation on **Uranus** (`97.77°`)—plus toggleable axial pole indicators.
- Frame-rate-independent delta-time animation (`THREE.Clock`), Play/Pause, **Reverse / Forward time**, 1-day step, **Jump to Today (Live Ephemeris)**, interactive **Date Picker** (1900–2199), Reset to J2000.0, logarithmic speed slider (`0.1` to `365` Earth days/sec) + quick presets, and Orbit/Label/Belt/Moons visibility controls.

### 3. Planet Explorer (Inspector Panel)
- Click any planet, label, or sidebar item to inspect NASA Planetary Fact Sheet metrics: classification, diameter, mass, gravity, average temperature (°C & K), distance from the Sun (AU & million km, perihelion/aphelion), orbital period, rotation period, axial tilt, known moons, atmospheric composition chart, and verified scientific facts.
- Displays **live heliocentric distance (AU)** and **live orbital speed (km/s)** calculated via the vis-viva equation.

### 4. Astronomy Learning Center
- 10 structured lessons covering solar system foundations, nebular formation, universal gravitation, orbital mechanics, planetary rotation & revolution, elliptical orbits, Earth's seasons, solar & lunar eclipses, and terrestrial vs. gas/ice giants.
- Each lesson includes bespoke SVG scientific diagrams, a **Launch 3D Demo** button that directly configures the live 3D scene to illustrate the concept, key scientific concepts, real-world examples, and an interactive Knowledge Check.

### 5. Planet Comparison
- Compare 2 to 4 planets side-by-side across all 8 core astronomical metrics (Diameter, Mass, Gravity, Average Temperature, Distance from Sun, Orbital Period, Rotation Period, and Known Moons).
- Features true-ratio visual diameter circles, interactive horizontal bar charts with Linear/Logarithmic scale toggling, and a structured table separating values and units.

### 6. Astronomy Quiz
- 15-question multiple-choice quiz stored in `src/education/quizData.js` covering planets, gravity, and orbital mechanics.
- Includes live progress indicator, instant answer validation with scientific explanations, score tracking, final mission rank & question review screen, and Restart Quiz functionality.

---

## Scientific Accuracy & Visualization Scale

All numerical metrics and Keplerian orbital ratios are derived from the **NASA Planetary Fact Sheet** and **JPL J2000.0 orbital elements**.

Because real solar system proportions span over four orders of magnitude (at 1:1 scale, Earth would be a microscopic speck over 100 Sun-diameters away), **3D planetary radii and orbital semi-major axes use artistic compression** for comfortable interactive navigation while preserving accurate relative size ordering, true eccentricities, orbital inclinations, and period ratios. A dedicated **Scale Transparency** modal is accessible directly from the 3D viewport.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Play / Pause planetary simulation |
| `B` | Reverse / Forward orbital time direction |
| `T` | Jump to today's live planetary positions |
| `R` | Reset simulation to J2000.0 epoch |
| `1` – `9` | Focus Sun (`1`) through Neptune (`9`) |
| `←` / `→` | Step smoothly to previous / next celestial body |
| `F` | Toggle fullscreen 3D exploration |
| `Escape` | Close active modal/inspector or return to Solar System overview |

---

## Project Structure

```text
solaris-3d/
├── public/
│   └── textures/
│       ├── sun/                # Sun photosphere texture
│       └── planets/            # Planet albedo, bump, roughness, night, cloud, Moon & ring textures
├── scripts/
│   └── generate-textures.mjs   # Procedural spherical-noise PNG texture generator
├── src/
│   ├── core/
│   │   ├── AnimationLoop.js    # Controlled rAF loop with clamped delta time
│   │   ├── CameraManager.js    # PerspectiveCamera & resize handling
│   │   ├── Renderer.js         # WebGLRenderer, DPR cap, ACESFilmic tone mapping
│   │   └── SceneManager.js     # Scene, lighting, and recursive disposal
│   ├── solar-system/
│   │   ├── AsteroidBelt.js     # 1,200-body single-draw-call InstancedMesh main belt
│   │   ├── Orbit.js            # Inclined Keplerian ellipse + Perihelion/Aphelion markers
│   │   ├── Planet.js           # Planet mesh, bump/roughness, night lights, shadowed rings, moons
│   │   ├── SolarSystem.js      # Solar system orchestrator & resource cleanup
│   │   ├── Starfield.js        # Multi-spectral 3D starfield
│   │   ├── Sun.js              # Animated solar photosphere shader + soft corona sprites
│   │   └── planetData.js       # NASA scientific data, satellites & J2000.0 elements
│   ├── simulation/
│   │   ├── OrbitalMechanics.js # Kepler solver, 3D orbital transforms, vis-viva
│   │   └── SimulationController.js
│   ├── controls/
│   │   ├── CameraControls.js   # OrbitControls + GSAP tracking focus transitions
│   │   └── InteractionManager.js
│   ├── education/
│   │   ├── lessons.js          # 10 interactive astronomy lessons & 3D demo configs
│   │   └── quizData.js         # 15 structured multiple-choice quiz questions
│   ├── comparison/
│   │   └── PlanetComparison.js # Interactive 2–4 planet visual & tabular comparison
│   ├── ui/
│   │   ├── LabelsOverlay.js    # Zero-allocation 3D-to-2D clickable labels
│   │   ├── LearningPanel.js    # Astronomy Learning Center modal
│   │   ├── LoadingScreen.js    # Texture preload progress overlay
│   │   ├── PlanetDetails.js    # Right-hand celestial body inspector
│   │   ├── QuizModal.js        # Interactive Astronomy Quiz modal
│   │   ├── Sidebar.js          # Collapsible body list & search
│   │   └── Toolbar.js          # Top nav, bottom simulation dock, settings popover
│   ├── utils/
│   │   ├── ProceduralTextures.js
│   │   ├── TextureManager.js
│   │   ├── dom.js
│   │   └── formatters.js
│   ├── main.js
│   └── style.css
├── index.html
├── vite.config.js
└── package.json
```

---

## Installation & Running

### Prerequisites
- **Node.js** 18+ and **npm**

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (default: `http://localhost:5173`).

### Production Build & Preview
```bash
npm run build
npm run preview
```

### Regenerate Planetary Textures (Optional)
```bash
npm run generate-textures
```
To use custom equirectangular planetary textures (e.g., from NASA or Solar System Scope), replace the matching files inside `public/textures/sun/` and `public/textures/planets/`.
