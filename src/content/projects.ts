/**
 * Residential work published on the previous Aakaar Associates site.
 * Galleries exist for Moti Nagar and Starlight Apartments. Sainik Vihar and
 * Pitampura were published as single photographs.
 */
export const typologies = ["Residence", "Apartment"] as const;

export type Typology = (typeof typologies)[number];

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  typology: Typology;
  completed: string;
  summary: string;
  essay: [string, string];
  materialNote: string;
  featured: boolean;
  images: ProjectImage[];
};

const dlfRoom = (file: string, alt: string, caption: string): ProjectImage => ({
  src: `/projects/dlf/${file}.jpg`,
  alt,
  caption,
});

const starlightRoom = (file: string, alt: string, caption: string): ProjectImage => ({
  src: `/projects/starlight/${file}.jpg`,
  alt,
  caption,
});

export const projects: Project[] = [
  {
    slug: "dlf-moti-nagar",
    title: "DLF, Moti Nagar",
    location: "Moti Nagar, New Delhi",
    year: "2024",
    typology: "Residence",
    completed: "February 2024",
    summary: "A residence in Moti Nagar. Bedrooms built around timber and panelled walls, with the kitchen kept in daily use.",
    essay: [
      "The residence was completed in February 2024. Bedrooms are organised around the headwall: one in timber with a warm strip of light, another in white panels with narrow blue niches.",
      "Storage is built into the wall rather than added afterwards. The kitchen is a working room, with a long timber run under the window and the rest of the house opening off it.",
    ],
    materialNote: "Timber headwalls, white panelled storage, and a kitchen finished for daily use.",
    featured: true,
    images: [
      {
        src: "/projects/covers/dlf.jpg",
        alt: "A bedroom in Moti Nagar with a timber headwall and warm light above the bed",
        caption: "Bedroom with a timber headwall.",
      },
      dlfRoom("01", "A bedroom with a white panelled wall, a brown headboard, and narrow blue niches", "Bedroom with a white panelled wall."),
      dlfRoom("02", "A room in the Moti Nagar residence", "A room in the residence."),
      dlfRoom("03", "A room in the Moti Nagar residence", "A room in the residence."),
      dlfRoom("04", "A bedroom with a timber headwall, pale green panelling, and a wooden bed", "Bedroom in timber and pale green."),
      dlfRoom("05", "A room in the Moti Nagar residence", "A room in the residence."),
      dlfRoom("06", "A room in the Moti Nagar residence", "A room in the residence."),
      dlfRoom("07", "A kitchen with timber cabinets, a steel refrigerator, and a window over the counter", "The kitchen."),
      dlfRoom("08", "A room in the Moti Nagar residence", "A room in the residence."),
      dlfRoom("09", "A room in the Moti Nagar residence", "A room in the residence."),
    ],
  },
  {
    slug: "sainik-vihar",
    title: "Sainik Vihar",
    location: "Sainik Vihar, New Delhi",
    year: "2023",
    typology: "Residence",
    completed: "September 2023",
    summary: "A residence in Sainik Vihar. The dining room sits open to the kitchen, on a pale stone floor.",
    essay: [
      "Completed in September 2023. The dining table occupies the middle of a long room, with the kitchen visible beyond it and a run of storage along the left wall.",
      "The floor is a pale stone that carries light down the corridor. Mirrored panels and a fluted cabinet break the length of the wall without closing the room off.",
    ],
    materialNote: "Pale stone underfoot, grey upholstered chairs, and a kitchen left open to the table.",
    featured: true,
    images: [
      {
        src: "/projects/covers/sainik-vihar.jpg",
        alt: "A dining room open to the kitchen at Sainik Vihar, with a pale stone floor and grey chairs",
        caption: "Dining room, open to the kitchen.",
      },
    ],
  },
  {
    slug: "qd-pitampura",
    title: "QD, Pitampura",
    location: "Pitampura, New Delhi",
    year: "2023",
    typology: "Residence",
    completed: "June 2023",
    summary: "A living room in Pitampura. Cream seating, a carved screen, and dark timber shelving along one wall.",
    essay: [
      "Completed in June 2023. The living room is arranged as a loose square of sofas and two green chairs, under a ceiling washed with a continuous line of light.",
      "One wall carries a carved circular screen between fluted timber panels and open shelves. The floor is a polished stone that reflects the seating.",
    ],
    materialNote: "Cream upholstery, green chairs, a carved screen, and dark timber.",
    featured: true,
    images: [
      {
        src: "/projects/covers/qd-pitampura.jpg",
        alt: "A living room in Pitampura with cream sofas, green chairs, and a carved screen",
        caption: "Living room, with a carved screen.",
      },
    ],
  },
  {
    slug: "starlight-apartments",
    title: "Starlight Apartments",
    location: "New Delhi",
    year: "2023",
    typology: "Apartment",
    completed: "January 2023",
    summary: "An apartment interior. A living room lined in timber, a stone bathroom, and a dining room for a full table.",
    essay: [
      "Completed in January 2023. The living room is lined with fluted timber and open shelves, with cream seating and a brass lamp in the foreground.",
      "The bathroom uses black marble, a timber ledge, and a freestanding tub. A second bath is a stone vanity with a lit circular mirror. The dining room seats ten, with a warm wash of light on the far wall.",
    ],
    materialNote: "Fluted timber, cream upholstery, black marble, and a stone vanity.",
    featured: true,
    images: [
      {
        src: "/projects/covers/starlight.jpg",
        alt: "A living room with cream sofas, a brass lamp, and a wall of dark timber shelves",
        caption: "Living room, lined in timber.",
      },
      starlightRoom("01", "A freestanding white tub against black marble and a timber ledge", "Bathroom, with a freestanding tub."),
      starlightRoom("02", "A room in the Starlight apartment", "A room in the apartment."),
      starlightRoom("03", "A room in the Starlight apartment", "A room in the apartment."),
      starlightRoom("04", "A room in the Starlight apartment", "A room in the apartment."),
      starlightRoom("05", "A stone vanity with a vessel basin and a circular mirror ringed in light", "Vanity in stone."),
      starlightRoom("06", "A room in the Starlight apartment", "A room in the apartment."),
      starlightRoom("07", "A room in the Starlight apartment", "A room in the apartment."),
      starlightRoom("08", "A dining room with ten quilted chairs, gold curtains, and a pale stone table", "Dining room."),
      starlightRoom("09", "A room in the Starlight apartment", "A room in the apartment."),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
}
