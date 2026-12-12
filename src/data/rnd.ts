export type RndFigure = {
  src: string;
  caption?: string;
};

export type RndVideo = {
  src: string;
  poster?: string;
  title: string;
  caption?: string;
};

export type RndProject = {
  slug: string;
  title: string;
  /** Short badge above the title, e.g. "CAM · BUE" */
  badge?: string;
  year?: string;
  /** Longer narrative body (Raja-style project write-up) */
  body: string;
  tools: string[];
  images: RndFigure[];
  videos?: RndVideo[];
  award?: string;
};

/** Applied / R&D projects (newest first). */
export const rndProjects: RndProject[] = [
  {
    slug: "aramco-seismic-capacitive-sensor",
    title: "Wireless Capacitive Seismic Sensor for Low-Frequency Vibrations",
    badge: "EXPEC ARC · Saudi Aramco",
    year: "2025",
    tools: [
      "Capacitive sensing",
      "Interdigitated electrodes",
      "LC readout",
      "Shaker testing",
      "Wireless readout",
    ],
    body: "Internship project with Saudi Aramco EXPEC ARC on a capacitive seismic sensor for low-frequency vibrations. Ground motion produces surface waves in a small fluid reservoir; an interdigitated electrode above the fluid measures the resulting change in fringing-field capacitance, with LC readout and optional wireless transmission. I developed and experimentally validated the sensing platform, including shaker tests from about 1 to 50 Hz. The work is covered by patent application SA 61314.",
    award: "Outstanding Performance Award, Aramco Research Center (2025)",
    images: [
      {
        src: "/images/rnd/seismic-sensor-schematic.jpg",
        caption:
          "Wireless capacitive sensor: electrodes above a fluid reservoir, with fringing-field readout",
      },
      {
        src: "/images/rnd/seismic-sensor-lab.jpg",
        caption:
          "Lab setup: impedance readout, fluid reservoir, fabricated sensor, and electrode printing",
      },
      {
        src: "/images/rnd/seismic-sensor-characterization.jpg",
        caption:
          "Shaker characterization: capacitance, displacement, and acceleration versus time and frequency",
      },
    ],
  },
  {
    slug: "flexible-dehydration-sensor",
    title: "Flexible Wearable Dehydration Sensor",
    badge: "Healthon · KAUST",
    year: "2025",
    tools: [
      "Dual-frequency capacitive sensing",
      "Printed interdigitated electrodes",
      "Flexible TPU substrate",
      "ESP32 wireless readout",
      "Dehydration classification",
    ],
    body: "Developed a flexible wearable dehydration sensor for the 2025 Healthon digital-health hackathon. A printed dual-frequency capacitive patch separates tissue dehydration from sweat and supports real-time readout to a phone and, for outdoor use, over LoRa. I designed and fabricated the sensor and the on-body prototype.",
    images: [
      {
        src: "/images/rnd/hydroflex-wearable.jpg",
        caption: "Flexible dehydration sensor worn on the upper arm",
      },
      {
        src: "/images/rnd/hydroflex-flex-patch.jpg",
        caption:
          "Printed flexible patch with capacitive sensor traces and wireless electronics",
      },
      {
        src: "/images/rnd/hydroflex-prototype.jpg",
        caption:
          "Prototype with dual interdigitated sensors, ESP32, and printed interconnects",
      },
    ],
    videos: [
      {
        src: "/videos/hydroflex-voltera.mp4",
        poster: "/images/rnd/hydroflex-voltera-poster.jpg",
        title: "Sensor printing and assembly",
        caption:
          "Direct-ink printing of the flexible sensor circuit, then component placement on the patch.",
      },
    ],
  },
  {
    slug: "10kw-hawt-design",
    title: "10 kW Horizontal Axis Wind Turbine (HAWT)",
    badge: "CAM · BUE",
    year: "2020–2021",
    tools: [
      "ABAQUS FEA",
      "Nacelle design",
      "Blade layup design",
      "Vacuum infusion",
      "Field testing",
    ],
    body: "Designed a 10 kW horizontal-axis wind turbine for low-wind-speed, off-grid use, also at CAM / BUE. Responsibilities included nacelle mechanical design and component selection, FEA of nacelle and rotor components in ABAQUS, and design of the 6 m blade layup. Manufacturing was supervised through vacuum infusion, followed by assembly of mechanical systems and field demonstration of the installed turbine.",
    award: "Recognition Award of Engineering Achievements, The British University in Egypt (2022)",
    images: [
      {
        src: "/images/rnd/hawt-rotor-fea.jpg",
        caption: "ABAQUS FEA of the HAWT rotor assembly",
      },
      {
        src: "/images/rnd/hawt-10kw-field.jpg",
        caption: "Installed 10 kW HAWT during field testing",
      },
      {
        src: "/images/rnd/hawt-blades-field.jpg",
        caption: "Finished 6 m blades prepared for assembly",
      },
    ],
  },
  {
    slug: "5kw-vawt-design",
    title: "5 kW Vertical Axis Wind Turbine (VAWT)",
    badge: "CAM · BUE",
    year: "2019–2020",
    tools: [
      "ABAQUS FEA",
      "Blade layup design",
      "Vacuum infusion",
      "Composite manufacturing",
      "Field testing",
    ],
    body: "Designed a 5 kW vertical-axis wind turbine for low-wind-speed, off-grid applications at the Center for Advanced Materials (CAM), The British University in Egypt. The work covered structural finite-element analysis of the VAWT assembly in ABAQUS, design of the 3 m composite blade layup, and supervision of vacuum-infusion manufacturing. I also oversaw fabrication of the mechanical components, tower/rotor assembly, and field testing of the installed turbine.",
    award: "Recognition Award of Engineering Achievements, The British University in Egypt (2022)",
    images: [
      {
        src: "/images/rnd/vawt-5kw-installed.jpg",
        caption: "Installed 5 kW VAWT on a lattice tower",
      },
      {
        src: "/images/rnd/vawt-vacuum-infusion.jpg",
        caption: "Vacuum infusion of VAWT composite blades",
      },
    ],
  },
  {
    slug: "turbocharger-reverse-engineering",
    title: "Reverse Engineering, Static & Dynamic Analysis of a Turbocharger",
    badge: "B.Sc. Graduation Project · Cairo University",
    year: "2016–2017",
    tools: [
      "3D scanning",
      "Geomagic Design X",
      "EDX materials analysis",
      "ANSYS CFD / FSI",
    ],
    body: "Graduation project at Cairo University: reverse-engineering a VOLVO/MHI passenger-car turbocharger to recover a usable 3D model, identify materials, and check static and flow performance. Complex parts were 3D-scanned, simpler parts measured, CAD rebuilt, materials estimated from EDX, and CFD plus thermal/structural simulations used to assess stresses and deformation. I worked across scanning, metrology, CAD reconstruction, materials analysis, and the simulations.",
    images: [
      {
        src: "/images/rnd/turbo-rotor-cad.jpg",
        caption: "CAD model of the turbocharger rotor assembly",
      },
      {
        src: "/images/rnd/turbo-geomagic-segment.jpg",
        caption:
          "Geomagic Design X auto-segmentation of the scanned compressor impeller mesh",
      },
      {
        src: "/images/rnd/turbo-ansys-fsi.jpg",
        caption:
          "ANSYS one-way FSI: CFX → thermal → structural with imported pressure results",
      },
      {
        src: "/images/rnd/turbo-dyrobes-rotor.jpg",
        caption: "DyRoBeS rotor–bearing model of the turbocharger shaft",
      },
    ],
  },
];

