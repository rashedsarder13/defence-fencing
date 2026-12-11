export type PhotoCredit = {
  /** Path inside src/assets/images. */
  file: string;
  title: string;
  author?: string;
  licence: "Pexels Licence" | "CC0 1.0" | "CC BY 2.0";
  url: string;
};

export const licenceUrls: Record<PhotoCredit["licence"], string> = {
  "Pexels Licence": "https://www.pexels.com/license/",
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};

/**
 * Sources of the illustrative photos, shown at /photo-credits. The CC BY photos
 * may only be used while their credit is on the site. Delete an entry when its
 * photo is replaced.
 */
export const photoCredits: PhotoCredit[] = [
  { file: "brand/hero.jpg and brand/hero-portrait.jpg", title: "Open timber gate and fence", licence: "Pexels Licence", url: "https://www.pexels.com/photo/922797/" },
  { file: "brand/workmanship.jpg", title: "Drilling a length of timber", licence: "Pexels Licence", url: "https://www.pexels.com/photo/6232443/" },
  { file: "brand/closing-garden.jpg", title: "Garden fence with irises and roses", licence: "Pexels Licence", url: "https://www.pexels.com/photo/38162601/" },
  { file: "services/fence-installation.jpg", title: "Cedar fence and gate", author: "Field Outdoor Spaces", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/7282451@N02/4193337974" },
  { file: "services/fence-replacement.jpg", title: "Wooden garden fence catching sunlight", author: "chris.rycroft", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/193316968@N06/51863603413" },
  { file: "services/fence-repairs.jpg", title: "Hammering a nail into a fence", licence: "Pexels Licence", url: "https://www.pexels.com/photo/8447781/" },
  { file: "services/garden-boundaries.jpg", title: "Lattice sideyard screen", author: "Field Outdoor Spaces", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/7282451@N02/5268059212" },
  { file: "services/posts-and-panels.jpg", title: "Fence background", author: "Nature Backgrounds", licence: "CC0 1.0", url: "https://stocksnap.io/photo/fence-background-WUDOJVTLB9" },
  { file: "services/garden-clearance.jpg", title: "Cutting a hedge with a trimmer", licence: "Pexels Licence", url: "https://www.pexels.com/photo/24595771/" },
  { file: "styles/closeboard.jpg", title: "Wooden Garden Fence", author: "David Hilowitz", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/12176869@N00/17083175030" },
  { file: "styles/wooden-panels.jpg", title: "House fence and garden plants", licence: "CC0 1.0", url: "https://www.rawpixel.com/image/3286878/free-photo-image-house-fence-garden-plant-wall-cc0" },
  { file: "styles/concrete-posts.jpg", title: "Precast Slotted Posts and Panel with Timber Inserts", author: "Armcon Precast", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/63067345@N06/8588641877" },
  { file: "styles/contemporary.jpg", title: "Private Cedar Fence", author: "neiko3", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/196046094@N06/52202405471" },
  { file: "styles/picket.jpg", title: "White gate beside a brick wall", licence: "Pexels Licence", url: "https://www.pexels.com/photo/9581523/" },
  { file: "styles/decorative.jpg", title: "Finished Precast Concrete Fence Post and Panel with Timber Inserts", author: "Armcon Precast", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/63067345@N06/8588642055" },
  { file: "styles/garden-gates.jpg", title: "Wooden gates across a drive", licence: "CC0 1.0", url: "https://www.rawpixel.com/image/6037373/photo-image-public-domain-tree-plant" },
  { file: "projects/new-installation.jpg", title: "New cedar fence (March 12, 2014)", author: "Sharon Hahn Darlin", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/41980486@N07/52664593946" },
  { file: "projects/garden-boundary.jpg", title: "Garden path beside a timber fence", licence: "Pexels Licence", url: "https://www.pexels.com/photo/36866669/" },
  { file: "projects/panels-before.jpg", title: "Fence vine", author: "Kelly Ishmael", licence: "CC0 1.0", url: "https://stocksnap.io/photo/fence-vine-TK9GYE7LLO" },
  { file: "projects/panels-after.jpg", title: "Wooden Garden Fence", author: "David Hilowitz", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/12176869@N00/16650491293" },
  { file: "projects/wooden-boundary.jpg", title: "Sharp wooden fence", licence: "CC0 1.0", url: "https://www.rawpixel.com/image/5902377/sharp-wooden-fence-free-public-domain-cc0-image" },
  { file: "projects/fence-posts.jpg", title: "Line of wooden fence posts", licence: "Pexels Licence", url: "https://www.pexels.com/photo/30498790/" },
];
