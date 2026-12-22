import type { StaticImageData } from "next/image";
import dc0 from "@/assets/images/data-center/img-000.png";
import dc1 from "@/assets/images/data-center/img-001.png";
import dc2 from "@/assets/images/data-center/img-002.png";
import dc3 from "@/assets/images/data-center/img-003.png";
import dc4 from "@/assets/images/data-center/img-004.png";
import gl1 from "@/assets/images/garcia-lantern-hall/01-dusk-lantern.webp";
import gl2 from "@/assets/images/garcia-lantern-hall/02-aerial-northeast.webp";
import gl3 from "@/assets/images/garcia-lantern-hall/03-commons-street.webp";
import gl4 from "@/assets/images/garcia-lantern-hall/04-lantern-interior.webp";
import gl5 from "@/assets/images/garcia-lantern-hall/05-great-room.webp";
import gl6 from "@/assets/images/garcia-lantern-hall/06-east-terrace.webp";
import hr1 from "@/assets/images/high-rise/001.png";
import hr2 from "@/assets/images/high-rise/002.png";
import hr3 from "@/assets/images/high-rise/003.png";
import hr4 from "@/assets/images/high-rise/004.png";
import ex1 from "@/assets/images/project-one/exterior-concept/EXTERIOR-1.webp";
import ex2 from "@/assets/images/project-one/exterior-concept/EXTERIOR-2.webp";
import in1 from "@/assets/images/project-one/interior-concept/INTERIOR-1.webp";
import in2 from "@/assets/images/project-one/interior-concept/INTERIOR-2.webp";
import in3 from "@/assets/images/project-one/interior-concept/INTERIOR-3.webp";
import in4 from "@/assets/images/project-one/interior-concept/INTERIOR-4.webp";
import site1 from "@/assets/images/project-one/site-view/SITE-1.webp";
import site2 from "@/assets/images/project-one/site-view/SITE-2.webp";
import site3 from "@/assets/images/project-one/site-view/SITE-3.webp";
import site4 from "@/assets/images/project-one/site-view/SITE-4.webp";
import pe1 from "@/assets/images/project-two/exterior-concept/1.webp";
import pe2 from "@/assets/images/project-two/exterior-concept/2.webp";
import pe3 from "@/assets/images/project-two/exterior-concept/3.webp";
import pe4 from "@/assets/images/project-two/exterior-concept/4.webp";
import pi1 from "@/assets/images/project-two/interior-concept/1.webp";
import pi2 from "@/assets/images/project-two/interior-concept/2.webp";
import pi3 from "@/assets/images/project-two/interior-concept/3.webp";
import pi4 from "@/assets/images/project-two/interior-concept/4.webp";
import sp1 from "@/assets/images/sienna-point/01-hero-front.webp";
import sp2 from "@/assets/images/sienna-point/02-entry-axis.webp";
import sp3 from "@/assets/images/sienna-point/03-aerial.webp";
import sp4 from "@/assets/images/sienna-point/04-pool-aerial.webp";
import sp5 from "@/assets/images/sienna-point/05-pool-terrace.webp";
import sp6 from "@/assets/images/sienna-point/06-rear-house.webp";
import sp7 from "@/assets/images/sienna-point/07-garage-solar.webp";
import sp8 from "@/assets/images/sienna-point/08-dusk-pool.webp";
import sp9 from "@/assets/images/sienna-point/09-dusk-front.webp";
import type { ViewerLighting } from "@/lib/viewer/lighting";

export interface CameraPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  embeddedIndex?: number;
}

export interface CameraConfig {
  position: [number, number, number];
  target: [number, number, number];
}

export interface CameraLimits {
  minDistance: number;
  maxDistance: number;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  status: "completed" | "in-progress" | "concept";
  tags: string[];
  coverImage: StaticImageData;
  /**
   * GLB under /models. Served with an immutable one-year cache header (see
   * next.config.ts), so bump the `?v=` query whenever the file changes.
   */
  modelUrl?: string;
  /**
   * Approximate download size of modelUrl in MB (1 MB = 1,000,000 bytes).
   * Shown on the "Load 3D model" button on slow connections and used for the
   * progress bar when the response has no usable Content-Length.
   */
  modelSizeMB?: number;
  has3D: boolean;
  cameraPresets: CameraPreset[] | null;
  defaultCamera?: CameraConfig;
  cameraLimits?: CameraLimits;
  modelScale?: number;
  /** Optional per-model exposure/light adjustments (lib/viewer/lighting.ts). */
  lighting?: Partial<ViewerLighting>;
  /**
   * YouTube URL, or an MP4 under /videos. Files are served with an immutable
   * one-year cache header, so bump the `?v=` query whenever the file changes.
   */
  videoUrl?: string;
  galleryImages: StaticImageData[];
}

