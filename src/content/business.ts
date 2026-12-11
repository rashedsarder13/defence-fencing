/**
 * Every fact about the business that appears on the site.
 * Add only details the owner has confirmed.
 */
export const business = {
  name: "Defence Fencing LTD",
  shortName: "Defence Fencing",
  phone: {
    display: "0115 795 3454",
    international: "+44 115 795 3454",
    e164: "+441157953454",
    href: "tel:+441157953454",
  },
  /** Update the score and the count together whenever they change on Google. */
  rating: { score: "5.0", outOf: 5, count: 5 },
  areas: { primary: "Nottingham", also: "Loughborough" },
  /** The business's own words, from its public listing. */
  statement:
    "At Defence Fencing, getting the job done and getting it done right is our priority. We are reliable, efficient, and take pride in our work.",
  links: {
    googleListing:
      "https://www.google.com/maps/search/?api=1&query=Defence+Fencing+LTD&query_place_id=ChIJI2lfTJlW3yMRmVWL6DYUQuo",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/#our-work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const strengths = [
  {
    title: "Reliable service",
    text: "We do what we’ve agreed to do, and you can pick up the phone and talk to us about it.",
  },
  {
    title: "Efficient work",
    text: "The job is planned around your garden, then we get on with it.",
  },
  {
    title: "Attention to workmanship",
    text: "Posts upright, rails level and panels sitting square from one end to the other.",
  },
  {
    title: "A flexible approach",
    text: "One broken panel or a whole boundary: tell us what you need and we’ll work from there.",
  },
  {
    title: "Pride in the finish",
    text: "A fence is something you look at every day, so how it looks at the end matters.",
  },
  {
    title: "Professional and friendly",
    text: "Straightforward conversation and respect for your home and garden.",
  },
] as const;

export const processSteps = [
  {
    title: "Initial enquiry",
    text: "Call us or send the form with a few details about the fencing you need.",
  },
  {
    title: "Discuss your project",
    text: "We talk through your property, what’s there now and the fence you have in mind.",
  },
  {
    title: "Get your quote",
    text: "We go over the proposed work and the quotation with you.",
  },
  {
    title: "Get the job done right",
    text: "We complete the agreed fencing work with attention to detail.",
  },
] as const;

export type Review = {
  quote: string;
  name: string;
  /** Link to the original, so anyone can check it. */
  url: string;
};

/**
 * Word-for-word reviews from the Google listing. Left empty because the review
 * text could not be verified when the site was built. Anything added here
 * appears in the reviews section; while empty, only the overall rating shows.
 */
export const verifiedReviews: Review[] = [];
