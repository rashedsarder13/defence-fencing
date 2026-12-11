import type { StaticImageData } from "next/image";

import fencePosts from "@/assets/images/projects/fence-posts.jpg";
import gardenBoundary from "@/assets/images/projects/garden-boundary.jpg";
import newInstallation from "@/assets/images/projects/new-installation.jpg";
import panelsAfter from "@/assets/images/projects/panels-after.jpg";
import panelsBefore from "@/assets/images/projects/panels-before.jpg";
import woodenBoundary from "@/assets/images/projects/wooden-boundary.jpg";

export type Project = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
  /** Marks the two halves of a before-and-after pair. Keep them together. */
  stage?: "Before" | "After";
  /**
   * true = stock photo, labelled "Illustrative" wherever it appears.
   * Set to false only for photos of completed Defence Fencing work.
   */
  illustrative: boolean;
};

export const projects: Project[] = [
  {
    id: "new-installation",
    title: "New garden fence",
    description: "A new timber fence with a trellis top, following a corner plot.",
    image: newInstallation,
    alt: "New timber fence with a lattice top turning the corner of a garden under tall trees",
    focus: "60% 65%",
    illustrative: true,
  },
  {
    id: "garden-boundary",
    title: "Side path boundary",
    description:
      "A tall timber fence running the length of a paved side path to a gate.",
    image: gardenBoundary,
    alt: "Timber fence running alongside a paved garden path towards a wooden gate",
    focus: "50% 42%",
    illustrative: true,
  },
  {
    id: "panels-before",
    title: "Worn fence boards",
    description:
      "Gaps, weathered boards and ivy working its way through the fence.",
    image: panelsBefore,
    alt: "Weathered grey fence boards with gaps between them and ivy growing through",
    stage: "Before",
    illustrative: true,
  },
  {
    id: "panels-after",
    title: "Solid new boards",
    description: "Even boards and a capped top make a full, private boundary.",
    image: panelsAfter,
    alt: "Freshly finished timber fence with even vertical boards and a capped top",
    focus: "40% 50%",
    stage: "After",
    illustrative: true,
  },
  {
    id: "wooden-boundary",
    title: "Wooden boundary fencing",
    description: "Tall pointed timbers set tight together.",
    image: woodenBoundary,
    alt: "Row of tall pointed timber fence posts against a blue sky",
    illustrative: true,
  },
  {
    id: "fence-posts",
    title: "Fence posts",
    description: "A consistent line and height along the full run of posts.",
    image: fencePosts,
    alt: "Line of round timber fence posts curving away through long grass",
    illustrative: true,
  },
];
