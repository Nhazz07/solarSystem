/**
 * Structured educational curriculum for the Solaris 3D Astronomy Learning Center.
 * Covers all 10 core topics with scientifically accurate explanations, bespoke SVG diagrams,
 * live 3D scene demonstrations, key concepts, real-world examples, and knowledge checks.
 */

export const LESSONS = [
  {
    id: 'solar-system-overview',
    number: 1,
    title: 'What is the solar system?',
    category: 'Foundations',
    readTime: '3 min',
    summary:
      'A gravitationally bound planetary system centered on the Sun, encompassing eight major planets, dwarf planets, moons, asteroids, and comets.',
    explanation: [
      'The Solar System is our cosmic neighborhood—a vast family of celestial bodies held together by the gravitational pull of a single G2V main-sequence star: the Sun. Containing 99.86% of the entire system’s mass, the Sun governs the trajectories of everything orbiting around it.',
      'Orbiting the Sun in the same counter-clockwise direction (when viewed from above Earth’s North Pole) are eight major planets: four compact rocky terrestrial planets in the inner system (Mercury, Venus, Earth, Mars) and four massive giant planets in the outer system (gas giants Jupiter and Saturn, plus ice giants Uranus and Neptune).',
      'Beyond the major planets, the Solar System includes hundreds of natural satellites (moons), the Asteroid Belt between Mars and Jupiter, the icy Kuiper Belt beyond Neptune (home to dwarf planet Pluto), and the distant spherical Oort Cloud extending tens of thousands of Astronomical Units into space.',
    ],
    concepts: [
      {
        term: 'Astronomical Unit (AU)',
        detail: 'The average distance from Earth to the Sun—approximately 149.6 million km—used as a standard yardstick across the Solar System.',
      },
      {
        term: 'Ecliptic Plane',
        detail: 'The flat disk-like plane defined by Earth’s orbit around the Sun; all eight planets orbit within a few degrees of this plane.',
      },
      {
        term: 'Scale Reality',
        detail: 'Space is overwhelmingly empty: Neptune orbits 30 AU away—nearly 4.5 billion km from the Sun—requiring over 4 hours for sunlight to arrive.',
      },
    ],
    examples: [
      'NASA’s Voyager 1 spacecraft, launched in 1977 and traveling at ~17 km/s, took 35 years just to cross the heliopause into interstellar space.',
      'Even light, moving at 299,792 km/s, takes 8 minutes 20 seconds to reach Earth and 5.5 hours to reach Pluto.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Solar System Architecture Diagram">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="32" cy="75" r="22" fill="#fbbf24" opacity="0.92"/>
        <circle cx="32" cy="75" r="30" fill="#fbbf24" opacity="0.16"/>
        <line x1="60" y1="75" x2="405" y2="75" stroke="#1e293b" stroke-dasharray="3 4"/>
        <!-- Inner Terrestrial -->
        <circle cx="76" cy="75" r="3" fill="#a8a29e"/>
        <circle cx="96" cy="75" r="4.5" fill="#e5c17d"/>
        <circle cx="118" cy="75" r="4.8" fill="#38bdf8"/>
        <circle cx="140" cy="75" r="3.6" fill="#e07a5f"/>
        <!-- Asteroid belt band -->
        <rect x="155" y="42" width="22" height="66" rx="4" fill="#64748b" opacity="0.14"/>
        <text x="166" y="34" fill="#94a3b8" font-size="8.5" text-anchor="middle">Asteroid Belt</text>
        <!-- Outer Giants -->
        <circle cx="215" cy="75" r="14" fill="#d9a472"/>
        <ellipse cx="272" cy="75" rx="22" ry="6" fill="none" stroke="#e3cc96" stroke-width="2.2" transform="rotate(-14 272 75)"/>
        <circle cx="272" cy="75" r="11" fill="#e3cc96"/>
        <circle cx="332" cy="75" r="7.5" fill="#7dd3fc"/>
        <circle cx="378" cy="75" r="7.2" fill="#3b82f6"/>
        <text x="108" y="128" fill="#38bdf8" font-size="9.5" text-anchor="middle">Inner Terrestrial (0.39–1.52 AU)</text>
        <text x="295" y="128" fill="#fbbf24" font-size="9.5" text-anchor="middle">Outer Giants (5.2–30.0 AU)</text>
      </svg>
    `,
    demo: {
      label: 'Explore Full Solar System Overview',
      bannerText: 'Demo: Complete Solar System — Observe the inner rocky planets and outer giants orbiting near the ecliptic plane.',
      action: { type: 'overview', speed: 18, showOrbits: true, showLabels: true, showAxialTilt: false },
    },
    check: {
      question: 'Roughly what percentage of the entire Solar System’s mass is contained in the Sun?',
      options: ['About 52%', 'About 78%', 'About 99.86%', 'About 35%'],
      correctIndex: 2,
      feedback: 'The Sun accounts for 99.86% of the Solar System’s total mass, while Jupiter holds most of the remaining 0.14%.',
    },
  },
  {
    id: 'solar-system-formation',
    number: 2,
    title: 'How did the solar system form?',
    category: 'Origins',
    readTime: '4 min',
    summary:
      'Born ~4.6 billion years ago from the gravitational collapse of a rotating interstellar cloud of gas and dust—the solar nebula.',
    explanation: [
      'Roughly 4.6 billion years ago, a dense region within a giant molecular cloud of hydrogen, helium, and heavier dust grains began collapsing under its own gravity—likely nudged by shockwaves from a nearby supernova explosion.',
      'As the cloud contracted, conservation of angular momentum caused it to spin faster and flatten into a rotating protoplanetary disk—much like pizza dough spinning flat. At the hot, dense center, pressure and temperature soared until hydrogen fusion ignited, forming the young Sun.',
      'Within the cooler disk, microscopic dust grains collided and stuck together (accretion) to form kilometer-wide planetesimals, which merged into protoplanets. Close to the hot Sun, only refractory rocks and metals could condense, building the terrestrial planets. Beyond the "frost line," abundant water, ammonia, and methane ices let massive cores grow quickly enough to capture huge envelopes of hydrogen and helium, creating the giant planets.',
    ],
    concepts: [
      {
        term: 'Conservation of Angular Momentum',
        detail: 'Explains why the collapsing cloud flattened into a disk and why all eight planets orbit in the same direction and nearly the same plane.',
      },
      {
        term: 'The Frost Line (~2.7 AU)',
        detail: 'The distance from the young Sun beyond which temperatures dropped low enough for volatile ices to freeze solid, fueling giant planet growth.',
      },
      {
        term: 'Accretion',
        detail: 'The gradual buildup of planets from microscopic dust to pebbles, planetesimals, and planetary embryos via gravity and collisions.',
      },
    ],
    examples: [
      'Astronomers using the ALMA radio telescope have directly photographed concentric protoplanetary disks around young stars like HL Tauri, catching newborn planets carving gaps in dust disks right now.',
      'Radiometric dating of ancient chondrite meteorites gives the Solar System’s precise age: 4.568 billion years.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Nebular Hypothesis Formation Stages">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Stage 1 -->
        <circle cx="65" cy="68" r="32" fill="#38bdf8" opacity="0.14"/>
        <circle cx="65" cy="68" r="18" fill="#38bdf8" opacity="0.24"/>
        <text x="65" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">1. Nebula Collapse</text>
        <!-- Arrow -->
        <path d="M108 68 L132 68" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr)"/>
        <!-- Stage 2 -->
        <ellipse cx="210" cy="68" rx="56" ry="14" fill="#fbbf24" opacity="0.18" stroke="#fbbf24" stroke-opacity="0.5"/>
        <circle cx="210" cy="68" r="11" fill="#fbbf24"/>
        <text x="210" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">2. Protoplanetary Disk</text>
        <!-- Stage 3 -->
        <ellipse cx="348" cy="68" rx="54" ry="16" fill="none" stroke="#38bdf8" stroke-opacity="0.45"/>
        <ellipse cx="348" cy="68" rx="32" ry="9" fill="none" stroke="#38bdf8" stroke-opacity="0.5"/>
        <circle cx="348" cy="68" r="8" fill="#fbbf24"/>
        <circle cx="380" cy="68" r="3" fill="#38bdf8"/>
        <circle cx="300" cy="74" r="5" fill="#d9a472"/>
        <text x="348" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">3. Coplanar Planets</text>
      </svg>
    `,
    demo: {
      label: 'Inspect Coplanar Ecliptic Disk in 3D',
      bannerText: 'Demo: Ecliptic Edge-On View — Notice how all eight planets orbit nearly in one flat plane left over from the solar nebula.',
      action: { type: 'view', position: [0, 14, 185], target: [0, 0, 0], speed: 25, showOrbits: true, showLabels: true },
    },
    check: {
      question: 'Why do all eight planets orbit the Sun in the same direction and nearly the same flat plane?',
      options: [
        'Solar wind pushed them into alignment recently',
        'They formed inside a single rotating, flattened protoplanetary disk',
        'Jupiter’s magnetic field forces all orbits to stay flat',
        'Random coincidence after planets were captured from deep space',
      ],
      correctIndex: 1,
      feedback: 'Planets inherited the shared orbital direction and flat plane of the rotating protoplanetary disk from which they accreted.',
    },
  },
  {
    id: 'gravity-fundamentals',
    number: 3,
    title: 'What is gravity?',
    category: 'Physics',
    readTime: '3 min',
    summary:
      'The universal attractive force between any two objects with mass—and in Einstein’s relativity, the curvature of spacetime itself.',
    explanation: [
      'Gravity is the fundamental force that draws every object with mass toward every other object with mass. Isaac Newton expressed its strength in 1687 with the Law of Universal Gravitation: the force increases proportionally with the product of two masses and weakens rapidly with the square of the distance between them (F = G·m₁·m₂ / r²).',
      'Double the distance between a planet and the Sun, and the Sun’s gravitational pull drops to one-fourth its strength. Because the Sun is 333,000 times more massive than Earth, its gravitational field dominates the Solar System out to over a light-year.',
      'In 1915, Albert Einstein deepened our understanding with General Relativity, showing that mass and energy curve the fabric of spacetime. Planets follow the straightest possible paths (geodesics) through the curved spacetime created by the Sun.',
    ],
    concepts: [
      {
        term: 'Inverse-Square Law',
        detail: 'Gravitational pull scales as 1/r². Neptune at 30 AU feels 1/900th the solar gravitational acceleration that Earth experiences at 1 AU.',
      },
      {
        term: 'Surface Gravity vs. Mass',
        detail: 'A planet’s surface gravity depends on both mass and radius (g = G·M / R²). Saturn is 95× Earth’s mass, yet because it is huge and low-density, its cloud-top gravity (10.44 m/s²) is nearly identical to Earth’s (9.81 m/s²).',
      },
      {
        term: 'Mutual Attraction',
        detail: 'Planets pull back on the Sun too, making the Sun wobble slightly around the Solar System’s shared center of mass (barycenter).',
      },
    ],
    examples: [
      'Astronomers discover exoplanets around distant stars by measuring the tiny gravitational wobble those planets induce on their host stars.',
      'On Mars (g = 3.71 m/s²), a 70 kg astronaut has the same mass as on Earth, but weighs only ~38% as much.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Gravity Inverse Square Law Diagram">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="70" cy="75" r="24" fill="#fbbf24"/>
        <circle cx="70" cy="75" r="46" fill="none" stroke="#fbbf24" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <circle cx="70" cy="75" r="88" fill="none" stroke="#fbbf24" stroke-opacity="0.14" stroke-dasharray="3 3"/>
        <circle cx="170" cy="75" r="7" fill="#38bdf8"/>
        <line x1="160" y1="75" x2="108" y2="75" stroke="#38bdf8" stroke-width="2.5"/>
        <polygon points="102,75 112,70 112,80" fill="#38bdf8"/>
        <text x="170" y="54" fill="#e2e8f0" font-size="9.5" text-anchor="middle">1r → Force = F</text>
        <circle cx="310" cy="75" r="7" fill="#60a5fa"/>
        <line x1="300" y1="75" x2="275" y2="75" stroke="#60a5fa" stroke-width="1.5"/>
        <polygon points="270,75 278,71 278,79" fill="#60a5fa"/>
        <text x="310" y="54" fill="#e2e8f0" font-size="9.5" text-anchor="middle">2r → Force = F / 4</text>
        <text x="210" y="130" fill="#94a3b8" font-size="9.5" text-anchor="middle">Newton’s Inverse-Square Law: F = G · (m₁ · m₂) / r²</text>
      </svg>
    `,
    demo: {
      label: 'Focus on the Sun’s Gravitational Anchor',
      bannerText: 'Demo: The Sun — Containing 99.86% of the Solar System’s mass, its gravity bends every planetary trajectory into a bound orbit.',
      action: { type: 'focus', bodyId: 'sun', speed: 12, showOrbits: true, showLabels: true },
    },
    check: {
      question: 'If a planet moved to twice its original distance from the Sun, how would the Sun’s gravitational pull on it change?',
      options: ['It would become half as strong', 'It would become one-fourth as strong', 'It would stay the same', 'It would become twice as strong'],
      correctIndex: 1,
      feedback: 'Because gravity follows an inverse-square law (1/r²), doubling the distance reduces gravitational force to 1/(2²) = 1/4.',
    },
  },
  {
    id: 'why-planets-orbit',
    number: 4,
    title: 'Why do planets orbit the Sun?',
    category: 'Orbital Mechanics',
    readTime: '3 min',
    summary:
      'An orbit is a continuous balance between a planet’s sideways forward inertia and the Sun’s inward gravitational pull—perpetual free-fall that always misses.',
    explanation: [
      'A common misconception is that there is "no gravity" in space, or that planets need rockets to stay up. In reality, planets are constantly falling toward the Sun under strong gravity—while simultaneously moving sideways at tens of thousands of kilometers per hour.',
      'According to Newton’s First Law (inertia), without the Sun’s gravity a moving planet would shoot off into deep space in a straight line. Gravity continuously curves that straight-line path inward. At the right orbital velocity, the curve of the planet’s fall matches the curve of its orbit around the Sun.',
      'Because gravity is much stronger near the Sun, inner planets must move dramatically faster to stay in orbit: Mercury races at an average of 47.4 km/s, Earth travels at 29.8 km/s, while distant Neptune glides at just 5.4 km/s.',
    ],
    concepts: [
      {
        term: 'Tangential Velocity vs. Centripetal Gravity',
        detail: 'Forward momentum tries to carry a planet straight ahead; solar gravity pulls perpendicular toward the Sun, bending motion into a closed ellipse.',
      },
      {
        term: 'Orbital Speed Decreases with Distance',
        detail: 'For near-circular orbits, v ≈ √(GM / r). Closer planets orbit much faster than outer planets.',
      },
      {
        term: 'Vacuum of Space',
        detail: 'With virtually zero atmospheric drag in interplanetary space, planets retain their orbital energy for billions of years.',
      },
    ],
    examples: [
      'The International Space Station experiences ~89% of Earth’s surface gravity, yet astronauts float because the station is falling around Earth at 7.66 km/s.',
      'Mercury completes over 4 full orbits in the time Earth takes to finish one.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Orbital Velocity and Gravity Balance">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="150" cy="82" r="16" fill="#fbbf24"/>
        <ellipse cx="195" cy="82" rx="115" ry="52" fill="none" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="4 4"/>
        <circle cx="285" cy="50" r="7" fill="#38bdf8"/>
        <!-- Velocity arrow (tangent) -->
        <line x1="285" y1="50" x2="228" y2="25" stroke="#34d399" stroke-width="2.2"/>
        <polygon points="222,22 233,22 229,31" fill="#34d399"/>
        <text x="278" y="22" fill="#34d399" font-size="9">Forward Velocity (Inertia)</text>
        <!-- Gravity arrow (inward) -->
        <line x1="285" y1="50" x2="215" y2="68" stroke="#f59e0b" stroke-width="2.2"/>
        <polygon points="208,70 218,63 220,72" fill="#f59e0b"/>
        <text x="298" y="75" fill="#f59e0b" font-size="9">Solar Gravity</text>
        <text x="210" y="143" fill="#94a3b8" font-size="9" text-anchor="middle">Resultant curved path = Stable Orbit</text>
      </svg>
    `,
    demo: {
      label: 'Compare Inner vs. Outer Orbital Speeds',
      bannerText: 'Demo: Inner Solar System Velocity — Watch Mercury race rapidly inside while Mars moves more slowly farther from the Sun.',
      action: { type: 'view', position: [0, 72, 24], target: [0, 0, 0], speed: 24, showOrbits: true, showLabels: true },
    },
    check: {
      question: 'Why does Mercury orbit the Sun much faster than Neptune?',
      options: [
        'Mercury has more mass than Neptune',
        'The Sun’s gravitational pull is much stronger closer to the Sun, requiring higher speed to stay in orbit',
        'Mercury’s rings push it forward',
        'Neptune is slowed down by thick space air',
      ],
      correctIndex: 1,
      feedback: 'Closer to the Sun, gravity is vastly stronger, so Mercury must travel at ~47.4 km/s to balance that inward pull, compared to Neptune’s 5.4 km/s.',
    },
  },
  {
    id: 'planetary-rotation',
    number: 5,
    title: 'What is planetary rotation?',
    category: 'Planetary Motion',
    readTime: '3 min',
    summary:
      'The spinning of a planet around its own internal axis, creating the cycle of day and night and shaping atmospheric wind bands.',
    explanation: [
      'Planetary rotation is a planet’s spin around an imaginary line passing through its North and South Poles—its rotational axis. As a planet turns, different regions rotate into sunlight (day) and out into shadow (night).',
      'Rotation periods vary dramatically across the Solar System. Massive Jupiter spins once in just 9 hours 55 minutes, whipping its clouds into stretched bands and bulging its equator outward. By contrast, Venus takes 243 Earth days to complete a single rotation—longer than its own year!',
      'While most planets spin counter-clockwise (prograde) when viewed from above the ecliptic North Pole, two worlds break the rule: Venus rotates slowly backwards (retrograde, axial tilt 177.4°), and Uranus rolls on its side with an extreme 97.8° tilt—both likely scarred by colossal impacts during the Solar System’s youth.',
    ],
    concepts: [
      {
        term: 'Sidereal vs. Solar Day',
        detail: 'A sidereal day measures one exact 360° spin relative to distant stars (23h 56m on Earth); a solar day (24h 00m) is slightly longer because Earth also moves along its orbit.',
      },
      {
        term: 'Prograde vs. Retrograde Spin',
        detail: 'Six planets spin prograde (west-to-east). Venus and Uranus exhibit retrograde rotation.',
      },
      {
        term: 'Coriolis Effect',
        detail: 'Fast rotation deflects moving air currents into rotating cyclones and banded jet streams, vividly seen on Earth, Jupiter, and Saturn.',
      },
    ],
    examples: [
      'Earth’s equator moves at ~1,670 km/h as it rotates, giving rockets launched near the equator an extra eastward boost into orbit.',
      'Because Mercury is in a 3:2 spin-orbit resonance, a single solar day (sunrise to sunrise) on Mercury lasts 176 Earth days—two full Mercurian years!',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Planetary Rotation and Day-Night Terminator">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Sunlight rays from left -->
        <line x1="20" y1="45" x2="115" y2="45" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <line x1="20" y1="75" x2="115" y2="75" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <line x1="20" y1="105" x2="115" y2="105" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <text x="58" y="28" fill="#fbbf24" font-size="9" text-anchor="middle">Sunlight</text>
        <!-- Planet split day/night -->
        <circle cx="210" cy="75" r="38" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <path d="M210 37 A38 38 0 0 0 210 113 Z" fill="#38bdf8" opacity="0.55"/>
        <!-- Tilted Axis -->
        <line x1="228" y1="22" x2="192" y2="128" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>
        <text x="234" y="24" fill="#38bdf8" font-size="9">North Pole Axis</text>
        <text x="165" y="79" fill="#f8fafc" font-size="9" text-anchor="middle">DAY</text>
        <text x="255" y="79" fill="#94a3b8" font-size="9" text-anchor="middle">NIGHT</text>
        <text x="342" y="72" fill="#cbd5e1" font-size="9" text-anchor="middle">Day-Night</text>
        <text x="342" y="85" fill="#cbd5e1" font-size="9" text-anchor="middle">Terminator</text>
      </svg>
    `,
    demo: {
      label: 'Observe Jupiter’s Rapid Axial Rotation',
      bannerText: 'Demo: Planetary Rotation — Watch Jupiter spin rapidly around its axis (only 9.93 hours per full rotation!).',
      action: { type: 'focus', bodyId: 'jupiter', speed: 2.5, showOrbits: true, showLabels: false, showAxialTilt: true },
    },
    check: {
      question: 'Which planet in our Solar System rotates the fastest on its axis?',
      options: ['Mercury', 'Earth', 'Jupiter', 'Neptune'],
      correctIndex: 2,
      feedback: 'Despite being the largest planet, Jupiter completes a full rotation in just 9 hours and 55 minutes.',
    },
  },
  {
    id: 'planetary-revolution',
    number: 6,
    title: 'What is planetary revolution?',
    category: 'Planetary Motion',
    readTime: '3 min',
    summary:
      'The complete orbital journey of a planet around the Sun, defining the length of its year according to Kepler’s Third Law.',
    explanation: [
      'While rotation is spinning in place (creating days), revolution is traveling around the Sun along a closed orbital track (creating years). Earth takes 365.256 days to complete one sidereal revolution—the extra quarter-day is why we add a leap day every four years.',
      'Johannes Kepler discovered a remarkable mathematical harmony linking orbital distance and revolution time, known as Kepler’s Third Law: the square of a planet’s orbital period (P²) is proportional to the cube of its semi-major axis (a³).',
      'Because outer planets both travel vastly longer paths and move much more slowly under weaker solar gravity, their years stretch enormously: Mars takes 1.88 Earth years, Saturn takes 29.5 years, and Neptune takes nearly 165 Earth years to circle the Sun once.',
    ],
    concepts: [
      {
        term: 'Kepler’s Third Law (P² = a³)',
        detail: 'When period P is in Earth years and semi-major axis a is in AU, P² = a³ holds accurately for every planet around the Sun.',
      },
      {
        term: 'Synodic vs. Sidereal Period',
        detail: 'Sidereal period is one true 360° orbit relative to the stars; synodic period is the time between successive planetary alignments (oppositions) as seen from Earth.',
      },
    ],
    examples: [
      'Check Kepler’s Third Law for Jupiter: a = 5.20 AU → a³ ≈ 140.6; √140.6 ≈ 11.86 Earth years—matching Jupiter’s measured orbital period!',
      'Neptune was discovered in 1846 and didn’t complete its very first full revolution since discovery until July 2011.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Kepler Third Law Period vs Distance">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <text x="20" y="24" fill="#94a3b8" font-size="9">Orbital Period (Earth Years)</text>
        <rect x="28" y="102" width="32" height="14" rx="2" fill="#a8a29e"/>
        <text x="44" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Mer</text>
        <text x="44" y="96" fill="#94a3b8" font-size="8" text-anchor="middle">0.24y</text>
        <rect x="82" y="96" width="32" height="20" rx="2" fill="#38bdf8"/>
        <text x="98" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Earth</text>
        <text x="98" y="90" fill="#94a3b8" font-size="8" text-anchor="middle">1.0y</text>
        <rect x="136" y="88" width="32" height="28" rx="2" fill="#e07a5f"/>
        <text x="152" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Mars</text>
        <text x="152" y="82" fill="#94a3b8" font-size="8" text-anchor="middle">1.88y</text>
        <rect x="194" y="68" width="32" height="48" rx="2" fill="#d9a472"/>
        <text x="210" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Jup</text>
        <text x="210" y="62" fill="#94a3b8" font-size="8" text-anchor="middle">11.9y</text>
        <rect x="252" y="54" width="32" height="62" rx="2" fill="#e3cc96"/>
        <text x="268" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Sat</text>
        <text x="268" y="48" fill="#94a3b8" font-size="8" text-anchor="middle">29.5y</text>
        <rect x="310" y="38" width="32" height="78" rx="2" fill="#7dd3fc"/>
        <text x="326" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Ura</text>
        <text x="326" y="32" fill="#94a3b8" font-size="8" text-anchor="middle">84.0y</text>
        <rect x="366" y="24" width="32" height="92" rx="2" fill="#3b82f6"/>
        <text x="382" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Nep</text>
        <text x="382" y="19" fill="#94a3b8" font-size="8" text-anchor="middle">164.8y</text>
      </svg>
    `,
    demo: {
      label: 'Run High-Speed Revolution Time-Lapse',
      bannerText: 'Demo: Planetary Revolution (120 days/sec) — Compare rapid inner revolutions against slow multi-decade outer orbits.',
      action: { type: 'view', position: [0, 145, 165], target: [0, 0, 0], speed: 120, showOrbits: true, showLabels: true },
    },
    check: {
      question: 'According to Kepler’s Third Law (P² = a³), what is the orbital period of a hypothetical planet orbiting at 4 AU from the Sun?',
      options: ['4 Earth years', '8 Earth years', '16 Earth years', '64 Earth years'],
      correctIndex: 1,
      feedback: 'a³ = 4³ = 64, and P = √64 = 8 Earth years!',
    },
  },
  {
    id: 'elliptical-orbits',
    number: 7,
    title: 'What are elliptical orbits?',
    category: 'Orbital Mechanics',
    readTime: '4 min',
    summary:
      'Planets do not move in perfect circles—they trace ellipses with the Sun offset at one focus, speeding up near perihelion and slowing down at aphelion.',
    explanation: [
      'For centuries, astronomers assumed celestial orbits had to be perfect circles. In 1609, using Tycho Brahe’s meticulous observations of Mars, Johannes Kepler proved otherwise: every planet orbits in an ellipse with the Sun located at one of its two focal points (Kepler’s First Law).',
      'The shape of an ellipse is measured by its eccentricity (e), ranging from 0 (a perfect circle) toward 1 (highly elongated). Venus’s orbit is nearly circular (e = 0.0068), Earth’s is gently elliptical (e = 0.0167), while Mars (e = 0.0934) and especially Mercury (e = 0.2056) visibly pull closer and farther from the Sun.',
      'Under Kepler’s Second Law (equal areas in equal times), a planet accelerates as it swings through perihelion (closest approach to the Sun) and decelerates as it climbs out to aphelion (farthest point), conserving angular momentum.',
    ],
    concepts: [
      {
        term: 'Eccentricity (e)',
        detail: 'Measures orbital elongation. At e = 0.2056, Mercury’s distance from the Sun swings from 46.0 million km at perihelion to 69.8 million km at aphelion—a 52% difference!',
      },
      {
        term: 'Perihelion & Aphelion',
        detail: 'Perihelion is the closest point to the Sun (maximum orbital speed); aphelion is the farthest point (minimum orbital speed).',
      },
      {
        term: 'Kepler’s Second Law',
        detail: 'An imaginary line connecting a planet to the Sun sweeps out equal areas during equal intervals of time.',
      },
    ],
    examples: [
      'Halley’s Comet follows an extreme ellipse (e = 0.967), diving inside Venus’s orbit before coasting beyond Neptune for 75 years.',
      'Select Mercury in Solaris 3D and watch its live Orbital Speed readout accelerate near perihelion (~59 km/s) and slow near aphelion (~39 km/s).',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Elliptical Orbit Focus Perihelion Aphelion">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <ellipse cx="210" cy="75" rx="145" ry="52" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <!-- Sun at left focus -->
        <circle cx="135" cy="75" r="14" fill="#fbbf24"/>
        <text x="135" y="104" fill="#fbbf24" font-size="8.5" text-anchor="middle">Sun (Focus 1)</text>
        <!-- Empty focus -->
        <circle cx="285" cy="75" r="2.5" fill="#64748b"/>
        <text x="285" y="92" fill="#64748b" font-size="8" text-anchor="middle">Empty Focus 2</text>
        <!-- Perihelion -->
        <circle cx="65" cy="75" r="5" fill="#34d399"/>
        <text x="65" y="57" fill="#34d399" font-size="8.5" text-anchor="middle">Perihelion</text>
        <text x="65" y="100" fill="#94a3b8" font-size="7.5" text-anchor="middle">(Fastest)</text>
        <!-- Aphelion -->
        <circle cx="355" cy="75" r="5" fill="#f97316"/>
        <text x="355" y="57" fill="#f97316" font-size="8.5" text-anchor="middle">Aphelion</text>
        <text x="355" y="100" fill="#94a3b8" font-size="7.5" text-anchor="middle">(Slowest)</text>
      </svg>
    `,
    demo: {
      label: 'Inspect Mercury’s Eccentric Ellipse from Above',
      bannerText: 'Demo: Elliptical Orbits — Look closely at Mercury’s orbit from directly overhead: notice the Sun sits noticeably off-center!',
      action: { type: 'view', position: [0, 58, 0.5], target: [0, 0, 0], speed: 15, showOrbits: true, showLabels: true, selectBodyId: 'mercury' },
    },
    check: {
      question: 'At which point in an elliptical orbit does a planet move the fastest?',
      options: [
        'At aphelion (farthest from the Sun)',
        'At perihelion (closest to the Sun)',
        'Halfway between perihelion and aphelion',
        'Planets always move at a constant speed',
      ],
      correctIndex: 1,
      feedback: 'By Kepler’s Second Law (conservation of angular momentum), a planet reaches maximum orbital velocity at perihelion.',
    },
  },
  {
    id: 'earth-seasons',
    number: 8,
    title: 'Why does Earth experience seasons?',
    category: 'Earth & Sky',
    readTime: '3 min',
    summary:
      'Seasons are caused by Earth’s 23.44° axial tilt maintaining a constant orientation in space as Earth revolves around the Sun—not by distance from the Sun.',
    explanation: [
      'One of astronomy’s most persistent myths is that summer happens because Earth moves closer to the Sun. In fact, Earth reaches perihelion (closest approach) in early January—during Northern Hemisphere winter! Earth’s orbital eccentricity (0.0167) is far too small to drive our seasons.',
      'Instead, Earth’s rotational axis is tilted 23.44° relative to its orbital plane, and it stays pointed toward the same spot in the sky (near Polaris, the North Star) throughout the entire year.',
      'Around June 21 (June Solstice), the Northern Hemisphere leans toward the Sun: sunlight strikes at a steeper, more concentrated angle and daylight lasts longer, creating northern summer (and southern winter). Six months later around December 21, the Southern Hemisphere tilts toward the Sun, flipping the seasons.',
    ],
    concepts: [
      {
        term: 'Angle of Insolation',
        detail: 'Direct overhead sunlight concentrates solar energy onto a small surface area; angled winter sunlight spreads the same energy over a much wider area, delivering less heat per square meter.',
      },
      {
        term: 'Solstices & Equinoxes',
        detail: 'Solstices mark maximum hemisphere tilt toward/away from the Sun; equinoxes (March & September) occur when neither pole tilts toward the Sun, giving ~12 hours of daylight worldwide.',
      },
      {
        term: 'Comparative Planetary Seasons',
        detail: 'Uranus (97.8° tilt) endures extreme 42-year polar summers and winters, while Mercury (0.03° tilt) experiences virtually no seasons at all.',
      },
    ],
    examples: [
      'When it is midsummer in New York or Tokyo (July), it is midwinter in Sydney and Buenos Aires.',
      'Above the Arctic Circle (66.6° N), Earth’s tilt produces 24-hour "Midnight Sun" around the June solstice and polar night in December.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Earth Axial Tilt and Seasons">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="210" cy="75" r="18" fill="#fbbf24"/>
        <ellipse cx="210" cy="75" rx="138" ry="36" fill="none" stroke="#38bdf8" stroke-opacity="0.35"/>
        <!-- Left Earth (June: North tilted right toward Sun) -->
        <circle cx="72" cy="75" r="14" fill="#38bdf8" opacity="0.8"/>
        <line x1="81" y1="52" x2="63" y2="98" stroke="#f8fafc" stroke-width="1.8"/>
        <text x="72" y="114" fill="#e2e8f0" font-size="8.5" text-anchor="middle">June Solstice</text>
        <text x="72" y="126" fill="#38bdf8" font-size="7.5" text-anchor="middle">N. Hemisphere Summer</text>
        <!-- Right Earth (Dec: North tilted right away from Sun) -->
        <circle cx="348" cy="75" r="14" fill="#38bdf8" opacity="0.8"/>
        <line x1="357" y1="52" x2="339" y2="98" stroke="#f8fafc" stroke-width="1.8"/>
        <text x="348" y="114" fill="#e2e8f0" font-size="8.5" text-anchor="middle">Dec Solstice</text>
        <text x="348" y="126" fill="#fbbf24" font-size="7.5" text-anchor="middle">S. Hemisphere Summer</text>
        <text x="210" y="25" fill="#94a3b8" font-size="8.5" text-anchor="middle">Axis stays parallel at 23.44° year-round</text>
      </svg>
    `,
    demo: {
      label: 'Inspect Earth’s 23.44° Axial Tilt in 3D',
      bannerText: 'Demo: Earth’s Axial Tilt — The cyan pole axis stays fixed at 23.44° in space as Earth orbits, shifting sunlight between hemispheres.',
      action: { type: 'focus', bodyId: 'earth', speed: 8, showOrbits: true, showLabels: false, showAxialTilt: true, showMoon: false },
    },
    check: {
      question: 'What is the primary cause of Earth’s four seasons?',
      options: [
        'Earth moving significantly closer to the Sun in July',
        'Earth’s 23.44° axial tilt relative to its orbital plane',
        'Variations in the Sun’s nuclear fusion output each quarter',
        'The gravitational pull of the Moon blocking sunlight',
      ],
      correctIndex: 1,
      feedback: 'Earth’s 23.44° axial tilt changes both the angle of incoming sunlight and day length across the year, driving the seasons.',
    },
  },
  {
    id: 'solar-lunar-eclipses',
    number: 9,
    title: 'What causes solar and lunar eclipses?',
    category: 'Earth & Sky',
    readTime: '4 min',
    summary:
      'Celestial alignments (syzygy) where either the Moon casts its shadow onto Earth (solar eclipse) or Earth’s shadow falls across the Moon (lunar eclipse).',
    explanation: [
      'Eclipses happen when the Sun, Earth, and Moon line up along the same straight line. During a Solar Eclipse (occurring only at New Moon), the Moon passes directly between the Sun and Earth, casting a narrow dark umbra shadow onto Earth’s surface. By a stunning cosmic coincidence, the Sun is ~400 times wider than the Moon and also ~400 times farther away, making them appear almost identical in angular size in our sky!',
      'During a Lunar Eclipse (occurring only at Full Moon), Earth moves directly between the Sun and the Moon, casting Earth’s much wider shadow across the lunar surface. Even during totality, Earth’s atmosphere bends long red wavelengths of sunset light onto the Moon, giving it a coppery "Blood Moon" glow.',
      'Why don’t eclipses happen every single month? Because the Moon’s orbit is tilted about 5.14° relative to Earth’s ecliptic plane! Most months, the Moon passes slightly above or below the Sun-Earth line. Eclipses occur only during "eclipse seasons" roughly twice a year when New or Full Moon coincides with the orbital crossing points (lunar nodes).',
    ],
    concepts: [
      {
        term: 'Umbra & Penumbra',
        detail: 'The umbra is the dark central shadow cone producing total eclipses; the wider penumbra produces partial eclipses.',
      },
      {
        term: '5.14° Lunar Orbital Tilt',
        detail: 'Explains why eclipses happen 2 to 5 times per year rather than at every New Moon and Full Moon.',
      },
      {
        term: 'Annular vs. Total Solar Eclipse',
        detail: 'Because the Moon’s orbit is slightly elliptical, when a solar eclipse happens near lunar apogee the Moon looks slightly smaller than the Sun, leaving a bright "ring of fire."',
      },
    ],
    examples: [
      'A total solar eclipse path of totality is typically only 100–200 km wide and lasts a few minutes at any given location, whereas a total lunar eclipse is visible from the entire night side of Earth for over an hour.',
      'Because the Moon is slowly receding from Earth by ~3.8 cm per year due to tidal friction, total solar eclipses will eventually disappear ~600 million years in the future.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Solar and Lunar Eclipse Geometry">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Top row: Solar Eclipse -->
        <text x="14" y="24" fill="#38bdf8" font-size="9" font-weight="600">Solar Eclipse (New Moon)</text>
        <circle cx="52" cy="48" r="14" fill="#fbbf24"/>
        <polygon points="186,43 266,46 266,50 186,53" fill="#0f172a" stroke="#64748b" stroke-width="0.6"/>
        <circle cx="186" cy="48" r="5" fill="#cbd5e1"/>
        <circle cx="276" cy="48" r="11" fill="#38bdf8"/>
        <text x="342" y="51" fill="#94a3b8" font-size="8.5">Moon shadows Earth</text>
        <!-- Bottom row: Lunar Eclipse -->
        <text x="14" y="92" fill="#f97316" font-size="9" font-weight="600">Lunar Eclipse (Full Moon)</text>
        <circle cx="52" cy="118" r="14" fill="#fbbf24"/>
        <polygon points="186,107 290,113 290,123 186,129" fill="#450a0a" opacity="0.7" stroke="#f97316" stroke-width="0.6"/>
        <circle cx="186" cy="118" r="11" fill="#38bdf8"/>
        <circle cx="272" cy="118" r="5" fill="#ea580c"/>
        <text x="342" y="121" fill="#94a3b8" font-size="8.5">Earth shadows Moon</text>
      </svg>
    `,
    demo: {
      label: 'Observe Earth–Moon Tilted Orbit in 3D',
      bannerText: 'Demo: Earth & Moon System — Notice the Moon’s 5.14° inclined orbit as it revolves around Earth every 27.3 days.',
      action: { type: 'focus', bodyId: 'earth', speed: 4, showOrbits: true, showLabels: false, showAxialTilt: false, showMoon: true },
    },
    check: {
      question: 'Why do solar and lunar eclipses not occur every single month?',
      options: [
        'The Moon orbits Earth only twice a year',
        'The Moon’s orbit is tilted about 5.14° relative to Earth’s orbital plane',
        'Earth’s shadow is too small to reach the Moon',
        'The Sun turns off its outer corona periodically',
      ],
      correctIndex: 1,
      feedback: 'Because of its 5.14° orbital tilt, the Moon usually passes slightly north or south of the Earth–Sun plane except near orbital nodes.',
    },
  },
  {
    id: 'terrestrial-vs-giants',
    number: 10,
    title: 'What is the difference between terrestrial planets and gas/ice giants?',
    category: 'Comparative Planetology',
    readTime: '4 min',
    summary:
      'Inner terrestrial worlds are small, dense, rocky planets with solid surfaces; outer gas and ice giants are colossal, low-density worlds dominated by deep fluid envelopes, rings, and rich moon systems.',
    explanation: [
      'The eight planets divide sharply across the Asteroid Belt into two major architectural families shaped by where they formed relative to the protoplanetary frost line.',
      'Terrestrial Planets (Mercury, Venus, Earth, Mars) formed in the warm inner Solar System from high-melting-point silicates and iron-nickel metals. They are relatively small, dense (3.9–5.5 g/cm³), possess solid rocky crusts, rotate slowly, have thin or secondary atmospheres, zero rings, and very few moons (3 combined across all four worlds).',
      'Giant Planets formed beyond the frost line where abundant ices enabled massive cores. Gas Giants (Jupiter, Saturn) are dominated by immense envelopes of hydrogen and helium compressed into metallic liquid deep inside. Ice Giants (Uranus, Neptune) contain smaller hydrogen-helium shells over thick, high-pressure mantles of hot water, ammonia, and methane "ices." All four giants lack solid surfaces, spin rapidly, host ring systems, and command dozens of moons.',
    ],
    concepts: [
      {
        term: 'Density Contrast',
        detail: 'Earth’s bulk density is 5.51 g/cm³ (iron core + silicate mantle), whereas Saturn’s is just 0.69 g/cm³—less dense than liquid water.',
      },
      {
        term: 'Gas Giants vs. Ice Giants',
        detail: 'Jupiter and Saturn are >85% hydrogen/helium by mass; Uranus and Neptune are ~65–80% heavier "icy" volatiles (H₂O, NH₃, CH₄) under extreme pressure.',
      },
      {
        term: 'Moons & Rings',
        detail: 'The 4 inner planets have 3 moons total and 0 rings; the 4 outer giants host over 280 confirmed moons and all four possess planetary ring systems.',
      },
    ],
    examples: [
      'You could line up roughly 11 Earths side-by-side across the diameter of Jupiter.',
      'Methane in the atmospheres of ice giants Uranus and Neptune absorbs red sunlight, producing their signature cyan and deep azure colors.',
    ],
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Terrestrial vs Gas Giant vs Ice Giant">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Terrestrial -->
        <rect x="14" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="75" cy="54" r="14" fill="#38bdf8"/>
        <text x="75" y="88" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Terrestrial</text>
        <text x="75" y="103" fill="#94a3b8" font-size="8" text-anchor="middle">Rock &amp; Metal Core</text>
        <text x="75" y="116" fill="#94a3b8" font-size="8" text-anchor="middle">High Density · 0–2 Moons</text>
        <!-- Gas Giant -->
        <rect x="149" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="210" cy="54" r="24" fill="#d9a472"/>
        <text x="210" y="92" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Gas Giants</text>
        <text x="210" y="106" fill="#94a3b8" font-size="8" text-anchor="middle">Hydrogen &amp; Helium</text>
        <text x="210" y="119" fill="#94a3b8" font-size="8" text-anchor="middle">Fast Spin · Rings · 95–146 Moons</text>
        <!-- Ice Giant -->
        <rect x="284" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="345" cy="54" r="19" fill="#3b82f6"/>
        <text x="345" y="92" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Ice Giants</text>
        <text x="345" y="106" fill="#94a3b8" font-size="8" text-anchor="middle">Water, Ammonia, Methane</text>
        <text x="345" y="119" fill="#94a3b8" font-size="8" text-anchor="middle">Coldest · Faint Rings</text>
      </svg>
    `,
    demo: {
      label: 'Compare Saturn’s Ring System Close-Up',
      bannerText: 'Demo: Outer Gas Giant — Inspect Saturn’s massive banded atmosphere and intricate water-ice ring system.',
      action: { type: 'focus', bodyId: 'saturn', speed: 12, showOrbits: true, showLabels: false, showAxialTilt: false },
    },
    check: {
      question: 'What distinguishes ice giants (Uranus and Neptune) from gas giants (Jupiter and Saturn)?',
      options: [
        'Ice giants have solid frozen water oceans you can walk on',
        'Most of an ice giant’s mass consists of dense water, ammonia, and methane fluids rather than primarily hydrogen and helium',
        'Ice giants orbit closer to the Sun than Mars',
        'Gas giants have no moons while ice giants have rings',
      ],
      correctIndex: 1,
      feedback: 'While Jupiter and Saturn are overwhelmingly hydrogen and helium, Uranus and Neptune are dominated by heavier volatile "ices" (water, ammonia, methane) beneath thin H/He atmospheres.',
    },
  },
];
