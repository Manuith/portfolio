// Sources: the original portfolio content snapshot and the electronics design images.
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
  status: string;
  timeline: string;
  stack: readonly string[];
  summary: string;
  highlights: readonly string[];
  images: readonly ProjectImage[];
}

export const projects: readonly Project[] = [
  {
    slug: 'space-rover-subsystem',
    name: 'Space Concordia Mars Rover Subsystem',
    status: 'In Progress',
    timeline: 'September 2026 – Present',
    stack: ['KiCad', 'STM32', 'CAN Bus'],
    summary:
      'Status indicator board for the Space Concordia Mars Rover Subsystem with STM32 control, CAN communication, and onboard power regulation.',
    highlights: [
      'The power circuit includes an input eFuse, a buck converter, and a 3.3 V regulator.',
      'An ST-LINK connector provides access to the STM32 programming and debug interface.',
    ],
    images: [
      {
        label: '3D PCB View',
        note: 'Top-down render of the status indicator board in KiCad.',
        src: 'assets/images/projects/scrb_rover_pcb_3d_view.png',
        kind: 'screenshot',
        alt: 'Circular PCB render with a center cutout, four mounting holes, and populated components',
      },
      {
        label: 'Circuit Schematic',
        note: 'Status indicator circuit with power, communication, and programming blocks.',
        src: 'assets/images/projects/scrb_rover_schematic.png',
        kind: 'schematic',
        alt: 'KiCad schematic showing the STM32, CAN transceiver, status LEDs, and power regulation circuits',
      },
      {
        label: 'PCB Editor View',
        note: 'Component placement and net connections in the KiCad PCB editor.',
        src: 'assets/images/projects/scrb_rover_pcb_edit_view.png',
        kind: 'screenshot',
        alt: 'PCB editor view showing component footprints and their connections around the circular board',
      },
    ],
  },
  {
    slug: 'can-bus-node',
    name: 'CAN Bus Node',
    status: 'Completed',
    timeline: 'May 2026 – June 2026',
    stack: ['KiCad', 'STM32', 'CAN Bus'],
    summary:
      'Designed a CAN bus node schematic with an STM32 microcontroller, an MCP25625 CAN controller and transceiver, and a status LED.',
    highlights: [
      'Connected the STM32 to the MCP25625 over SPI.',
      'Included 120 Ω CAN bus termination, protection on the CAN lines, and onboard 3.3 V regulation.',
    ],
    images: [
      {
        label: 'CAN Bus Node Schematic',
        note: 'Circuit schematic showing the CAN interface, STM32, status LED, and power regulation.',
        src: 'assets/images/projects/scrb_intro_task.png',
        kind: 'schematic',
        alt: 'CAN bus node schematic with an MCP25625, an STM32, and a 3.3 V regulator',
      },
    ],
  },
  {
    slug: 'mini-wind-energy-harvester',
    name: 'Mini Wind Energy Harvester',
    status: 'Completed',
    timeline: 'April 2026 – May 2026',
    stack: ['Arduino', 'Python', 'Excel', 'Embedded Systems'],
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
    status: 'Completed',
    timeline: 'January 2025 – May 2025',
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
];
