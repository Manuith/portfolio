// Source: the original portfolio content snapshot.
export interface ProjectImage {
  src: string;
  kind: 'photo' | 'screenshot' | 'schematic';
  alt: string;
  label: string;
  note: string;
}

export interface Project {
  slug: string;
  name: string;
  role: string;
  status: string;
  stack: readonly string[];
  summary: string;
  highlights: readonly string[];
  images: readonly ProjectImage[];
}

export const projects: readonly Project[] = [
  {
    slug: 'mini-wind-energy-harvester',
    name: 'Mini Wind Energy Harvester',
    role: 'Prototype V1',
    status: 'In progress',
    stack: ['Arduino', 'Python', 'Excel', 'Energy Systems'],
    summary:
      'Built a small-scale wind energy prototype with a brushed DC generator and Arduino monitoring to study how electrical load affects generator output.',
    highlights: [
      'Used a brushed DC motor as a small generator to study output behavior under changing resistive loads.',
      'Implemented a voltage divider and Arduino ADC monitoring to safely capture voltage, current, and power-related data.',
      'Used LEDs as quick visual indicators during testing to observe load-driven changes in generator behavior.',
      'Built this version as a hands-on learning step before progressing toward larger brushless generator systems.',
    ],
    images: [
      {
        label: 'Arduino Prototype Build',
        note: 'Physical Arduino and breadboard test setup used during early load-testing experiments.',
        src: 'assets/images/projects/arduino-v1.jpg',
        kind: 'photo',
        alt: 'Arduino and breadboard connected by jumper wires in the wind generator test setup',
      },
      {
        label: 'Tinkercad Prototype Layout',
        note: 'Prototype wiring layout for the brushed DC generator monitoring system.',
        src: 'assets/images/projects/tinkercad-v1.png',
        kind: 'schematic',
        alt: 'Wiring layout connecting the Arduino, generator, and breadboard',
      },
    ],
  },
  {
    slug: 'dream-game-rpg',
    name: 'Dream Game RPG',
    role: 'Team Project',
    status: 'Completed',
    stack: ['Unity', 'C#', 'Animation', 'Gameplay'],
    summary:
      'Collaborated on a Unity game prototype, contributing gameplay systems, procedural movement logic, and real-time combat behavior.',
    highlights: [
      'Vector-based inverse kinematics arm simulation.',
      'Animation systems for procedural limb control.',
      'Collision-based combat mechanics and hit detection.',
    ],
    images: [
      {
        label: 'Gameplay Scene',
        note: 'Main Unity gameplay and character playground view.',
        src: 'assets/images/projects/character_playground.png',
        kind: 'screenshot',
        alt: 'Unity game scene showing the character playground',
      },
      {
        label: 'Procedural Motion',
        note: 'Inverse kinematics arm simulation and procedural animation logic.',
        src: 'assets/images/projects/FABRIK.png',
        kind: 'schematic',
        alt: 'Diagram of the inverse kinematics used for procedural limb control',
      },
      {
        label: 'Combat System',
        note: 'State machine and gameplay interaction logic.',
        src: 'assets/images/projects/state_machine.png',
        kind: 'schematic',
        alt: 'State machine diagram for the game’s combat behavior',
      },
    ],
  },
  {
    slug: 'ee-lab-simulation',
    name: 'EE Lab & Simulation',
    role: 'Lab work',
    status: 'Completed',
    stack: ['LTspice', 'Circuit Analysis', 'AC Circuits', 'Op-Amps'],
    summary:
      'Compared circuit theory, LTspice simulation, and oscilloscope measurements while studying AC circuits, op-amps, and transient response.',
    highlights: [
      'KCL, KVL, Thevenin/Norton equivalents, impedance analysis, and phasors.',
      'Interpretation of voltage, current, gain, and frequency response.',
      'Comparison of theory, simulation, and measurement behavior.',
    ],
    images: [
      {
        label: 'LTspice Circuit',
        note: 'Circuit simulation schematic used for EE lab analysis.',
        src: 'assets/images/projects/LTSpice_circuit.png',
        kind: 'schematic',
        alt: 'Circuit schematic captured in LTspice',
      },
      {
        label: 'Oscilloscope Result',
        note: 'Measured waveform captured during circuit validation.',
        src: 'assets/images/projects/oscilloscope.jpeg',
        kind: 'photo',
        alt: 'Oscilloscope screen displaying the measured circuit waveform',
      },
    ],
  },
];
