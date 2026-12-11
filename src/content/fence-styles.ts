import type { StaticImageData } from "next/image";

import closeboard from "@/assets/images/styles/closeboard.jpg";
import concretePosts from "@/assets/images/styles/concrete-posts.jpg";
import contemporary from "@/assets/images/styles/contemporary.jpg";
import decorative from "@/assets/images/styles/decorative.jpg";
import gardenGates from "@/assets/images/styles/garden-gates.jpg";
import picket from "@/assets/images/styles/picket.jpg";
import woodenPanels from "@/assets/images/styles/wooden-panels.jpg";

export type FenceStyle = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
  /** Set to true once the owner confirms this style is available. */
  confirmed: boolean;
};

/**
 * Examples of fencing styles, not a confirmed product list. Delete any entry
 * the business does not offer, and mark the rest `confirmed: true`. The
 * "examples" note on the page goes once every entry is confirmed. An empty
 * list hides the gallery.
 */
export const fenceStyles: FenceStyle[] = [
  {
    id: "closeboard",
    title: "Closeboard fencing",
    description:
      "Vertical boards fixed close together on rails. Solid, private and a familiar sight in back gardens.",
    image: closeboard,
    alt: "Tall fence of vertical timber boards with a capping rail",
    confirmed: false,
  },
  {
    id: "wooden-panels",
    title: "Traditional wooden panels",
    description:
      "Ready-made timber panels fitted between posts, so a damaged panel can often be swapped on its own.",
    image: woodenPanels,
    alt: "Horizontal timber fence panels with shrubs growing against them",
    focus: "35% 50%",
    confirmed: false,
  },
  {
    id: "concrete-posts",
    title: "Concrete posts and gravel boards",
    description:
      "Timber panels slotted between concrete posts, with a gravel board keeping the wood clear of the soil.",
    image: concretePosts,
    alt: "Long run of timber panels set between concrete posts above concrete gravel boards",
    focus: "20% 50%",
    confirmed: false,
  },
  {
    id: "contemporary",
    title: "Contemporary fencing",
    description:
      "Horizontal boards and clean lines that sit well beside patios, decking and newer homes.",
    image: contemporary,
    alt: "New fence of horizontal timber boards turning a corner on a lawn",
    focus: "60% 50%",
    confirmed: false,
  },
  {
    id: "picket",
    title: "Picket fencing",
    description:
      "Low, open pales that mark out a front garden without closing it in.",
    image: picket,
    alt: "White picket gate beside a red brick garden wall",
    focus: "45% 60%",
    confirmed: false,
  },
  {
    id: "decorative",
    title: "Decorative boundaries",
    description:
      "Arched panels and trellis tops that let light through and give climbing plants something to hold.",
    image: decorative,
    alt: "Arched trellis-topped fence panels behind a planted garden border",
    focus: "45% 40%",
    confirmed: false,
  },
  {
    id: "garden-gates",
    title: "Garden gates",
    description:
      "A gate to suit the fence beside it, for a side path, garden or driveway.",
    image: gardenGates,
    alt: "Pair of wooden five-bar gates across a grass driveway",
    focus: "45% 70%",
    confirmed: false,
  },
];
