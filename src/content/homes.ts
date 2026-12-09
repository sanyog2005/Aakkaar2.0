/**
 * Measured from public/projects/plotSize15by30.pdf.
 * Feet match the cotas. Heights are not on the sheet.
 */

export type Opening = {
  /** Distance in feet from the wall's minimum x (long in x) or minimum z (long in z). */
  at: number;
  width: number;
  /** Absolute height above the main floor, in feet. */
  sill: number;
  head: number;
  glass?: boolean;
};

export type Wall = {
  x: number;
  z: number;
  w: number;
  d: number;
  /** Base, feet above the main floor. Defaults to 0. */
  y?: number;
  /** Wall height in feet. Defaults to the storey height. */
  h?: number;
  openings?: Opening[];
};

export type Block = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  y?: number;
  color: string;
};

export type Flight = {
  x: number;
  z: number;
  w: number;
  d: number;
  steps: number;
  /** Tread height at the minimum-z edge, in feet. */
  y0: number;
  /** Tread height at the maximum-z edge, in feet. */
  y1: number;
  color: string;
};

export type DoorLeaf = {
  hingeX: number;
  hingeZ: number;
  width: number;
  height: number;
  /** Radians. 0 extends the leaf toward +x. */
  yaw: number;
};

export type CameraView = {
  id: string;
  label: string;
  /** Feet. */
  position: [number, number, number];
  target: [number, number, number];
  roof: boolean;
};

export type HomePlan = {
  slug: string;
  index: string;
  title: string;
  plot: string;
  summary: string;
  rooms: { name: string; size: string; note: string }[];
  measured: string[];
  assumed: string[];
  ceiling: number;
  walls: Wall[];
  floors: Block[];
  blocks: Block[];
  flights: Flight[];
  doors: DoorLeaf[];
  views: CameraView[];
};

const plaster = "#e4d5c4";
const stone = "#cfc6b8";
const oak = "#c4a574";
const tile = "#d9d2c6";
const timber = "#8a5a36";
const linen = "#f4efe6";
const sage = "#8d9478";
const clay = "#c4785a";
const ink = "#4a4038";
const stair = "#b7aea2";
const leaf = "#7d9a78";

