export type RndFigure = {
  src: string;
  caption?: string;
};

export type RndProject = {
  slug: string;
  title: string;
  summary: string;
  highlights?: string[];
  /** Primary installed / field photo */
  image: string;
  imagePosition?: string;
  /** Secondary process / manufacturing photos */
  process?: RndFigure[];
  year?: string;
  org?: string;
  tags?: string[];
};

/** Applied / R&D projects. */
export const rndProjects: RndProject[] = [
  {
    slug: "5kw-vawt-design",
    title: "5 kW Vertical Axis Wind Turbine",
    year: "2019–2021",
    org: "CAM, The British University in Egypt",
    summary:
      "A low-wind-speed, off-grid VAWT designed end-to-end—from ABAQUS structural analysis and 3 m composite blade layup to vacuum-infusion manufacturing, assembly, and field testing.",
    highlights: [
      "Structural FEA of the VAWT tower and rotor assembly in ABAQUS",
      "Blade layup design (3 m) and vacuum-infusion manufacturing supervision",
      "Mechanical-component fabrication, full assembly, and field testing",
    ],
    image: "/images/rnd/vawt-5kw-installed.jpg",
    imagePosition: "center 20%",
    process: [
      {
        src: "/images/rnd/vawt-vacuum-infusion.jpg",
        caption: "Vacuum infusion of VAWT composite blades",
      },
      {
        src: "/images/rnd/wind-blades-finished.jpg",
        caption: "Finished blades ready for assembly",
      },
    ],
    tags: ["Wind energy", "VAWT", "Composites", "FEA"],
  },
  {
    slug: "10kw-hawt-design",
    title: "10 kW Horizontal Axis Wind Turbine",
    year: "2019–2021",
    org: "CAM, The British University in Egypt",
    summary:
      "A low-wind-speed, off-grid HAWT spanning nacelle design and FEA, 6 m blade layup, vacuum-infusion manufacturing, assembly, and field demonstration.",
    highlights: [
      "Nacelle mechanical design and component selection",
      "FEA of nacelle components in ABAQUS",
      "Blade layup design (6 m) and vacuum-infusion manufacturing supervision",
      "Mechanical fabrication, assembly, and field testing",
    ],
    image: "/images/rnd/hawt-10kw-installed.jpg",
    imagePosition: "center 25%",
    process: [
      {
        src: "/images/rnd/hawt-rotor-fea.jpg",
        caption: "ABAQUS FEA of the HAWT rotor assembly",
      },
      {
        src: "/images/rnd/wind-vacuum-infusion.jpg",
        caption: "Vacuum infusion of composite blades",
      },
      {
        src: "/images/rnd/hawt-blades-field.jpg",
        caption: "Finished 6 m blades prepared for assembly",
      },
    ],
    tags: ["Wind energy", "HAWT", "Composites", "FEA"],
  },
];
