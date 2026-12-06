export interface CarouselSlide {
  /** Unique identifier used for React keys and deep links */
  id: string;
  /** High-resolution image path or URL */
  imageUrl: string;
  /** Descriptive alternative text for screen readers and fallback states */
  alt: string;
  /** Primary slide headline */
  title: string;
  /** Concise supporting description (1–2 lines) */
  subtitle: string;
  /** Optional destination URL or anchor for the slide action button */
  link?: string;
  /** Optional label for the slide CTA button (defaults to "Explore Project" if link is set) */
  ctaLabel?: string;
  /** Optional unboxed metadata displayed in the archive index */
  location?: string;
  year?: string;
  typology?: string;
  area?: string;
  notes?: string;
}

export const CAROUSEL_CONFIG = {
  autoPlay: true,
  autoPlayIntervalMs: 5500,
  defaultTransition: 'slide' as 'slide' | 'crossfade',
};

/**
 * Easy-to-edit slides array.
 * Add, reorder, or update slide objects here to customize the carousel.
 */
export const SLIDES: CarouselSlide[] = [
  {
    id: 'nordic-fjord-pavilion',
    imageUrl: '/src/assets/images/slide_nordic_pavilion_1796562228300.jpg',
    alt: 'Board-formed concrete and warm cedar coastal pavilion overlooking calm misty fjord waters at dawn',
    title: 'Lysefjord Timber & Concrete Pavilion',
    subtitle: 'Cantilevered coastal retreat anchored into coastal granite with oiled Nordic cedar soffits.',
    link: '#project-nordic-fjord-pavilion',
    ctaLabel: 'View Case Study',
    location: 'Rogaland, Norway',
    year: '2026',
    typology: 'Coastal Residence',
    area: '148 m²',
    notes:
      'Set directly above tidal granite ledges, this single-level pavilion pairs raw board-formed concrete windbreak walls with a deep cedar canopy that shelters triple-glazed sliding panels from North Sea squalls.',
  },
  {
    id: 'kyoto-cedar-courtyard',
    imageUrl: '/src/assets/images/slide_kyoto_courtyard_1796562229479.jpg',
    alt: 'Contemporary Japanese courtyard residence with charred cedar siding, raked gravel garden, and maple tree at golden hour',
    title: 'Higashiyama Charred Cedar House',
    subtitle: 'Quiet inward-facing courtyard home organized around basalt stepping stones and afternoon shadow.',
    link: '#project-kyoto-cedar-courtyard',
    ctaLabel: 'Explore Residence',
    location: 'Kyoto, Japan',
    year: '2025',
    typology: 'Urban Courtyard',
    area: '215 m²',
    notes:
      'Clad in traditional yakisugi charred cedar, two L-shaped timber wings frame a micro-climate gravel garden. Deep eaves regulate summer sun angles while sliding shoji screens open living quarters onto the engawa veranda.',
  },
  {
    id: 'alpine-ridge-observatory',
    imageUrl: '/src/assets/images/slide_alpine_observatory_1796562228543.jpg',
    alt: 'Cantilevered concrete and floor-to-ceiling glass mountain shelter glowing warmly on a snowy alpine ridge at twilight',
    title: 'Bernese Ridge Shelter',
    subtitle: 'High-altitude refuge projecting over glacial terrain with panoramic triple-glazed thermal framing.',
    link: '#project-alpine-ridge-observatory',
    ctaLabel: 'Inspect Structure',
    location: 'Valais, Switzerland',
    year: '2026',
    typology: 'Alpine Refuge',
    area: '112 m²',
    notes:
      'Engineered to withstand 180 km/h ridge winds at 2,640 meters elevation, the post-tensioned concrete core anchors a lightweight steel-and-glass viewing room heated by closed-loop geothermal exchange.',
  },
  {
    id: 'sonoran-rammed-earth',
    imageUrl: '/src/assets/images/slide_desert_monolith_1796562230327.jpg',
    alt: 'Rammed-earth desert courtyard villa with slatted timber pergola casting crisp shadows beside a reflecting pool',
    title: 'Sonoran Rammed-Earth Villa',
    subtitle: 'Thick pigmented earth walls and slatted timber pergolas tuned for passive desert cooling.',
    link: '#project-sonoran-rammed-earth',
    ctaLabel: 'Read Monograph',
    location: 'Tucson, Arizona',
    year: '2025',
    typology: 'Desert Villa',
    area: '340 m²',
    notes:
      'Compacted on-site from local desert aggregate, 50-centimeter monolithic walls delay daytime heat transfer by over ten hours while a central reflecting basin cools prevailing cross-breezes.',
  },
  {
    id: 'civic-atrium-gallery',
    imageUrl: '/src/assets/images/slide_atrium_gallery_1796562230183.jpg',
    alt: 'Sunlit concrete museum atrium with sweeping curved staircase and geometric sunbeams across terrazzo flooring',
    title: 'Kunsthalle North Atrium',
    subtitle: 'Daylit civic gallery carved around a sculptural cast-in-place staircase and sawtooth skylights.',
    link: '#project-civic-atrium-gallery',
    ctaLabel: 'View Exhibition Space',
    location: 'Basel, Switzerland',
    year: '2026',
    typology: 'Cultural Civic',
    area: '1,860 m²',
    notes:
      'North-facing sawtooth trusses filter natural daylight evenly across honed terrazzo floors, guiding visitors up a continuous sweeping concrete stair into upper-level sculpture halls.',
  },
];