const furnitureHome: HomePlan = {
  slug: "furniture-2bhk",
  index: "02",
  title: "2 BHK",
  plot: "35′ × 35′",
  summary: "Two bedrooms, a washroom, drawing room, stair, lobby, kitchen, store, and an open court.",
  ceiling: 10,
  rooms: [
    { name: "Bedroom", size: "11′-3″ × 10′-7″", note: "119 sq ft. No size is written; scaled from a 3′ door" },
    { name: "Washroom", size: "9′-8″ × 7′-1″", note: "68 sq ft, at the same scale" },
    { name: "Drawing room", size: "12′-11″ × 11′-0″", note: "142 sq ft, at the same scale" },
    { name: "Stair", size: "12′-11″ × 7′-1″", note: "The green flight. The upper floor is not on the sheet" },
    { name: "Bedroom 2", size: "12′-11″ × 11′-9″", note: "152 sq ft, at the same scale" },
    { name: "Kitchen", size: "11′-3″ × 7′-7″", note: "85 sq ft, at the same scale" },
    { name: "Lobby", size: "9′-8″ × 11′-2″", note: "107 sq ft, at the same scale" },
    { name: "Store", size: "9′-8″ × 10′-0″", note: "96 sq ft, at the same scale" },
    { name: "Open", size: "11′-3″ × 15′-9″", note: "177 sq ft court, at the same scale" },
  ],
  measured: [
    "The sheet names the rooms and marks two windows with a w. It prints no lengths.",
    "Every door swing on the sheet is the same radius. That radius is taken as 3′-0″, which makes the outer walls 35′-5″ by 35′-6″ and the wall thickness 4¾″.",
    "Room rectangles above are the inside faces of those walls. They are not stretched.",
  ],
  assumed: [
    "The 3′ door is an assumption. If a door on this sheet is a different width, every length scales with it.",
    "No section is drawn, so the ceiling is 10′, doors are 7′, and the marked windows have a sill at 2′-6″ and a head at 7′.",
    "No roof is drawn. The model uses a flat roof and the studio’s plaster.",
    "The green lines are one stair flight. The sheet does not give the risers, and it does not show the upper floor.",
    "The sheet has no north arrow.",
  ],
  walls: [
    { x: 0, z: 0, w: 35.4, d: 0.4 },
    {
      x: 0,
      z: 0,
      w: 0.4,
      d: 35.52,
      openings: [{ at: 13.2, width: 4, sill: 2.5, head: 7, glass: true }],
    },
    { x: 35, z: 0, w: 0.4, d: 35.52 },
    {
      x: 0,
      z: 35.12,
      w: 35.4,
      d: 0.4,
      openings: [{ at: 2, width: 6, sill: 2.5, head: 7, glass: true }],
    },
    {
      x: 11.63,
      z: 0.4,
      w: 0.4,
      d: 32.5,
      openings: [{ at: 3.95, width: 3, sill: 0, head: 7 }],
    },
    {
      x: 21.67,
      z: 0.4,
      w: 0.4,
      d: 30.66,
      openings: [
        { at: 3.95, width: 3, sill: 0, head: 7 },
        { at: 7.55, width: 3, sill: 0, head: 7 },
        { at: 13.6, width: 3, sill: 0, head: 7 },
      ],
    },
    { x: 0.4, z: 11.01, w: 11.23, d: 0.4 },
    {
      x: 0.4,
      z: 19.01,
      w: 11.23,
      d: 0.4,
      openings: [{ at: 4, width: 3, sill: 0, head: 7 }],
    },
    { x: 12.03, z: 7.46, w: 9.64, d: 0.39 },
    {
      x: 12.03,
      z: 11.41,
      w: 9.64,
      d: 0.4,
      openings: [{ at: 3.3, width: 3, sill: 0, head: 7 }],
    },
    {
      x: 12.03,
      z: 22.54,
      w: 9.64,
      d: 0.39,
      openings: [{ at: 3.2, width: 3, sill: 0, head: 7 }],
    },
    {
      x: 12.03,
      z: 32.9,
      w: 9.64,
      d: 0.39,
      openings: [{ at: 2.8, width: 4, sill: 2.5, head: 7, glass: true }],
    },
    { x: 22.06, z: 11.41, w: 12.94, d: 0.39 },
    { x: 22.06, z: 18.87, w: 12.94, d: 0.4 },
    {
      x: 22.06,
      z: 31.06,
      w: 12.94,
      d: 0.4,
      openings: [{ at: 2.2, width: 3, sill: 0, head: 7 }],
    },
  ],
  floors: [
    { x: 0.4, z: 0.4, w: 11.23, d: 10.61, h: 0.08, y: -0.08, color: oak },
    { x: 12.03, z: 0.4, w: 9.64, d: 7.06, h: 0.08, y: -0.08, color: tile },
    { x: 22.06, z: 0.4, w: 12.94, d: 11.01, h: 0.08, y: -0.08, color: oak },
    { x: 12.03, z: 7.85, w: 9.64, d: 3.56, h: 0.08, y: -0.08, color: stone },
    { x: 22.06, z: 11.8, w: 12.94, d: 7.07, h: 0.08, y: -0.08, color: stone },
    { x: 0.4, z: 11.41, w: 11.23, d: 7.6, h: 0.08, y: -0.08, color: tile },
    { x: 12.03, z: 11.81, w: 9.64, d: 10.73, h: 0.08, y: -0.08, color: stone },
    { x: 22.06, z: 19.27, w: 12.94, d: 11.79, h: 0.08, y: -0.08, color: oak },
    { x: 0.4, z: 19.41, w: 11.23, d: 15.71, h: 0.08, y: -0.08, color: stone },
    { x: 12.03, z: 22.93, w: 9.64, d: 9.97, h: 0.08, y: -0.08, color: tile },
    { x: 12.03, z: 33.29, w: 9.64, d: 1.83, h: 0.08, y: -0.08, color: stone },
    { x: 22.06, z: 31.46, w: 12.94, d: 3.66, h: 0.08, y: -0.08, color: stone },
  ],
  blocks: [
    { x: 0.15, z: 0, w: 35.1, d: 0.18, h: 3, y: 10, color: plaster },
    { x: 0, z: 0, w: 0.18, d: 35.52, h: 3, y: 10, color: plaster },
    { x: 35.22, z: 0, w: 0.18, d: 35.52, h: 3, y: 10, color: plaster },
    { x: 0.15, z: 35.34, w: 35.1, d: 0.18, h: 3, y: 10, color: plaster },
    { x: 0, z: 0, w: 35.4, d: 35.52, h: 0.35, y: 10, color: "#efe6da" },
    { x: 3.1, z: 1.1, w: 5, d: 6.4, h: 1.35, y: 0, color: linen },
    { x: 3.1, z: 0.85, w: 5, d: 0.28, h: 2.5, y: 0, color: timber },
    { x: 1.3, z: 1.1, w: 1.4, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 8.5, z: 1.1, w: 1.4, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 0.6, z: 8.6, w: 6, d: 1.2, h: 4, y: 0, color: timber },
    { x: 18.2, z: 0.6, w: 3.1, d: 3.1, h: 0.2, y: 0.05, color: stone },
    { x: 12.5, z: 4.6, w: 1.2, d: 2.1, h: 1.4, y: 0, color: "#f7f4ef" },
    { x: 26, z: 2.2, w: 5.2, d: 2.2, h: 2.3, y: 0, color: sage },
    { x: 27.2, z: 5.2, w: 3.2, d: 1.6, h: 1.1, y: 0, color: timber },
    { x: 31.4, z: 2.4, w: 1.4, d: 4.2, h: 1.6, y: 0, color: timber },
    { x: 23.2, z: 7.2, w: 1.6, d: 1.6, h: 2.4, y: 0, color: clay },
    { x: 25.2, z: 21.2, w: 5, d: 6.4, h: 1.35, y: 0, color: linen },
    { x: 25.2, z: 20.95, w: 5, d: 0.28, h: 2.5, y: 0, color: timber },
    { x: 23.2, z: 21.4, w: 1.4, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 30.6, z: 21.4, w: 1.4, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 22.3, z: 28.2, w: 1.3, d: 2.4, h: 4, y: 0, color: timber },
    { x: 0.55, z: 12.2, w: 2, d: 5.6, h: 2.8, y: 0, color: timber },
    { x: 0.6, z: 12.3, w: 1.8, d: 1.6, h: 0.12, y: 2.8, color: ink },
    { x: 0.6, z: 14.4, w: 1.8, d: 1.8, h: 0.8, y: 2.7, color: "#f4f1ea" },
    { x: 3.6, z: 26.2, w: 4.2, d: 4.2, h: 2.45, y: 0, color: timber },
    { x: 3.2, z: 25.6, w: 0.7, d: 0.7, h: 1.5, y: 0, color: clay },
    { x: 7.3, z: 25.6, w: 0.7, d: 0.7, h: 1.5, y: 0, color: clay },
    { x: 3.2, z: 30.2, w: 0.7, d: 0.7, h: 1.5, y: 0, color: clay },
    { x: 7.3, z: 30.2, w: 0.7, d: 0.7, h: 1.5, y: 0, color: clay },
    { x: 12.4, z: 24.2, w: 1.1, d: 6, h: 6, y: 0, color: timber },
    { x: 18.6, z: 23.3, w: 2.6, d: 1.1, h: 6, y: 0, color: timber },
    { x: 1.2, z: 33.4, w: 1.1, d: 1.1, h: 3.2, y: 0, color: leaf },
    { x: 3.4, z: 33.6, w: 1.1, d: 1.1, h: 2.8, y: 0, color: leaf },
    { x: 5.6, z: 33.3, w: 1.1, d: 1.1, h: 3.4, y: 0, color: leaf },
    { x: 7.8, z: 33.5, w: 1.1, d: 1.1, h: 2.6, y: 0, color: leaf },
    { x: 9.6, z: 33.4, w: 1.1, d: 1.1, h: 3, y: 0, color: leaf },
  ],
  flights: [{ x: 28.4, z: 12.2, w: 3.4, d: 6.2, steps: 8, y0: 0, y1: 4.6, color: stair }],
  doors: [
    { hingeX: 11.83, hingeZ: 4.35, width: 3, height: 7, yaw: -Math.PI / 2 + 1 },
    { hingeX: 22.07, hingeZ: 4.35, width: 3, height: 7, yaw: -Math.PI / 2 - 1 },
    { hingeX: 21.87, hingeZ: 7.95, width: 3, height: 7, yaw: -Math.PI / 2 + 1 },
    { hingeX: 21.87, hingeZ: 14.0, width: 3, height: 7, yaw: -Math.PI / 2 - 1 },
    { hingeX: 15.33, hingeZ: 11.61, width: 3, height: 7, yaw: 1.05 },
    { hingeX: 15.23, hingeZ: 22.74, width: 3, height: 7, yaw: -1.05 },
    { hingeX: 4.4, hingeZ: 19.21, width: 3, height: 7, yaw: 1.05 },
    { hingeX: 24.26, hingeZ: 31.26, width: 3, height: 7, yaw: 1.05 },
  ],
  views: [
    { id: "outside", label: "Outside", position: [52, 30, 78], target: [18, 5, 16], roof: true },
    { id: "drawing", label: "Drawing room", position: [27, 5.4, 8.2], target: [30, 3, 4.2], roof: false },
    { id: "bedroom", label: "Bedroom", position: [6.2, 5.4, 8.2], target: [5.4, 3, 3.4], roof: false },
    { id: "kitchen", label: "Kitchen", position: [6.4, 5.4, 16.2], target: [2.4, 3, 14.8], roof: false },
    { id: "above", label: "Above", position: [17.7, 78, 18.4], target: [17.7, 0, 17.5], roof: false },
  ],
};

