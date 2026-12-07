/**
 * Photography used on the site (Visual Experience Rework).
 * Every photo is from Unsplash, used under the Unsplash License (free to use, no permission needed).
 * Files are stored locally in public/images/photos. Credits are listed in docs/IMAGE_CREDITS.md.
 * Alt text describes what the photo shows. No photo shows a real AutoGlass Pro job or location.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const photos = {
  darkBlueCarGlass: {
    src: "/images/photos/dark-blue-car-glass.jpg",
    alt: "Windshield, side window and mirror of a dark blue car, with reflections in the glass",
    width: 2000,
    height: 3000,
  },
  darkWindshield: {
    src: "/images/photos/windshield-dark-suv.jpg",
    alt: "Front windshield and wipers of a dark vehicle against a dark background",
    width: 2000,
    height: 844,
  },
  chipDamage: {
    src: "/images/photos/windshield-chip-damage.jpg",
    alt: "Small chips and marks on the windshield of a yellow car",
    width: 2000,
    height: 1334,
  },
  sideGlass: {
    src: "/images/photos/side-glass-reflection.jpg",
    alt: "Close-up of a car's side windows and mirror at dusk",
    width: 2000,
    height: 1333,
  },
  urethaneTechnician: {
    src: "/images/photos/technician-urethane-bead.jpg",
    alt: "Technician running a bead of urethane along a windshield frame",
    width: 2000,
    height: 2667,
  },
  workshop: {
    src: "/images/photos/automotive-workshop.jpg",
    alt: "Bright automotive workshop with vehicles on service lifts",
    width: 2000,
    height: 1009,
  },
  desertRoad: {
    src: "/images/photos/arizona-desert-road.jpg",
    alt: "Straight desert road leading toward a mountain range",
    width: 2000,
    height: 1333,
  },
  rearWindow: {
    src: "/images/photos/rear-window-droplets.jpg",
    alt: "Black and white view of a car's rear window covered in water droplets",
    width: 2000,
    height: 1333,
  },
  crackedSideWindow: {
    src: "/images/photos/cracked-side-window.jpg",
    alt: "Cracked side window of an older car",
    width: 2000,
    height: 1500,
  },
  valleyAerial: {
    src: "/images/photos/phoenix-aerial.jpg",
    alt: "Aerial view of a desert city with mountains on the horizon",
    width: 2000,
    height: 1333,
  },
} as const satisfies Record<string, Photo>;

/** Hero photo of each top-level page. */
export const pagePhotos = {
  home: photos.darkBlueCarGlass,
  services: photos.workshop,
  serviceAreas: photos.desertRoad,
  about: photos.urethaneTechnician,
  insurance: photos.chipDamage,
} as const;

/** Photo of each homepage service category, in the order of `serviceCategories`. */
export const categoryPhotos: Record<string, Photo> = {
  Repair: photos.chipDamage,
  Replacement: photos.darkWindshield,
  Specialty: photos.sideGlass,
};

/** Photo of each service group on the Services Overview. */
export const serviceGroupPhotos = {
  repair: photos.chipDamage,
  replacement: photos.darkWindshield,
  specialty: photos.sideGlass,
} as const;

/** Hero photo of each service detail page, by slug. */
const servicePhotos: Record<string, Photo> = {
  "windshield-repair": photos.chipDamage,
  "windshield-replacement": photos.darkWindshield,
  "auto-glass-repair": photos.chipDamage,
  "auto-glass-replacement": photos.workshop,
  "car-window-replacement": photos.crackedSideWindow,
  "window-regulator-repair": photos.sideGlass,
  "rear-glass-replacement": photos.rearWindow,
  "side-window-replacement": photos.crackedSideWindow,
  "adas-calibration": photos.darkBlueCarGlass,
  "tesla-windshield-repair-replacement": photos.darkWindshield,
  "rv-windshield-repair-replacement": photos.desertRoad,
};

export function servicePhoto(slug: string): Photo {
  return servicePhotos[slug] ?? photos.darkWindshield;
}

/** Location pages share two regional photos. Neither shows the named city itself. */
export function locationPhoto(index: number): Photo {
  return index % 2 === 0 ? photos.valleyAerial : photos.desertRoad;
}
