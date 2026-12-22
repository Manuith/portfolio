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
  status?: 'In Progress' | 'Completed';
  timeline?: string;
  stack: readonly string[];
  summary: string;
  highlights: readonly string[];
  images: readonly ProjectImage[];
}

function createProjects(fr: boolean): readonly Project[] {
  return [
    {
      slug: 'space-rover-subsystem',
      name: fr
        ? 'Sous-système du rover martien de Space Concordia'
        : 'Space Concordia Mars Rover Subsystem',
      status: 'In Progress',
      timeline: fr
        ? 'Septembre 2026 – aujourd’hui'
        : 'September 2026 – Present',
      stack: ['KiCad', 'STM32', fr ? 'Bus CAN' : 'CAN Bus'],
      summary: fr
        ? 'Carte d’indication d’état pour un sous-système du rover martien de Space Concordia, avec commande par STM32, communication sur bus CAN et régulation intégrée de l’alimentation.'
        : 'Status indicator board for the Space Concordia Mars Rover Subsystem with STM32 control, CAN communication, and onboard power regulation.',
      highlights: [
        fr
          ? 'Le circuit d’alimentation comprend un fusible électronique en entrée, un convertisseur abaisseur et un régulateur de 3,3 V.'
          : 'The power circuit includes an input eFuse, a buck converter, and a 3.3 V regulator.',
        fr
          ? 'Un connecteur ST-LINK donne accès à l’interface de programmation et de débogage du STM32.'
          : 'An ST-LINK connector provides access to the STM32 programming and debug interface.',
      ],
      images: [
        {
          label: fr ? 'Vue 3D du circuit imprimé' : '3D PCB View',
          note: fr
            ? 'Vue de dessus de la carte d’indication d’état dans KiCad.'
            : 'Top-down render of the status indicator board in KiCad.',
          src: 'assets/images/projects/scrb_rover_pcb_3d_view.png',
          kind: 'screenshot',
          alt: fr
            ? 'Circuit imprimé circulaire avec une ouverture centrale, quatre trous de fixation et des composants montés'
            : 'Circular PCB render with a center cutout, four mounting holes, and populated components',
        },
        {
          label: fr ? 'Schéma du circuit' : 'Circuit Schematic',
          note: fr
            ? 'Circuit d’indication d’état avec blocs d’alimentation, de communication et de programmation.'
            : 'Status indicator circuit with power, communication, and programming blocks.',
          src: 'assets/images/projects/scrb_rover_schematic.png',
          kind: 'schematic',
          alt: fr
            ? 'Schéma KiCad du STM32, de l’émetteur-récepteur CAN, des DEL d’état et des circuits de régulation de l’alimentation'
            : 'KiCad schematic showing the STM32, CAN transceiver, status LEDs, and power regulation circuits',
        },
        {
          label: fr
            ? 'Vue dans l’éditeur de circuits imprimés'
            : 'PCB Editor View',
          note: fr
            ? 'Placement des composants et connexions dans l’éditeur de circuits imprimés de KiCad.'
            : 'Component placement and net connections in the KiCad PCB editor.',
          src: 'assets/images/projects/scrb_rover_pcb_edit_view.png',
          kind: 'screenshot',
          alt: fr
            ? 'Vue de l’éditeur montrant les empreintes des composants et leurs connexions sur la carte circulaire'
            : 'PCB editor view showing component footprints and their connections around the circular board',
        },
      ],
    },
    {
      slug: 'can-bus-node',
      name: fr ? 'Nœud de bus CAN' : 'CAN Bus Node',
      status: 'Completed',
      timeline: fr ? 'Mai 2026 – juin 2026' : 'May 2026 – June 2026',
      stack: ['KiCad', 'STM32', fr ? 'Bus CAN' : 'CAN Bus'],
      summary: fr
        ? 'J’ai conçu le schéma d’un nœud de bus CAN avec un microcontrôleur STM32, un contrôleur et émetteur-récepteur CAN MCP25625 et une DEL d’état.'
        : 'Designed a CAN bus node schematic with an STM32 microcontroller, an MCP25625 CAN controller and transceiver, and a status LED.',
      highlights: [
        fr
          ? 'J’ai relié le STM32 au MCP25625 par une liaison SPI.'
          : 'Connected the STM32 to the MCP25625 over SPI.',
        fr
          ? 'J’ai intégré une terminaison de 120 Ω pour le bus CAN, une protection sur les lignes CAN et une régulation à 3,3 V sur la carte.'
          : 'Included 120 Ω CAN bus termination, protection on the CAN lines, and onboard 3.3 V regulation.',
      ],
      images: [
        {
          label: fr ? 'Schéma du nœud de bus CAN' : 'CAN Bus Node Schematic',
          note: fr
            ? 'Schéma du circuit montrant l’interface CAN, le STM32, la DEL d’état et la régulation de l’alimentation.'
            : 'Circuit schematic showing the CAN interface, STM32, status LED, and power regulation.',
          src: 'assets/images/projects/scrb_intro_task.png',
          kind: 'schematic',
          alt: fr
            ? 'Schéma d’un nœud de bus CAN avec un MCP25625, un STM32 et un régulateur de 3,3 V'
            : 'CAN bus node schematic with an MCP25625, an STM32, and a 3.3 V regulator',
        },
      ],
    },
    {
      slug: 'mini-wind-energy-harvester',
      name: fr ? 'Mini-éolienne expérimentale' : 'Mini Wind Energy Harvester',
      status: 'Completed',
      timeline: fr ? 'Avril 2026 – mai 2026' : 'April 2026 – May 2026',
      stack: [
        'Arduino',
        'Python',
        'Excel',
        fr ? 'Systèmes embarqués' : 'Embedded Systems',
      ],
      summary: fr
        ? 'J’ai construit une mini-éolienne avec une génératrice à courant continu à balais et un système de suivi Arduino pour étudier l’effet de la charge électrique sur la production.'
        : 'Built a small-scale wind energy prototype with a brushed DC generator and Arduino monitoring to study how electrical load affects generator output.',
      highlights: [
        fr
          ? 'J’ai utilisé un moteur à courant continu à balais comme petite génératrice pour étudier sa réponse à différentes charges résistives.'
          : 'Used a brushed DC motor as a small generator to study output behavior under changing resistive loads.',
        fr
          ? 'J’ai utilisé un diviseur de tension et le convertisseur analogique-numérique de l’Arduino pour relever en toute sécurité des données sur la tension, le courant et la puissance.'
          : 'Implemented a voltage divider and Arduino ADC monitoring to safely capture voltage, current, and power-related data.',
        fr
          ? 'Pendant les essais, des DEL permettaient d’observer rapidement les effets de la charge sur la génératrice.'
          : 'Used LEDs as quick visual indicators during testing to observe load-driven changes in generator behavior.',
        fr
          ? 'Ce prototype m’a permis d’acquérir de l’expérience pratique avant de passer à des systèmes plus grands à génératrice sans balais.'
          : 'Built this version as a hands-on learning step before progressing toward larger brushless generator systems.',
      ],
      images: [
        {
          label: fr ? 'Prototype Arduino' : 'Arduino Prototype Build',
          note: fr
            ? 'Montage avec Arduino et plaque d’essai utilisé lors des premiers essais en charge.'
            : 'Physical Arduino and breadboard test setup used during early load-testing experiments.',
          src: 'assets/images/projects/arduino-v1.jpg',
          kind: 'photo',
          alt: fr
            ? 'Arduino et plaque d’essai reliés par des fils de connexion dans le montage d’essai de la génératrice éolienne'
            : 'Arduino and breadboard connected by jumper wires in the wind generator test setup',
        },
        {
          label: fr
            ? 'Câblage du prototype dans Tinkercad'
            : 'Tinkercad Prototype Layout',
          note: fr
            ? 'Schéma de câblage du système de suivi de la génératrice à courant continu à balais.'
            : 'Prototype wiring layout for the brushed DC generator monitoring system.',
          src: 'assets/images/projects/tinkercad-v1.png',
          kind: 'schematic',
          alt: fr
            ? 'Schéma de câblage reliant l’Arduino, la génératrice et la plaque d’essai'
            : 'Wiring layout connecting the Arduino, generator, and breadboard',
        },
        {
          label: fr
            ? 'Mesure de tension avec Arduino'
            : 'Arduino Voltage Reader',
          note: fr
            ? 'Le programme Arduino mesure la tension, calcule le courant et la puissance pour une charge de 100 Ω, puis transmet les valeurs au format CSV par liaison série.'
            : 'The Arduino sketch reads voltage, calculates current and power for a 100 Ω load, and sends the values as CSV over serial.',
          src: 'assets/images/projects/wind-harvester-arduino-voltage-reader.png',
          kind: 'screenshot',
          alt: fr
            ? 'Code Arduino lisant l’entrée analogique A0 et transmettant la tension, le courant et la puissance'
            : 'Arduino code reading analog input A0 and sending voltage, current, and power values',
        },
        {
          label: fr
            ? 'Enregistrement des données en Python'
            : 'Python Data Logger',
          note: fr
            ? 'Le script lit les données de la liaison série et les enregistre dans un fichier CSV horodaté.'
            : 'The script reads serial data and saves it to a timestamped CSV file.',
          src: 'assets/images/projects/wind-harvester-python-logger.png',
          kind: 'screenshot',
          alt: fr
            ? 'Code Python qui lit les données de la liaison série, traite les mesures et les écrit dans un fichier CSV'
            : 'Python code that reads serial data, parses measurements, and writes them to a CSV file',
        },
        {
          label: fr
            ? 'Puissance et tension au fil du temps'
            : 'Power and Voltage Over Time',
          note: fr
            ? 'Courbes de la puissance en milliwatts et de la tension en volts sur environ 3,4 secondes.'
            : 'Power in milliwatts and voltage in volts plotted over about 3.4 seconds.',
          src: 'assets/images/projects/wind-harvester-output.png',
          kind: 'screenshot',
          alt: fr
            ? 'Deux courbes montrant une puissance et une tension variables, avec des pics d’environ 37 mW et 1,92 V à 1,8 s'
            : 'Two line charts showing varying power and voltage, peaking at about 37 mW and 1.92 V at 1.8 seconds',
        },
      ],
    },
    {
      slug: 'dream-game-rpg',
      name: 'Dream Game RPG',
      status: 'Completed',
      timeline: fr ? 'Janvier 2025 – mai 2025' : 'January 2025 – May 2025',
      stack: [
        'Unity',
        'C#',
        'Animation',
        fr ? 'Mécaniques de jeu' : 'Gameplay',
      ],
      summary: fr
        ? 'J’ai collaboré à un prototype de jeu dans Unity en contribuant aux mécaniques de jeu, aux déplacements procéduraux et au système de combat en temps réel.'
        : 'Collaborated on a Unity game prototype, contributing gameplay systems, procedural movement logic, and real-time combat behavior.',
      highlights: [
        fr
          ? 'Simulation d’un bras par cinématique inverse à l’aide de vecteurs.'
          : 'Vector-based inverse kinematics arm simulation.',
        fr
          ? 'Systèmes d’animation pour le contrôle procédural des membres.'
          : 'Animation systems for procedural limb control.',
        fr
          ? 'Mécaniques de combat basées sur les collisions et la détection des coups.'
          : 'Collision-based combat mechanics and hit detection.',
      ],
      images: [
        {
          label: fr ? 'Scène de jeu' : 'Gameplay Scene',
          note: fr
            ? 'Vue de la scène principale et de l’aire d’essai du personnage dans Unity.'
            : 'Main Unity gameplay and character playground view.',
          src: 'assets/images/projects/character_playground.png',
          kind: 'screenshot',
          alt: fr
            ? 'Scène Unity montrant l’aire d’essai du personnage'
            : 'Unity game scene showing the character playground',
        },
        {
          label: fr ? 'Mouvement procédural' : 'Procedural Motion',
          note: fr
            ? 'Simulation du bras par cinématique inverse et logique d’animation procédurale.'
            : 'Inverse kinematics arm simulation and procedural animation logic.',
          src: 'assets/images/projects/FABRIK.png',
          kind: 'schematic',
          alt: fr
            ? 'Schéma de la cinématique inverse utilisée pour le contrôle procédural des membres'
            : 'Diagram of the inverse kinematics used for procedural limb control',
        },
        {
          label: fr ? 'Système de combat' : 'Combat System',
          note: fr
            ? 'Machine à états et logique des interactions de jeu.'
            : 'State machine and gameplay interaction logic.',
          src: 'assets/images/projects/state_machine.png',
          kind: 'schematic',
          alt: fr
            ? 'Diagramme de la machine à états du système de combat'
            : 'State machine diagram for the game’s combat behavior',
        },
      ],
    },
    {
      slug: 'robotic-arm',
      name: fr ? 'Commande de bras robotique' : 'Robotic Arm Control',
      status: 'In Progress',
      stack: ['STM32', 'ESP32', 'UART', 'PWM', 'USB-C PD', 'ST-LINK V2'],
      summary: fr
        ? 'Système de commande d’un bras robotique à l’aide d’une manette PS4. Un ESP32 transmet les positions des joysticks à un STM32, qui calcule les mouvements du bras et pilote les servomoteurs.'
        : 'Control system for a robotic arm operated with a PS4 controller. An ESP32 forwards joystick positions to an STM32, which calculates arm movements and drives the servos.',
      highlights: [
        fr
          ? 'L’ESP32 reçoit les commandes de la manette PS4 appairée et transmet les valeurs des joysticks au STM32 avec un traitement minimal. La liaison UART est unidirectionnelle et passe par le port d’extension SBUS, sans données de retour du STM32.'
          : 'The ESP32 receives commands from the paired PS4 controller and forwards joystick values with minimal processing. It sends them to the STM32 over a one-way UART link through the SBUS expansion port, with no return data from the STM32.',
        fr
          ? 'Le STM32 prend en charge la cinématique, les algorithmes de commande et le pilotage des servomoteurs. La carte prévoit huit voies PWM et une mesure de courant sur chaque voie.'
          : 'The STM32 handles kinematics, control algorithms, and servo actuation. The board provides eight PWM channels with current sensing on each channel.',
        fr
          ? 'Le schéma prévoit une entrée USB-C Power Delivery de 20 V et un convertisseur de 5,2 V / 8 A pour alimenter les servomoteurs.'
          : 'The block diagram specifies a 20 V USB-C Power Delivery input and a 5.2 V, 8 A converter for the servos.',
      ],
      images: [
        {
          src: 'assets/images/projects/robotic-arm-block-diagram.png',
          kind: 'schematic',
          label: fr
            ? 'Schéma fonctionnel de la commande'
            : 'Control Block Diagram',
          note: fr
            ? 'Le STM32 relie les interfaces de communication aux huit voies des servomoteurs. Un convertisseur dédié alimente les servomoteurs à partir de l’entrée USB-C.'
            : 'The STM32 connects the communication interfaces to the eight servo channels. A dedicated converter supplies servo power from the USB-C input.',
          alt: fr
            ? 'Schéma fonctionnel montrant le STM32, l’alimentation USB-C, les interfaces d’extension, les sorties PWM et la mesure de courant des servomoteurs'
            : 'Block diagram showing the STM32, USB-C power, expansion interfaces, servo PWM outputs, and current sensing',
        },
        {
          src: 'assets/images/projects/robotic-arm.png',
          kind: 'photo',
          label: fr ? 'Bras robotique' : 'Robotic Arm',
          note: fr
            ? 'Bras articulé à servomoteurs muni d’une pince.'
            : 'Articulated servo arm with a gripper.',
          alt: fr
            ? 'Bras robotique noir avec servomoteurs et pince, monté sur une base métallique'
            : 'Black robotic arm with servos and a gripper mounted on a metal base',
        },
        {
          src: 'assets/images/projects/robotic-arm-controller.png',
          kind: 'photo',
          label: fr
            ? 'Carte de commande des servomoteurs'
            : 'Servo Control Board',
          note: fr
            ? 'La carte de commande est reliée au programmateur ST-LINK V2 et alimentée par USB-C.'
            : 'The control board is connected to the ST-LINK V2 programmer and powered via USB-C.',
          alt: fr
            ? 'Carte verte avec des connecteurs pour servomoteurs, reliée à un programmateur ST-LINK V2 rouge et à un câble USB-C blanc'
            : 'Green board with servo headers connected to a red ST-LINK V2 programmer and a white USB-C cable',
        },
      ],
    },
  ];
}

export const projectsByLanguage = {
  en: createProjects(false),
  fr: createProjects(true),
};
export const projects = projectsByLanguage.en;