const lawn = "#c5d0b8";
const water = "#8fb4c4";

/**
 * Measured from public/projects/3BHK-house-plan-with-car-parking-2.pdf.
 * The sheet is a scan. The title gives 40 × 50. Room sizes are the printed figures.
 */
const threeBhkHome: HomePlan = {
  slug: "plot-40x50",
  index: "03",
  title: "3 BHK",
  plot: "40′ × 50′",
  summary: "Three bedrooms, two toilets, living, drawing room, kitchen, store, porch, two lawns, and car parking.",
  ceiling: 10,
  rooms: [
    { name: "Bedroom", size: "15′-4″ × 10′-0″", note: "153 sq ft, printed. Front left" },
    { name: "Toilet", size: "7′-0″ × 5′-8″", note: "40 sq ft, printed. Between the front bedrooms" },
    { name: "Bedroom 2", size: "15′-8″ × 10′-0″", note: "157 sq ft, printed. Front right" },
    { name: "Store", size: "7′-8″ × 6′-8″", note: "51 sq ft, printed" },
    { name: "Kitchen", size: "12′-0″ × 10′-8″", note: "128 sq ft, printed. The space beside the store is open to it" },
    { name: "Living", size: "13′-6″ × 17′-6″", note: "236 sq ft, printed" },
    { name: "Toilet 2", size: "8′-8″ × 6′-8″", note: "58 sq ft, printed. Off the lower bedroom" },
    { name: "Bedroom 3", size: "12′-4″ × 13′-4″", note: "164 sq ft, printed" },
    { name: "Drawing room", size: "18′-8″ × 14′-4″", note: "268 sq ft, printed" },
    { name: "Parking", size: "12′-4″ × 18′-0″", note: "222 sq ft, printed. Open to the sky" },
    { name: "Porch", size: "8′-8″ × 10′-8″", note: "Printed. The paving is drawn in the front strip, about 8′-9″ by 6′-6″" },
    { name: "Lawn", size: "10′-8″ × 6′-8″", note: "71 sq ft, printed. Left of the porch" },
    { name: "Lawn 2", size: "8′-0″ × 6′-4″", note: "51 sq ft, printed. Between the porch and the parking" },
  ],
  measured: [
    "The title prints 40 × 50, and the outer border has that proportion. Room sizes above are the figures printed inside the rooms.",
    "Walls are traced from the drawing. Inside faces sit within a few inches of the printed sizes. Exterior walls are 9″ and interior walls are 4½″, from the weight of the lines.",
    "The sheet is titled north facing and draws no north arrow. The model keeps the sheet’s orientation, with the porch on the entry side.",
  ],
  assumed: [
    "No section is drawn, so the ceiling is 10′, doors are 7′, and windows have a sill at 2′-6″ and a head at 7′.",
    "No roof is drawn. The rooms and the porch have a flat roof. Parking, both lawns, and the ventilator between the front bedrooms are open to the sky.",
    "The stair is one flight in the well beside the drawing room. The upper floor is not on this sheet.",
    "The porch is printed 10′-8″ deep. The lines draw it in the same front strip as the lawns, so the model follows the lines.",
  ],
  walls: [
    {
      x: 0,
      z: 0,
      w: 40,
      d: 0.75,
      openings: [
        { at: 2.4, width: 10.5, sill: 2.5, head: 7, glass: true },
        { at: 16.4, width: 6.6, sill: 4, head: 7.5, glass: true },
        { at: 28.4, width: 9, sill: 2.5, head: 7, glass: true },
      ],
    },
    {
      x: 0,
      z: 0,
      w: 0.75,
      d: 50,
      openings: [{ at: 12.6, width: 4, sill: 3, head: 7, glass: true }],
    },
    { x: 39.25, z: 0, w: 0.75, d: 50 },
    {
      x: 0,
      z: 49.25,
      w: 40,
      d: 0.75,
      openings: [
        { at: 10.95, width: 8.2, sill: 0, head: 10 },
        { at: 27.2, width: 12.05, sill: 0, head: 10 },
      ],
    },
    { x: 4.69, z: 10.68, w: 8.39, d: 0.375 },
    { x: 16.35, z: 4.62, w: 7, d: 0.375 },
    { x: 15.98, z: 4.62, w: 0.375, d: 6.44 },
    { x: 23.35, z: 4.62, w: 0.375, d: 6.44 },
    {
      x: 15.98,
      z: 10.68,
      w: 7.74,
      d: 0.375,
      openings: [{ at: 0.35, width: 2.5, sill: 0, head: 7 }],
    },
    { x: 26.61, z: 10.68, w: 12.64, d: 0.375 },
    { x: 4.74, z: 11.06, w: 0.375, d: 6.65 },
    { x: 4.74, z: 17.71, w: 5.1, d: 0.375 },
    {
      x: 12.71,
      z: 11.06,
      w: 0.375,
      d: 17.58,
      openings: [{ at: 13.55, width: 3, sill: 0, head: 7 }],
    },
    { x: 0.75, z: 28.64, w: 12.33, d: 0.375 },
    { x: 23.15, z: 28.64, w: 4, d: 0.375 },
    {
      x: 19.37,
      z: 28.64,
      w: 0.45,
      d: 14.72,
      openings: [{ at: 7.2, width: 3.2, sill: 2.5, head: 7, glass: true }],
    },
    { x: 19.37, z: 43.36, w: 7.39, d: 0.375 },
    { x: 26.76, z: 20.9, w: 0.4, d: 28.35 },
    {
      x: 30.35,
      z: 11.06,
      w: 0.375,
      d: 6.53,
      openings: [{ at: 4, width: 2.5, sill: 0, head: 7 }],
    },
    { x: 30.35, z: 17.59, w: 8.9, d: 0.375 },
    {
      x: 27.16,
      z: 31.31,
      w: 12.09,
      d: 0.375,
      openings: [{ at: 3.3, width: 5.4, sill: 2.5, head: 7, glass: true }],
    },
    {
      x: 0.75,
      z: 43.36,
      w: 10,
      d: 0.375,
      openings: [{ at: 2.54, width: 4.6, sill: 0, head: 7 }],
    },
  ],
  floors: [
    { x: 0.75, z: 0.75, w: 15.23, d: 9.93, h: 0.08, y: -0.08, color: oak },
    { x: 16.35, z: 0.75, w: 7, d: 3.87, h: 0.08, y: -0.08, color: stone },
    { x: 23.72, z: 0.75, w: 15.53, d: 9.93, h: 0.08, y: -0.08, color: oak },
    { x: 16.35, z: 5, w: 7, d: 5.68, h: 0.08, y: -0.08, color: tile },
    { x: 5.12, z: 11.06, w: 7.59, d: 6.65, h: 0.08, y: -0.08, color: tile },
    { x: 0.75, z: 11.06, w: 3.99, d: 6.65, h: 0.08, y: -0.08, color: tile },
    { x: 0.75, z: 18.09, w: 11.96, d: 10.55, h: 0.08, y: -0.08, color: tile },
    { x: 13.09, z: 11.06, w: 13.67, d: 17.58, h: 0.08, y: -0.08, color: oak },
    { x: 27.16, z: 11.06, w: 3.19, d: 6.84, h: 0.08, y: -0.08, color: stone },
    { x: 30.73, z: 11.06, w: 8.52, d: 6.53, h: 0.08, y: -0.08, color: tile },
    { x: 19.82, z: 29.02, w: 6.94, d: 14.34, h: 0.08, y: -0.08, color: stone },
    { x: 27.16, z: 17.97, w: 12.09, d: 13.34, h: 0.08, y: -0.08, color: oak },
    { x: 0.75, z: 29.02, w: 18.62, d: 14.34, h: 0.08, y: -0.08, color: oak },
    { x: 27.16, z: 31.69, w: 12.09, d: 17.56, h: 0.08, y: -0.08, color: stone },
    { x: 0.75, z: 43.74, w: 10, d: 5.51, h: 0.08, y: -0.08, color: lawn },
    { x: 10.95, z: 43.74, w: 8.42, d: 5.51, h: 0.08, y: -0.08, color: stone },
    { x: 19.82, z: 43.74, w: 6.94, d: 5.51, h: 0.08, y: -0.08, color: lawn },
  ],
  blocks: [
    { x: 0, z: 0, w: 40, d: 0.2, h: 2.2, y: 10, color: plaster },
    { x: 0, z: 0, w: 0.2, d: 43.7, h: 2.2, y: 10, color: plaster },
    { x: 39.8, z: 0, w: 0.2, d: 31.7, h: 2.2, y: 10, color: plaster },
    { x: 0, z: 43.5, w: 10.9, d: 0.2, h: 2.2, y: 10, color: plaster },
    { x: 0, z: 0, w: 16.2, d: 43.7, h: 0.35, y: 10, color: "#efe6da" },
    { x: 16.2, z: 4.8, w: 10.56, d: 38.9, h: 0.35, y: 10, color: "#efe6da" },
    { x: 26.76, z: 0, w: 13.24, d: 31.7, h: 0.35, y: 10, color: "#efe6da" },
    { x: 10.95, z: 43.7, w: 8.42, d: 5.55, h: 0.28, y: 10, color: "#efe6da" },
    { x: 1.15, z: 2.1, w: 6.5, d: 4.8, h: 1.35, y: 0, color: linen },
    { x: 0.9, z: 2.1, w: 0.28, d: 4.8, h: 2.5, y: 0, color: timber },
    { x: 1.2, z: 7.2, w: 1.3, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 1.2, z: 0.95, w: 1.3, d: 1.1, h: 1.4, y: 0, color: timber },
    { x: 3.2, z: 8.5, w: 7.2, d: 1.3, h: 4, y: 0, color: timber },
    { x: 32.1, z: 2.1, w: 6.5, d: 4.8, h: 1.35, y: 0, color: linen },
    { x: 38.6, z: 2.1, w: 0.28, d: 4.8, h: 2.5, y: 0, color: timber },
    { x: 31.5, z: 2.2, w: 1.2, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 24.2, z: 8.4, w: 6.4, d: 1.3, h: 4, y: 0, color: timber },
    { x: 20.4, z: 5.2, w: 1.5, d: 2.2, h: 1.4, y: 0, color: "#f7f4ef" },
    { x: 5.3, z: 11.3, w: 1.1, d: 5.4, h: 6, y: 0, color: timber },
    { x: 0.95, z: 25.7, w: 10.4, d: 2.3, h: 2.8, y: 0, color: timber },
    { x: 1.2, z: 26.1, w: 2.1, d: 1.6, h: 0.12, y: 2.8, color: ink },
    { x: 6.4, z: 26.2, w: 2.4, d: 1.5, h: 0.35, y: 2.75, color: "#f4f1ea" },
    { x: 13.4, z: 13.4, w: 2.3, d: 6.2, h: 2.3, y: 0, color: sage },
    { x: 16.6, z: 15.2, w: 1.6, d: 1.6, h: 1.2, y: 0, color: timber },
    { x: 18.6, z: 21.4, w: 4.4, d: 4.2, h: 2.45, y: 0, color: timber },
    { x: 18.2, z: 20.9, w: 0.6, d: 0.6, h: 1.5, y: 0, color: clay },
    { x: 22.4, z: 20.9, w: 0.6, d: 0.6, h: 1.5, y: 0, color: clay },
    { x: 18.2, z: 25.2, w: 0.6, d: 0.6, h: 1.5, y: 0, color: clay },
    { x: 22.4, z: 25.2, w: 0.6, d: 0.6, h: 1.5, y: 0, color: clay },
    { x: 31.2, z: 5.4, w: 1.4, d: 2.1, h: 1.4, y: 0, color: "#f7f4ef" },
    { x: 29.4, z: 22.2, w: 6.4, d: 5, h: 1.35, y: 0, color: linen },
    { x: 29.4, z: 21.9, w: 6.4, d: 0.28, h: 2.5, y: 0, color: timber },
    { x: 27.4, z: 24.2, w: 1.2, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 36.4, z: 24.2, w: 1.2, d: 1.2, h: 1.4, y: 0, color: timber },
    { x: 1.4, z: 29.5, w: 8.4, d: 2.5, h: 2.3, y: 0, color: sage },
    { x: 0.95, z: 33.4, w: 1.3, d: 4.2, h: 2.2, y: 0, color: timber },
    { x: 6.2, z: 33.6, w: 2.4, d: 1.6, h: 1.1, y: 0, color: timber },
    { x: 12.6, z: 36.4, w: 1.6, d: 1.6, h: 2.4, y: 0, color: clay },
    { x: 2.2, z: 45.6, w: 1.1, d: 1.1, h: 2.6, y: 0, color: leaf },
    { x: 5.4, z: 46.2, w: 1.1, d: 1.1, h: 3.1, y: 0, color: leaf },
    { x: 8.2, z: 45.4, w: 1.1, d: 1.1, h: 2.4, y: 0, color: leaf },
  ],
  flights: [{ x: 20.1, z: 32.4, w: 6.2, d: 8.4, steps: 12, y0: 0, y1: 6, color: stair }],
  doors: [
    { hingeX: 4.69, hingeZ: 11.06, width: 3, height: 7, yaw: Math.PI - 1 },
    { hingeX: 16.5, hingeZ: 11.06, width: 2.5, height: 7, yaw: 0.9 },
    { hingeX: 26.61, hingeZ: 11.06, width: 2.8, height: 7, yaw: Math.PI - 0.9 },
    { hingeX: 9.84, hingeZ: 18.09, width: 2.7, height: 7, yaw: 0.9 },
    { hingeX: 12.71, hingeZ: 24.7, width: 3, height: 7, yaw: -1.15 },
    { hingeX: 30.35, hingeZ: 15.2, width: 2.5, height: 7, yaw: Math.PI - 1 },
    { hingeX: 27.16, hingeZ: 20.9, width: 2.8, height: 7, yaw: Math.PI / 2 + 0.7 },
    { hingeX: 3.29, hingeZ: 43.36, width: 3, height: 7, yaw: 1 },
  ],
  views: [
    { id: "outside", label: "Outside", position: [66, 46, 118], target: [20, 4, 22], roof: true },
    { id: "living", label: "Living", position: [18, 5.6, 24], target: [20, 3, 16], roof: false },
    { id: "drawing", label: "Drawing room", position: [12, 5.6, 40], target: [8, 3, 34], roof: false },
    { id: "bedroom", label: "Bedroom", position: [8, 5.6, 8.4], target: [6, 3, 4], roof: false },
    { id: "kitchen", label: "Kitchen", position: [7, 5.6, 24], target: [4, 3, 20], roof: false },
    { id: "above", label: "Above", position: [20, 132, 28], target: [20, 0, 25], roof: false },
  ],
};

