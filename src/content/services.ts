import type { StaticImageData } from "next/image";

import clearance from "@/assets/images/services/garden-clearance.jpg";
import installation from "@/assets/images/services/fence-installation.jpg";
import boundaries from "@/assets/images/services/garden-boundaries.jpg";
import postsAndPanels from "@/assets/images/services/posts-and-panels.jpg";
import repairs from "@/assets/images/services/fence-repairs.jpg";
import replacement from "@/assets/images/services/fence-replacement.jpg";

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Wording of the link to the quote form. */
  enquire: string;
  image: StaticImageData;
  alt: string;
  /** Which part of the photo to keep when it is cropped. */
  focus?: string;
};

/**
 * The service catalogue. Add, remove or reorder entries here: the services
 * section, quote form, footer and search data all follow this list.
 */
export const services: Service[] = [
  {
    id: "fence-installation",
    title: "Fence Installation",
    description:
      "Professional fencing installation to improve privacy, security, and the appearance of your outdoor space.",
    enquire: "Ask about a new fence",
    image: installation,
    alt: "New timber fence and gate with trellis panels along the top, beside a planted border",
    focus: "40% 45%",
  },
  {
    id: "fence-replacement",
    title: "Fence Replacement",
    description:
      "Replace damaged, worn, or outdated fencing with a fresh, practical boundary solution.",
    enquire: "Ask about a replacement",
    image: replacement,
    alt: "Warm-toned timber fence with square posts and an arched gate in low sunlight",
    focus: "70% 40%",
  },
  {
    id: "fence-repairs",
    title: "Fence Repairs",
    description:
      "Restore damaged fencing and address common problems with panels, posts, and garden boundaries.",
    enquire: "Ask about a repair",
    image: repairs,
    alt: "Hands hammering a nail into the rail of a wooden fence",
  },
  {
    id: "garden-boundaries",
    title: "Garden Boundary Improvements",
    description:
      "Improve the appearance and functionality of your property’s outdoor boundaries.",
    enquire: "Ask about your boundary",
    image: boundaries,
    alt: "Square trellis fence with white hydrangeas growing in front of it",
    focus: "50% 45%",
  },
  {
    id: "posts-and-panels",
    title: "Fence Posts and Panels",
    description:
      "Quality-focused installation and replacement of fencing components.",
    enquire: "Ask about posts and panels",
    image: postsAndPanels,
    alt: "Close view of new timber fence boards fixed to a horizontal rail",
  },
  {
    id: "garden-clearance",
    title: "Garden Clearance and Preparation",
    description:
      "Prepare outdoor spaces for fencing improvements, including associated clearance work where required.",
    enquire: "Ask about clearance",
    image: clearance,
    alt: "Man cutting back a tall garden hedge with a powered trimmer",
    focus: "60% 35%",
  },
];

/** Choices in the quote form. */
export const enquiryOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: "not-sure", label: "Not sure yet" },
];
