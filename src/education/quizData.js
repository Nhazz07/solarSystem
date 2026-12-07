/**
 * Structured Astronomy Quiz question bank for Solaris 3D.
 * Verified against NASA Planetary Fact Sheet and Keplerian orbital mechanics.
 */

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    topic: 'Planets',
    question: 'Which planet has the hottest average surface temperature in the Solar System?',
    options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
    correctIndex: 1,
    explanation:
      'Although Mercury is closer to the Sun, Venus’s dense 96.5% carbon dioxide atmosphere traps heat via a runaway greenhouse effect, maintaining an average surface temperature of 464 °C.',
  },
  {
    id: 'q2',
    topic: 'Orbital Mechanics',
    question: 'Which of the eight major planets has the most eccentric (elongated) orbit around the Sun?',
    options: ['Neptune', 'Venus', 'Mars', 'Mercury'],
    correctIndex: 3,
    explanation:
      'Mercury has an orbital eccentricity of e = 0.2056 (followed by Mars at e = 0.0934), causing its distance from the Sun to swing from 46.0 million km to 69.8 million km.',
  },
  {
    id: 'q3',
    topic: 'Gravity',
    question: 'According to Newton’s Law of Universal Gravitation, what happens to the gravitational force between two bodies if the distance between them triples?',
    options: [
      'It becomes one-third as strong',
      'It becomes one-sixth as strong',
      'It becomes one-ninth as strong',
      'It becomes three times stronger',
    ],
    correctIndex: 2,
    explanation:
      'Gravity obeys an inverse-square law (F ∝ 1/r²). Tripling the separation reduces the gravitational attraction to 1 / 3² = 1/9 of its original value.',
  },
  {
    id: 'q4',
    topic: 'Planetary Motion',
    question: 'Why does a sidereal day on Venus last longer than its orbital year?',
    options: [
      'Venus orbits the Sun in just 10 hours',
      'Venus rotates very slowly (243 Earth days) while completing an orbit in 224.7 Earth days',
      'Venus is tidally locked so it never rotates at all',
      'Venus has two moons slowing down its revolution',
    ],
    correctIndex: 1,
    explanation:
      'Venus spins backwards (retrograde) at a remarkably slow pace of 243.02 Earth days per rotation, while orbiting the Sun in 224.70 Earth days.',
  },
  {
    id: 'q5',
    topic: 'Orbital Mechanics',
    question: 'What does Kepler’s Second Law tell us about a planet’s speed along an elliptical orbit?',
    options: [
      'A planet moves at a constant speed at every point on its orbit',
      'A planet moves fastest near aphelion and slowest near perihelion',
      'A planet moves fastest near perihelion and slowest near aphelion',
      'Orbital speed depends only on the planet’s mass, not its distance from the Sun',
    ],
    correctIndex: 2,
    explanation:
      'Kepler’s Second Law (equal areas in equal times) means a planet accelerates as it falls closer to the Sun (perihelion) and slows down as it moves farther away (aphelion).',
  },
  {
    id: 'q6',
    topic: 'Earth & Sky',
    question: 'When does Earth reach perihelion—its closest point to the Sun each year?',
    options: ['Early January', 'Late March', 'Early July', 'Late September'],
    correctIndex: 0,
    explanation:
      'Earth reaches perihelion (~147.1 million km) in early January during Northern Hemisphere winter, proving that axial tilt—not orbital distance—drives Earth’s seasons.',
  },
  {
    id: 'q7',
    topic: 'Planets',
    question: 'Which planet rotates on its side with an extreme axial tilt of 97.77°?',
    options: ['Saturn', 'Neptune', 'Uranus', 'Venus'],
    correctIndex: 2,
    explanation:
      'Uranus’s rotational axis is tilted 97.77° relative to its orbital plane, giving each pole roughly 42 continuous Earth years of sunlight followed by 42 years of darkness.',
  },
  {
    id: 'q8',
    topic: 'Earth & Sky',
    question: 'During which lunar phase can a Total Solar Eclipse occur?',
    options: ['Full Moon', 'First Quarter', 'New Moon', 'Third Quarter'],
    correctIndex: 2,
    explanation:
      'A solar eclipse requires the Moon to pass directly between the Sun and Earth, which can only happen during the New Moon phase near a lunar orbital node.',
  },
  {
    id: 'q9',
    topic: 'Planets',
    question: 'Which planet has the lowest average bulk density—less than that of liquid water (1.0 g/cm³)?',
    options: ['Jupiter', 'Saturn', 'Uranus', 'Mars'],
    correctIndex: 1,
    explanation:
      'Saturn’s mean density is just 0.687 g/cm³ due to its vast envelope of light hydrogen and helium gas.',
  },
  {
    id: 'q10',
    topic: 'Orbital Mechanics',
    question: 'If an asteroid orbits the Sun with a semi-major axis of 4 AU, what is its orbital period according to Kepler’s Third Law (P² = a³)?',
    options: ['2 Earth years', '4 Earth years', '8 Earth years', '16 Earth years'],
    correctIndex: 2,
    explanation:
      'By Kepler’s Third Law, P² = a³ = 4³ = 64, so P = √64 = 8 Earth years.',
  },
  {
    id: 'q11',
    topic: 'Planets',
    question: 'Which planet was the first to be discovered through mathematical prediction rather than direct sky scanning?',
    options: ['Uranus', 'Neptune', 'Saturn', 'Mercury'],
    correctIndex: 1,
    explanation:
      'Urbain Le Verrier and John Couch Adams independently calculated Neptune’s location from gravitational anomalies in Uranus’s orbit, leading directly to its telescopic discovery in 1846.',
  },
  {
    id: 'q12',
    topic: 'Planetary Motion',
    question: 'Which planet spins the fastest on its axis, completing one rotation in less than 10 hours?',
    options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
    correctIndex: 2,
    explanation:
      'Jupiter completes one rotation in just 9.93 hours—faster than any other planet—giving it a noticeably oblate (equatorially bulged) shape.',
  },
  {
    id: 'q13',
    topic: 'Planets',
    question: 'What gas in the upper atmospheres of Uranus and Neptune gives them their blue-cyan hues?',
    options: ['Liquid nitrogen', 'Methane (CH₄)', 'Sulfuric acid vapor', 'Iron oxide dust'],
    correctIndex: 1,
    explanation:
      'Atmospheric methane strongly absorbs longer red wavelengths of sunlight while scattering shorter blue and cyan wavelengths back into space.',
  },
  {
    id: 'q14',
    topic: 'Gravity',
    question: 'Why does the Moon remain in orbit around Earth instead of falling straight into Earth’s surface?',
    options: [
      'Earth’s gravity does not reach as far as the Moon',
      'Solar wind pushes the Moon outward to cancel Earth’s gravity',
      'The Moon has forward tangential velocity so it continuously falls around Earth',
      'Magnetic repulsion keeps the Moon suspended',
    ],
    correctIndex: 2,
    explanation:
      'The Moon moves sideways at ~1.02 km/s while constantly falling under Earth’s gravity; the resulting curved free-fall path forms a closed orbit around Earth.',
  },
  {
    id: 'q15',
    topic: 'Structure',
    question: 'What is the approximate distance of 1 Astronomical Unit (AU)?',
    options: [
      '384,400 km (Earth to Moon)',
      '149.6 million km (Earth to Sun)',
      '1 light-year (9.46 trillion km)',
      '4.5 billion km (Sun to Neptune)',
    ],
    correctIndex: 1,
    explanation:
      '1 Astronomical Unit (AU) is defined as the mean Earth–Sun distance: 149,597,870.7 km (~149.6 million km).',
  },
];