/**
 * Measured from public/projects/hotel+restrawnt.pdf.
 * Room sizes and the 10'-6" floor height are printed. The site road, guard room,
 * kids area, and waterbody sit beyond the building and are not in the model.
 */
const hotelHome: HomePlan = {
  slug: "hotel-restaurant",
  index: "04",
  title: "Hotel & Restaurant",
  plot: "56′ × 75′",
  summary: "A ground-floor restaurant and bar, with a pool, kitchen, couple and private rooms, a spa, and reception.",
  ceiling: 10.5,
  rooms: [
    { name: "Pool", size: "about 25′ × 13′", note: "Open to the sky, north of the dining hall. No size is printed" },
    { name: "Restaurant", size: "about 23′ × 40′", note: "Dining hall and buffet. The sheet does not print this room’s size" },
    { name: "Kitchen", size: "22′-6″ × 15′-0″", note: "338 sq ft, printed" },
    { name: "Staff cabin", size: "12′-9″ × 9′-10½″", note: "126 sq ft, printed" },
    { name: "Bar", size: "22′-6″ × 19′-0″", note: "428 sq ft, printed as private sitting or bar" },
    { name: "Male washroom", size: "9′-0″ × 14′-7½″", note: "132 sq ft, printed" },
    { name: "Female washroom", size: "12′-9″ × 7′-9″", note: "99 sq ft, printed, with the storage beside it" },
    { name: "Couple room", size: "11′-9″ × 12′-0″", note: "141 sq ft, printed" },
    { name: "Private room", size: "11′-9″ × 7′-3″", note: "85 sq ft, printed" },
    { name: "Spa", size: "4′-9″ × 5′-0″", note: "Toilet, steam, and sauna, each printed at this size" },
    { name: "Lift", size: "7′-0″ × 6′-0″", note: "Printed. A 5′ service lift is at the north stair" },
    { name: "Reception", size: "28′-9″ × 14′-3″", note: "410 sq ft, printed. The walls draw about 25′ by 16′" },
  ],
  measured: [
    "The sheet prints every room size above, the passages at 8′, 6′-1½″ and 6′-10½″, and the ground-floor height at 10′-6″.",
    "The main floor is 56′ by 75′ to the outer walls. A passage 8′ wide separates the restaurant from the kitchen and bar. The pool sits north of the dining hall.",
    "Walls are about 9″, from the paired lines. The column grid is marked C1 to C16.",
  ],
  assumed: [
    "Doors are 7′ and the long windows have a sill at 2′-6″ and a head at 8′. The sheet gives the floor height and no window schedule.",
    "No roof is drawn. The rooms have a flat roof. The pool is open to the sky.",
    "The stairs are the two flights on the sheet. The upper floor is not drawn.",
    "The reception is printed 28′-9″ wide. The walls of that wing measure about 25′. The model follows the walls.",
    "The road, guard room, kids area, and waterbody are on the sheet, outside this building, and are not in the model.",
  ],
  walls: [
    {
      x: 0,
      z: 0,
      w: 24.3,
      d: 0.75,
      openings: [{ at: 2, width: 18, sill: 2.5, head: 8, glass: true }],
    },
    {
      x: 32,
      z: 0,
      w: 24,
      d: 0.75,
      openings: [{ at: 0.6, width: 8, sill: 0, head: 7 }],
    },
    {
      x: 0,
      z: 0,
      w: 0.75,
      d: 75,
      openings: [{ at: 4, width: 16, sill: 2.5, head: 8, glass: true }],
    },
    {
      x: 55.25,
      z: 0,
      w: 0.75,
      d: 75,
      openings: [
        { at: 2, width: 8, sill: 3, head: 8, glass: true },
        { at: 30, width: 12, sill: 2.5, head: 8, glass: true },
      ],
    },
    { x: 0, z: 74.25, w: 16.2, d: 0.75 },
    { x: 40.6, z: 74.25, w: 15.4, d: 0.75 },
    {
      x: 23.6,
      z: 0.75,
      w: 0.7,
      d: 66.8,
      openings: [
        { at: 8, width: 5, sill: 0, head: 7 },
        { at: 24, width: 5, sill: 0, head: 7 },
        { at: 44, width: 3, sill: 0, head: 7 },
        { at: 55, width: 2.6, sill: 0, head: 7 },
      ],
    },
    {
      x: 32,
      z: 0.75,
      w: 0.7,
      d: 73.5,
      openings: [
        { at: 5, width: 3, sill: 0, head: 7 },
        { at: 18, width: 3, sill: 0, head: 7 },
        { at: 32, width: 10, sill: 0, head: 8 },
        { at: 49, width: 3, sill: 0, head: 7 },
        { at: 64, width: 6, sill: 0, head: 8 },
      ],
    },
    { x: 32.7, z: 15.7, w: 22.55, d: 0.7 },
    {
      x: 41.6,
      z: 16.4,
      w: 0.7,
      d: 10.1,
      openings: [{ at: 1.2, width: 3, sill: 0, head: 7 }],
    },
    {
      x: 32.7,
      z: 26.5,
      w: 22.55,
      d: 0.7,
      openings: [
        { at: 2, width: 3, sill: 0, head: 7 },
        { at: 14, width: 3, sill: 0, head: 7 },
      ],
    },
    {
      x: 32.7,
      z: 46.3,
      w: 22.55,
      d: 0.7,
      openings: [{ at: 1, width: 4, sill: 0, head: 7 }],
    },
    {
      x: 45.6,
      z: 47,
      w: 0.7,
      d: 14.6,
      openings: [{ at: 0.4, width: 2.6, sill: 0, head: 7 }],
    },
    {
      x: 32.7,
      z: 53.5,
      w: 12.9,
      d: 0.7,
      openings: [{ at: 8, width: 2.6, sill: 0, head: 7 }],
    },
    {
      x: 32.7,
      z: 61.6,
      w: 22.55,
      d: 0.7,
      openings: [{ at: 3, width: 5, sill: 0, head: 8 }],
    },
    {
      x: 0.75,
      z: 41,
      w: 22.85,
      d: 0.7,
      openings: [
        { at: 2, width: 4, sill: 0, head: 7 },
        { at: 14, width: 3, sill: 0, head: 7 },
      ],
    },
    {
      x: 8.9,
      z: 41.7,
      w: 0.7,
      d: 19.7,
      openings: [
        { at: 2, width: 2.6, sill: 0, head: 7 },
        { at: 13.5, width: 2.6, sill: 0, head: 7 },
      ],
    },
    {
      x: 9.6,
      z: 53.3,
      w: 14,
      d: 0.7,
      openings: [{ at: 0.4, width: 2.6, sill: 0, head: 7 }],
    },
    { x: 0.75, z: 67.9, w: 22.85, d: 0.7 },
    { x: 5.5, z: 68.6, w: 0.55, d: 5.7 },
    { x: 10.4, z: 68.6, w: 0.55, d: 5.7 },
    { x: 15.2, z: 68.6, w: 0.55, d: 5.7 },
    { x: 32.7, z: -8.2, w: 9.4, d: 0.7 },
    { x: 32.7, z: -8.2, w: 0.7, d: 8.2 },
    { x: 41.4, z: -8.2, w: 0.7, d: 8.2 },
    { x: 16.2, z: 75, w: 0.7, d: 17.2 },
    { x: 40.5, z: 78, w: 0.7, d: 14.2 },
    {
      x: 16.2,
      z: 91.7,
      w: 25,
      d: 0.75,
      openings: [{ at: 9.2, width: 6, sill: 0, head: 8 }],
    },
  ],
  floors: [
    { x: 0.5, z: -24.2, w: 27.2, d: 15.4, h: 0.08, y: -0.08, color: stone },
    { x: 0.75, z: 0.75, w: 22.85, d: 40.25, h: 0.08, y: -0.08, color: oak },
    { x: 24.3, z: 0.75, w: 7.7, d: 73.5, h: 0.08, y: -0.08, color: stone },
    { x: 32.7, z: 0.75, w: 22.55, d: 14.95, h: 0.08, y: -0.08, color: tile },
    { x: 32.7, z: 16.4, w: 9.5, d: 10.1, h: 0.08, y: -0.08, color: stone },
    { x: 42.3, z: 16.4, w: 12.95, d: 10.1, h: 0.08, y: -0.08, color: oak },
    { x: 32.7, z: 27.2, w: 22.55, d: 19.1, h: 0.08, y: -0.08, color: oak },
    { x: 32.7, z: 47, w: 12.9, d: 6.5, h: 0.08, y: -0.08, color: stone },
    { x: 32.7, z: 54.2, w: 12.9, d: 7.4, h: 0.08, y: -0.08, color: tile },
    { x: 46.3, z: 47, w: 8.95, d: 14.6, h: 0.08, y: -0.08, color: tile },
    { x: 32.7, z: 62.3, w: 22.55, d: 11.95, h: 0.08, y: -0.08, color: stone },
    { x: 0.75, z: 41.7, w: 8.15, d: 26.2, h: 0.08, y: -0.08, color: oak },
    { x: 9.6, z: 41.7, w: 14, d: 11.6, h: 0.08, y: -0.08, color: oak },
    { x: 9.6, z: 54, w: 14, d: 7.4, h: 0.08, y: -0.08, color: oak },
    { x: 24.3, z: 61.4, w: 7.7, d: 6.5, h: 0.08, y: -0.08, color: stone },
    { x: 0.75, z: 68.6, w: 4.75, d: 5.65, h: 0.08, y: -0.08, color: tile },
    { x: 6.05, z: 68.6, w: 4.35, d: 5.65, h: 0.08, y: -0.08, color: tile },
    { x: 10.95, z: 68.6, w: 4.25, d: 5.65, h: 0.08, y: -0.08, color: tile },
    { x: 16.7, z: 68.6, w: 6.9, d: 5.65, h: 0.08, y: -0.08, color: stone },
    { x: 16.9, z: 75.7, w: 23.6, d: 16, h: 0.08, y: -0.08, color: stone },
    { x: 32.7, z: -7.5, w: 8.7, d: 7.5, h: 0.08, y: -0.08, color: stone },
  ],
  blocks: [
    { x: 0, z: 0, w: 56, d: 75, h: 0.35, y: 10.5, color: "#efe6da" },
    { x: 16.2, z: 75, w: 25, d: 17.5, h: 0.35, y: 10.5, color: "#efe6da" },
    { x: 32.7, z: -8.2, w: 9.4, d: 8.2, h: 0.35, y: 10.5, color: "#efe6da" },
    { x: 0, z: 0, w: 56, d: 0.2, h: 2.2, y: 10.5, color: plaster },
    { x: 0, z: 0, w: 0.2, d: 75, h: 2.2, y: 10.5, color: plaster },
    { x: 55.8, z: 0, w: 0.2, d: 75, h: 2.2, y: 10.5, color: plaster },
    { x: 1.6, z: -22.6, w: 24.2, d: 12.2, h: 0.45, y: -0.35, color: water },
    { x: 4.2, z: 8.4, w: 12, d: 2.6, h: 3, y: 0, color: timber },
    { x: 3.2, z: 16, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 9.2, z: 16, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 15.4, z: 16, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 3.2, z: 22, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 9.2, z: 22, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 15.4, z: 22, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 6, z: 30, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 12.4, z: 30, w: 3.2, d: 3.2, h: 2.4, y: 0, color: timber },
    { x: 33.4, z: 1.1, w: 8, d: 2.2, h: 3, y: 0, color: timber },
    { x: 46, z: 1.1, w: 7.5, d: 2.2, h: 3, y: 0, color: timber },
    { x: 43.2, z: 18.2, w: 4.2, d: 2, h: 2.4, y: 0, color: timber },
    { x: 36, z: 32, w: 3.4, d: 3.4, h: 2.4, y: 0, color: timber },
    { x: 42, z: 32, w: 3.4, d: 3.4, h: 2.4, y: 0, color: timber },
    { x: 48, z: 32, w: 3.4, d: 3.4, h: 2.4, y: 0, color: timber },
    { x: 39, z: 38, w: 3.4, d: 3.4, h: 2.4, y: 0, color: timber },
    { x: 45.5, z: 38, w: 3.4, d: 3.4, h: 2.4, y: 0, color: timber },
    { x: 34, z: 55.2, w: 6, d: 1.6, h: 2.6, y: 0, color: "#f7f4ef" },
    { x: 47.2, z: 50, w: 6.4, d: 1.6, h: 2.6, y: 0, color: "#f7f4ef" },
    { x: 10.2, z: 42.4, w: 3.2, d: 6.4, h: 1.35, y: 0, color: linen },
    { x: 15.2, z: 42.4, w: 3.2, d: 6.4, h: 1.35, y: 0, color: linen },
    { x: 10.2, z: 42.1, w: 8.2, d: 0.28, h: 2.4, y: 0, color: timber },
    { x: 11.2, z: 55.2, w: 5, d: 6.2, h: 1.35, y: 0, color: linen },
    { x: 11.2, z: 54.9, w: 5, d: 0.28, h: 2.4, y: 0, color: timber },
    { x: 1.4, z: 44, w: 5.2, d: 2.2, h: 2.2, y: 0, color: sage },
    { x: 1.2, z: 70.2, w: 1.3, d: 1.6, h: 1.4, y: 0, color: "#f7f4ef" },
    { x: 6.4, z: 69.4, w: 3.4, d: 2.2, h: 2.2, y: 0, color: timber },
    { x: 11.3, z: 69.4, w: 3.4, d: 2.2, h: 2.2, y: 0, color: timber },
    { x: 33.2, z: -6.4, w: 4.6, d: 4.6, h: 8, y: 0, color: stone },
    { x: 20, z: 79, w: 12, d: 3.2, h: 3, y: 0, color: timber },
    { x: 18.2, z: 84.5, w: 2.4, d: 2.4, h: 2.2, y: 0, color: sage },
    { x: 32, z: 84.2, w: 2.2, d: 2.4, h: 2.2, y: 0, color: sage },
    { x: 41.2, z: 82, w: 1.3, d: 1.3, h: 3.4, y: 0, color: leaf },
  ],
  flights: [
    { x: 36.2, z: -6.6, w: 3.4, d: 5.6, steps: 8, y0: 0, y1: 5, color: stair },
    { x: 34.2, z: 63.2, w: 8, d: 9.2, steps: 12, y0: 0, y1: 5.2, color: stair },
    { x: 44.6, z: 63.2, w: 8, d: 9.2, steps: 12, y0: 5.2, y1: 10.5, color: stair },
  ],
  doors: [
    { hingeX: 32.7, hingeZ: 5.8, width: 3, height: 7, yaw: 0.8 },
    { hingeX: 23.6, hingeZ: 8.8, width: 3, height: 7, yaw: Math.PI - 0.8 },
    { hingeX: 24.3, hingeZ: 45.8, width: 2.6, height: 7, yaw: Math.PI + 0.6 },
    { hingeX: 9.6, hingeZ: 43.8, width: 2.6, height: 7, yaw: 0.7 },
    { hingeX: 19.4, hingeZ: 91.7, width: 3, height: 7, yaw: -0.6 },
    { hingeX: 22.4, hingeZ: 91.7, width: 3, height: 7, yaw: Math.PI + 0.6 },
  ],
  views: [
    { id: "outside", label: "Outside", position: [78, 52, 168], target: [28, 5, 34], roof: true },
    { id: "restaurant", label: "Restaurant", position: [16, 6, 30], target: [10, 3, 16], roof: false },
    { id: "bar", label: "Bar", position: [40, 6, 40], target: [48, 3, 34], roof: false },
    { id: "kitchen", label: "Kitchen", position: [42, 6, 12], target: [50, 3, 6], roof: false },
    { id: "reception", label: "Reception", position: [28, 6, 88], target: [28, 3, 80], roof: false },
    { id: "above", label: "Above", position: [46, 78, 130], target: [28, 0, 38], roof: false },
  ],
};