export const projects: Project[] = [
  {
    slug: "sustainable-family-home",
    title: "Sustainable Family Home",
    description:
      "A modern farmhouse concept designed for sustainable family living. This 2-bedroom, 2-bathroom home features a spacious layout, including a large garage and patio, that thoughtfully integrates classic design with modern, eco-friendly efficiencies and materials.",
    status: "completed",
    tags: ["Residential", "Modern Farmhouse", "2BR/2BA", "Eco-Friendly"],
    coverImage: pe1,
    modelUrl: "/models/family_home.glb?v=2",
    modelSizeMB: 2.5,
    has3D: true,
    defaultCamera: {
      position: [6.5, 615, 1015],
      target: [0, 0, 0],
    },
    cameraLimits: {
      minDistance: 50,
      maxDistance: 1500,
    },
    cameraPresets: [
      {
        id: "living-1",
        label: "Living Room 1",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 0,
      },
      {
        id: "living-2",
        label: "Living Room 2",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 1,
      },
      {
        id: "living-3",
        label: "Living Room 3",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 2,
      },
      {
        id: "bedroom-1",
        label: "Bedroom 1",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 3,
      },
      {
        id: "bedroom-2",
        label: "Bedroom 2",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 4,
      },
      {
        id: "theater",
        label: "Theater Room",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 5,
      },
      {
        id: "garage",
        label: "Garage",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 6,
      },
      {
        id: "office",
        label: "Office",
        position: [0, 0, 0],
        target: [0, 0, 0],
        embeddedIndex: 7,
      },
    ],
    galleryImages: [pe1, pe2, pe3, pe4, pi1, pi2, pi3, pi4],
  },
  {
    slug: "hobbie-farm",
    title: "Hobbie Farm Project",
    description:
      "A small, space-efficient housing concept designed as a foundation for sustainable living. This prototype serves as a starting point, with plans to integrate eco-friendly features and innovations during the building process.",
    status: "completed",
    tags: ["Prototype", "Space-Efficient", "Sustainable Tech"],
    coverImage: ex1,
    modelUrl: "/models/hobbie_farm.glb?v=2",
    modelSizeMB: 0.7,
    has3D: true,
    defaultCamera: {
      position: [60, 40, 70],
      target: [0, 10, 0],
    },
    cameraLimits: {
      minDistance: 5,
      maxDistance: 150,
    },
    modelScale: 250,
    // Uncoloured clay model: less ambient light, a stronger key for form.
    lighting: {
      environmentIntensity: 0.4,
      fillIntensity: 0.6,
      keyIntensity: 2.2,
    },
    cameraPresets: [
      {
        id: "exterior-front",
        label: "Front View",
        position: [1, 15, 80],
        target: [0, 10, 0],
      },
      {
        id: "exterior-side",
        label: "Side View",
        position: [80, 25, 0],
        target: [0, 10, 0],
      },
      {
        id: "exterior-aerial",
        label: "Aerial View",
        position: [40, 80, 60],
        target: [0, 0, 0],
      },
      {
        id: "interior",
        label: "Interior View",
        position: [6.24, 13.84, 8.53],
        target: [0, 10, 0],
      },
    ],
    galleryImages: [ex1, ex2, in1, in2, in3, in4, site1, site2, site3, site4],
  },
  {
    slug: "regis-energy-data-center-project",
    title: "Regis Energy Data Center",
    description:
      "A master site plan and phase development for a massive 1 GW-capable data center campus in Laredo, Texas. This project encompasses five compute halls across a sprawling campus, with Phase 1 design focused on delivering 320 MW of utility load through the integration of four compute halls, supporting infrastructure for power distribution, cooling systems, and site logistics.",
    status: "completed",
    tags: ["Commercial", "Data Center", "Infrastructure", "1 GW Campus"],
    coverImage: dc0,
    has3D: false,
    cameraPresets: null,
    galleryImages: [dc0, dc1, dc2, dc3, dc4],
  },
  {
    slug: "high-rise-tower",
    title: "Houston Museum District High-Rise Tower",
    description:
      "A mixed-use high-rise tower concept situated in Houston's Museum District, designed to explore vertical density and sustainable urban living. This project features a bold structural form that balances commercial and residential programming while prioritizing energy efficiency and occupant comfort at scale.",
    status: "completed",
    tags: ["Commercial", "High-Rise", "Urban", "Mixed-Use"],
    coverImage: hr1,
    modelUrl: "/models/high_rise.glb?v=2",
    modelSizeMB: 3.1,
    // Its materials are all half-metallic, so the studio environment
    // dominates; dimmed to keep the facade from washing out.
    lighting: {
      environmentIntensity: 0.35,
      fillIntensity: 0.9,
      keyIntensity: 1.6,
    },
    has3D: true,
    defaultCamera: {
      position: [120, 80, -130],
      target: [24, 40, -234],
    },
    cameraLimits: {
      minDistance: 30,
      maxDistance: 150,
    },
    cameraPresets: null,
    videoUrl: "https://www.youtube.com/watch?v=uuex1wIOf8Y",
    galleryImages: [hr1, hr2, hr3, hr4],
  },
  {
    slug: "sienna-point-home",
    title: "Sienna Point Home",
    description:
      "A Mediterranean-style family home concept planned for lifelong, all-electric living. A ground-floor primary suite, zero-step entry and residential elevator keep both floors usable at any age, while rooftop solar, heat pumps, EV charging, a rainwater cistern and low-water planting cut energy and water demand. The rear terrace opens to a lagoon pool with a lazy river, guest casita and dining pergola.",
    status: "concept",
    tags: ["Residential", "Mediterranean", "All-Electric", "Accessible"],
    coverImage: sp1,
    modelUrl: "/models/sienna_point.glb?v=1",
    modelSizeMB: 7.9,
    has3D: true,
    // The GLB is in metres. Shown in feet so the viewer's 5-unit minimum
    // camera height is about eye level.
    modelScale: 3.28084,
    defaultCamera: {
      position: [150, 135, 150],
      target: [0, 0, -55],
    },
    cameraLimits: {
      minDistance: 8,
      maxDistance: 500,
    },
    cameraPresets: [
      {
        id: "front",
        label: "Front View",
        position: [-66, 6.5, 84],
        target: [2, 15, -6],
      },
      {
        id: "entry",
        label: "Entry",
        position: [0, 6.3, 46],
        target: [0, 8, 0],
      },
      {
        id: "garage-solar",
        label: "Garage & Solar",
        position: [138, 36, 22],
        target: [82, 8, -46],
      },
      {
        id: "rear",
        label: "Rear Terrace",
        position: [9, 23, -119],
        target: [0, 9, -54],
      },
      {
        id: "pool",
        label: "Pool Deck",
        position: [48, 8.5, -92],
        target: [-12, 5, -134],
      },
      {
        id: "pool-aerial",
        label: "Pool Aerial",
        position: [-60, 62, -215],
        target: [4, 0, -112],
      },
    ],
    videoUrl: "/videos/sienna_point.mp4?v=1",
    galleryImages: [sp1, sp2, sp3, sp4, sp5, sp6, sp7, sp8, sp9],
  },
  {
    slug: "garcia-lantern-hall",
    title: "Garcia Lantern Hall (Concept Study)",
    description:
      "A concept study for a senior wing at Austin's Gus Garcia Recreation Center, prepared by SBI as an internal test run. It is not a City of Austin design and does not represent the City's plans or approval. The study explores attaching the wing to the gym's mural wall along a top-lit Commons Street, and proposes new places to honor the site's 2023 mural: a glass-walled Portrait Lantern at the entry and a community wall made in intergenerational workshops. North-light sawtooth roofs daylight the Great Room and studios, with rooftop solar and all-electric systems. Art shown is placeholder. For discussion only; not for permitting or construction.",
    status: "concept",
    tags: ["Civic", "Senior Center", "Concept Study", "All-Electric"],
    coverImage: gl1,
    // Built from the Rev A concept model meshes (the geometry behind the
    // renders and the IFC); not Draco-compressed yet.
    modelUrl: "/models/garcia_lantern_hall.glb?v=2",
    modelSizeMB: 5.5,
    has3D: true,
    defaultCamera: {
      position: [53.4, 27.1, -46.5],
      target: [17.2, 7.9, -4.8],
    },
    cameraLimits: {
      minDistance: 2,
      maxDistance: 220,
    },
    cameraPresets: [
      {
        id: "aerial",
        label: "Aerial View",
        position: [53.4, 27.1, -46.5],
        target: [17.2, 7.9, -4.8],
      },
      {
        id: "lantern-arrival",
        label: "Lantern Arrival",
        position: [24, 11.5, -52],
        target: [9.6, 10.5, -21.5],
      },
      {
        id: "lantern-interior",
        label: "Inside the Lantern",
        position: [13.5, 10.3, -15.6],
        target: [8, 10.1, -21],
      },
      {
        id: "commons-street",
        label: "Commons Street",
        position: [7.7, 7.15, -11.7],
        target: [6.8, 7, 12],
      },
      {
        id: "great-room",
        label: "Great Room",
        position: [29.4, 7.7, 1.3],
        target: [14.1, 7.5, -10.3],
      },
      {
        id: "east-terrace",
        label: "East Terrace",
        position: [43.4, 9.1, 22],
        target: [31.2, 8.5, 0.7],
      },
    ],
    videoUrl: "/videos/garcia_lantern_hall.mp4?v=1",
    galleryImages: [gl1, gl2, gl3, gl4, gl5, gl6],
  },
];
