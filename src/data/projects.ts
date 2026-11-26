// Migrated from the original portfolio. Prototype V2 authoring prompts are excluded.
export interface ProjectImage {
  label: string;
  note: string;
  src: string;
  fitClass: string;
}
export interface Project {
  slug: string;
  name: string;
  role: string;
  status: string;
  stack: readonly string[];
  version: string | null;
  summary: string;
  highlights: readonly string[];
  images: readonly ProjectImage[];
}
export const projects: readonly Project[] = [
  {
    slug: 'mini-wind-energy-harvester',
    name: 'Mini Wind Energy Harvester',
    role: 'Prototype V1',
    status: 'Progress',
    stack: ['Arduino', 'Python', 'Excel', 'Energy Systems'],
    version: 'Prototype V1',
    summary:
      'Built a small-scale wind energy harvesting prototype using a brushed DC motor as a generator and an Arduino-based monitoring system. This version focused on learning how small generator systems behave under different electrical loads through safe measurement, resistive testing, and hands-on iteration before moving toward larger brushless systems.',
    highlights: [
      'Used a brushed DC motor as a small generator to study output behavior under changing resistive loads.',
      'Implemented a voltage divider and Arduino ADC monitoring to safely capture voltage, current, and power-related data.',
      'Used LEDs as quick visual indicators during testing to observe load-driven changes in generator behavior.',
      'Built this version as a hands-on learning step before progressing toward larger brushless generator systems.',
    ],
    images: [
      {
        label: 'TinkerCAD Prototype Layout',
        note: 'Prototype wiring layout for the brushed DC generator monitoring system.',
        src: 'assets/images/projects/tinkercad-v1.png',
        fitClass: 'project-image-media--schematic',
      },
      {
        label: 'Arduino Prototype Build',
        note: 'Physical Arduino and breadboard test setup used during early load-testing experiments.',
        src: 'assets/images/projects/arduino-v1.jpg',
        fitClass: 'project-image-media--photo',
      },
    ],
  },
  {
    slug: 'dream-game-rpg',
    name: 'Dream Game RPG',
    role: 'Team Project',
    status: 'Completed',
    stack: ['Unity', 'C#', 'Animation', 'Gameplay'],
    version: null,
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
        fitClass: 'project-image-media--photo',
      },
      {
        label: 'Procedural Motion',
        note: 'Inverse kinematics arm simulation and procedural animation logic.',
        src: 'assets/images/projects/FABRIK.png',
        fitClass: 'project-image-media--schematic',
      },
      {
        label: 'Combat System',
        note: 'State machine and gameplay interaction logic.',
        src: 'assets/images/projects/state_machine.png',
        fitClass: 'project-image-media--schematic',
      },
    ],
  },
  {
    slug: 'ee-lab-simulation',
    name: 'EE Lab & Simulation',
    role: 'Simulation',
    status: 'Completed',
    stack: ['LTSpice', 'Circuit Analysis', 'Ac Circuits', 'Op-Amps'],
    version: null,
    summary:
      'Simulated and analyzed circuits involving resistors, capacitors, inductors, op-amps, AC sources, and transient behavior using LTspice and core circuit analysis methods.',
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
        fitClass: 'project-image-media--schematic',
      },
      {
        label: 'Oscilloscope Result',
        note: 'Measured waveform captured during circuit validation.',
        src: 'assets/images/projects/oscilloscope.jpeg',
        fitClass: 'project-image-media--photo',
      },
    ],
  },
];