export const homes: HomePlan[] = [
  {
    slug: "plot-15x30",
    index: "01",
    title: "1 BHK",
    plot: "15′ × 30′",
    summary: "Bedroom, washroom, kitchen, lobby, drawing room, and a balcony. One floor, as drawn.",
    ceiling: 10,
    rooms: [
      { name: "Bedroom", size: "10′ × 10′", note: "100 sq ft, written" },
      { name: "Washroom", size: "3′-10½″ × 10′", note: "38.8 sq ft, written" },
      { name: "Kitchen", size: "5′ × 8′-4″", note: "41.7 sq ft, written" },
      { name: "Drawing room", size: "8′-3⁵⁄₁₆″ × 9′-5″", note: "77.9 sq ft, written" },
      { name: "Lobby", size: "about 8′-10″ × 8′-9″", note: "Area is not written on the sheet" },
      { name: "Balcony", size: "15′ wide", note: "The 15′ cota. Depth is taken from the lines past the 30′ wall" },
    ],
    measured: [
      "Plot cotas: 15′ wide and 30′ to the drawing-room front wall. Wall thickness 4½″, which also matches 15′ minus the 14′-3″ inside width.",
      "Room sizes above are the written cotas, not a stretch to fit.",
      "Doors are the 3′ gaps in the bedroom, washroom, and kitchen walls. The drawing-room doorway is the 3′ opening off the lobby.",
      "Windows are the two marked W: one in the drawing-room front wall (3′), one in the front wall of the side stair (3′-2″).",
      "The bedroom has no window on this sheet. The circles beside the bed are tables.",
    ],
    assumed: [
      "No section is drawn, so the floor-to-ceiling height is 10′, doors are 7′, and window sills are 2′-6″ with the head at 7′.",
      "No roof is drawn. The model uses a flat roof and parapet, which is the ordinary reading of a plan like this, and the studio’s plaster because the sheet names no materials.",
      "The green lines are a stair. Risers are 6″ and goings are the drawn 10″, dropping toward the balcony. The sheet gives neither.",
      "The lobby stair is one flight only. The upper floor is not on this sheet.",
      "No door is drawn into the side stair. Door swings, other than the washroom leaf which is drawn inside the room, are opened so the rooms can be seen.",
      "The sheet has no north arrow.",
    ],
    walls: [
      { x: 0, z: 0, w: 15, d: 0.375 },
      { x: 0, z: 0, w: 0.375, d: 19.46 },
      { x: 0, z: 19.46, w: 0.375, d: 13.79, y: -4, h: 14 },
      { x: 14.625, z: 0, w: 0.375, d: 30 },
      {
        x: 6.35,
        z: 29.628,
        w: 8.65,
        d: 0.375,
        openings: [{ at: 4.27, width: 3.01, sill: 2.5, head: 7, glass: true }],
      },
      {
        x: 0.375,
        z: 32.875,
        w: 5.6,
        d: 0.375,
        y: -4,
        h: 14,
        openings: [{ at: 1.2, width: 3.16, sill: -1.5, head: 2.5, glass: true }],
      },
      { x: 5.975, z: 20.21, w: 0.375, d: 2.3 },
      { x: 5.975, z: 22.5, w: 0.375, d: 10.75, y: -4, h: 14 },
      {
        x: 0.375,
        z: 10.373,
        w: 14.25,
        d: 0.375,
        openings: [
          { at: 6.125, width: 3, sill: 0, head: 7 },
          { at: 10.372, width: 3, sill: 0, head: 7 },
        ],
      },
      { x: 10.372, z: 0.375, w: 0.375, d: 9.998 },
      {
        x: 5.375,
        z: 10.748,
        w: 0.375,
        d: 8.338,
        openings: [{ at: 3.004, width: 3, sill: 0, head: 7 }],
      },
      { x: 0.375, z: 19.086, w: 5.6, d: 0.374 },
      { x: 9.373, z: 19.835, w: 5.252, d: 0.375 },
    ],
    floors: [
      { x: 0.375, z: 0.375, w: 9.997, d: 9.998, h: 0.08, y: -0.08, color: oak },
      { x: 10.747, z: 0.375, w: 3.878, d: 9.998, h: 0.08, y: -0.08, color: tile },
      { x: 0.375, z: 10.748, w: 5, d: 8.338, h: 0.08, y: -0.08, color: tile },
      { x: 5.75, z: 10.748, w: 8.875, d: 8.712, h: 0.08, y: -0.08, color: stone },
      { x: 6.35, z: 20.21, w: 8.275, d: 9.418, h: 0.08, y: -0.08, color: oak },
      { x: 0.375, z: 19.46, w: 5.6, d: 3.04, h: 0.08, y: -0.08, color: stone },
      { x: 0.375, z: 29.9, w: 5.6, d: 2.975, h: 0.08, y: -4.08, color: stone },
      { x: 6.35, z: 30, w: 8.65, d: 3.25, h: 0.12, y: -0.12, color: stone },
    ],
    blocks: [
      { x: 6.35, z: 19.75, w: 3.02, d: 0.4, h: 3, y: 7, color: plaster },
      { x: 0.2, z: 0.05, w: 14.6, d: 0.2, h: 3, y: 10, color: plaster },
      { x: 0.05, z: 0, w: 0.2, d: 33.2, h: 3, y: 10, color: plaster },
      { x: 14.8, z: 0, w: 0.2, d: 30, h: 3, y: 10, color: plaster },
      { x: 6.35, z: 29.8, w: 8.65, d: 0.2, h: 3, y: 10, color: plaster },
      { x: 0.2, z: 33.05, w: 6.15, d: 0.2, h: 3, y: 10, color: plaster },
      { x: 6.15, z: 30, w: 0.2, d: 3.25, h: 3, y: 10, color: plaster },
      { x: 0, z: 0, w: 15, d: 30, h: 0.35, y: 10, color: "#efe6da" },
      { x: 0, z: 30, w: 6.35, d: 3.25, h: 0.35, y: 10, color: "#efe6da" },
      { x: 6.55, z: 33.02, w: 8.2, d: 0.08, h: 3, y: 0, color: "#d5e6ee" },
      { x: 14.85, z: 30.15, w: 0.08, d: 2.95, h: 3, y: 0, color: "#d5e6ee" },
      { x: 6.55, z: 33.02, w: 8.2, d: 0.12, h: 0.15, y: 3, color: timber },
      { x: 14.85, z: 30.15, w: 0.12, d: 2.95, h: 0.15, y: 3, color: timber },
      { x: 2.9, z: 0.85, w: 5, d: 6.3, h: 1.35, y: 0, color: linen },
      { x: 2.9, z: 0.7, w: 5, d: 0.25, h: 2.6, y: 0, color: timber },
      { x: 0.85, z: 0.7, w: 1.5, d: 1.15, h: 1.4, y: 0, color: timber },
      { x: 8.4, z: 0.7, w: 1.5, d: 1.15, h: 1.4, y: 0, color: timber },
      { x: 0.5, z: 9.15, w: 5, d: 1.05, h: 4.2, y: 0, color: timber },
      { x: 11.15, z: 0.55, w: 3.15, d: 3.3, h: 0.15, y: 0.05, color: stone },
      { x: 13.45, z: 8.35, w: 0.9, d: 1.35, h: 1.4, y: 0, color: "#f7f4ef" },
      { x: 0.45, z: 11.0, w: 1.85, d: 5.55, h: 2.8, y: 0, color: timber },
      { x: 0.45, z: 11.05, w: 1.85, d: 1.7, h: 0.12, y: 2.8, color: ink },
      { x: 0.45, z: 13.1, w: 1.85, d: 2.15, h: 0.9, y: 2.7, color: "#f4f1ea" },
      { x: 0.45, z: 16.7, w: 1.85, d: 2, h: 2.8, y: 0, color: timber },
      { x: 7.15, z: 13.15, w: 2.15, d: 3.35, h: 2.45, y: 0, color: timber },
      { x: 6.7, z: 13.35, w: 0.45, d: 0.45, h: 1.5, y: 0, color: sage },
      { x: 8.3, z: 13.35, w: 0.45, d: 0.45, h: 1.5, y: 0, color: sage },
      { x: 6.7, z: 15.85, w: 0.45, d: 0.45, h: 1.5, y: 0, color: sage },
      { x: 8.3, z: 15.85, w: 0.45, d: 0.45, h: 1.5, y: 0, color: sage },
      { x: 9.5, z: 18.35, w: 5, d: 1.05, h: 0.2, y: 2.2, color: stair },
      { x: 6.7, z: 20.55, w: 1.7, d: 1.7, h: 2.6, y: 0, color: clay },
      { x: 7.15, z: 23.55, w: 1.25, d: 3, h: 2.4, y: 0, color: sage },
      { x: 10.05, z: 23.55, w: 1.45, d: 2.9, h: 1.15, y: 0, color: timber },
      { x: 12.45, z: 23.15, w: 1.7, d: 4, h: 2.4, y: 0, color: clay },
      { x: 8.9, z: 27.65, w: 3.3, d: 1.45, h: 2.4, y: 0, color: sage },
      { x: 12.55, z: 27.7, w: 1.35, d: 1.2, h: 1.4, y: 0, color: timber },
    ],
    flights: [
      { x: 12.15, z: 15.05, w: 2.35, d: 3.3, steps: 5, y0: 0, y1: 2.4, color: stair },
      { x: 0.55, z: 22.55, w: 2.35, d: 7.3, steps: 8, y0: 0, y1: -4, color: stair },
      { x: 3.25, z: 22.55, w: 2.35, d: 7.3, steps: 8, y0: 0, y1: -4, color: stair },
    ],
    doors: [
      { hingeX: 6.5, hingeZ: 10.56, width: 3, height: 7, yaw: 1.05 },
      { hingeX: 13.75, hingeZ: 10.56, width: 3, height: 7, yaw: Math.PI - 1.05 },
      { hingeX: 5.56, hingeZ: 16.75, width: 3, height: 7, yaw: -Math.PI / 2 - 1.05 },
      { hingeX: 6.35, hingeZ: 19.98, width: 3, height: 7, yaw: 1.05 },
    ],
    views: [
      { id: "outside", label: "Outside", position: [20, 22, 78], target: [7.5, 4, 16], roof: true },
      { id: "drawing", label: "Drawing room", position: [10.4, 5.3, 26.6], target: [11.2, 3.2, 23.2], roof: false },
      { id: "bedroom", label: "Bedroom", position: [5.6, 5.5, 7.8], target: [5.2, 2.8, 3.6], roof: false },
      { id: "kitchen", label: "Kitchen", position: [4.4, 5.5, 15.6], target: [2, 3, 14.4], roof: false },
      { id: "above", label: "Above", position: [7.5, 52, 16.6], target: [7.5, 0, 16], roof: false },
    ],
  },
  furnitureHome,
  threeBhkHome,
  hotelHome,
];

export function getHome(slug: string) {
  return homes.find((home) => home.slug === slug);
}
