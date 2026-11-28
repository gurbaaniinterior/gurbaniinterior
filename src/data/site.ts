import { imageUrl } from './media';
export const categories = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Residential',
  'Commercial',
  'Office',
  'Architecture',
  'Landscape',
  '3D Designs',
];
export const projects = [
  {
    slug: 'the-quiet-residence',
    title: 'The quiet residence',
    category: 'Living Room',
    image: 0,
    description:
      'A study in soft daylight, generous proportions and the warmth of natural materials. This sample explores how a living room can bring everyday rituals together.',
    detail:
      'Low seating establishes a calm horizontal line. Timber, textured surfaces and a restrained palette give the room depth without visual clutter.',
  },
  {
    slug: 'warmth-in-balance',
    title: 'Warmth in balance',
    category: 'Residential',
    image: 1,
    description:
      'A sample interior direction shaped by warm neutrals, tactile finishes and space to breathe.',
    detail:
      'An open composition lets light move through the space. Material continuity connects individual corners into a considered whole.',
  },
  {
    slug: 'the-material-edit',
    title: 'The material edit',
    category: 'Residential',
    image: 2,
    description:
      'An exploration of useful spaces and quiet material contrasts. A sample mood for a considered home.',
    detail:
      'The relationship between surfaces, storage and circulation is the starting point for this conceptual direction.',
  },
  {
    slug: 'room-for-pause',
    title: 'Room for pause',
    category: 'Living Room',
    image: 3,
    description:
      'An intimate sample study of comfort, texture and restful light.',
    detail:
      'Soft transitions and a muted material language suggest a retreat from the pace of the day.',
  },
].map((p) => ({
  ...p,
  placeholder: true,
  status: 'Sample concept',
  images: [p.image, (p.image + 1) % 4],
}));
export type Project = (typeof projects)[number];
export const services = [
  {
    slug: 'residential-interiors',
    title: 'Residential interiors',
    text: 'Rooms that work together, with attention to layout, materials, light and everyday routines.',
  },
  {
    slug: 'architectural-design',
    title: 'Architectural design',
    text: 'A considered relationship between form, place and the people who use a building.',
  },
  {
    slug: 'commercial-interiors',
    title: 'Commercial interiors',
    text: 'Welcoming places with a clear purpose, from first impressions to the details of daily use.',
  },
  {
    slug: '3d-visualisation',
    title: '3D visualisation',
    text: 'Explore proportion, finishes and atmosphere before making decisions on site.',
  },
];
export const policies = [
  ['privacy-policy', 'Privacy Policy'],
  ['cookie-policy', 'Cookie Policy'],
  ['cookie-preferences', 'Cookie Preferences'],
  ['terms-and-conditions', 'Terms and Conditions'],
  ['disclaimer', 'Disclaimer'],
  [
    'copyright-and-intellectual-property',
    'Copyright and Intellectual Property',
  ],
  ['consultation-policy', 'Consultation Policy'],
  ['comment-guidelines', 'Comment Guidelines'],
  ['privacy-rights-and-grievances', 'Privacy Rights and Grievances'],
  ['accessibility-statement', 'Accessibility Statement'],
];
export const origin = 'http://localhost:4321'; // Local prototype only. Replace after domain approval.

// Add only rights-cleared video URLs and caption tracks after review. No remote embeds.
export const reelMedia: Record<
  string,
  { src?: string; poster: string; captions?: string; transcript: string }
> = Object.fromEntries(
  projects.map((p) => [
    p.slug,
    {
      poster: imageUrl(p.image),
      transcript: 'Poster-based sample preview. No video is attached.',
    },
  ]),
);
