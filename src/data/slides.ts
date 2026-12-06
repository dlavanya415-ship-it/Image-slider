export interface CarouselSlide {
  /** Unique identifier used for React keys and deep links */
  id: string;
  /** Category label used for filter tabs above the carousel */
  category: string;
  /** High-resolution image path or URL */
  imageUrl: string;
  /** Descriptive alternative text for screen readers and fallback states */
  alt: string;
  /** Primary slide headline */
  title: string;
  /** Concise supporting description (1–2 lines) */
  subtitle: string;
  /** Optional short description alias for card layouts */
  description?: string;
  /** Optional edition label rendered as clean unboxed typography */
  badge?: string;
  /** Optional price or specification value rendered in tabular numerals */
  price?: string;
  /** Optional destination URL or anchor for the slide action button */
  link?: string;
  /** Optional label for the slide CTA button */
  ctaLabel?: string;
  /** Optional unboxed metadata displayed in cards and lightbox */
  location?: string;
  year?: string;
  typology?: string;
  area?: string;
  notes?: string;
}

export const CAROUSEL_CONFIG = {
  autoPlay: true,
  autoPlayIntervalMs: 4800,
  defaultStepMode: 'item' as 'item' | 'page',
  defaultLoop: true,
  defaultTransition: 'slide' as 'slide' | 'crossfade',
  visibleCounts: {
    mobile: 1, // < 640px
    tablet: 2, // 640px - 1023px
    desktop: 3, // 1024px - 1279px
    wide: 4, // >= 1280px
  },
};

/**
 * Easy-to-edit slides array with category tags.
 * Add, reorder, or update slide objects here to customize the carousel and filter tabs.
 */
export const SLIDES: CarouselSlide[] = [
  {
    id: 'nordic-fjord-pavilion',
    category: 'Coastal & Water',
    imageUrl: '/src/assets/images/slide_nordic_pavilion_1796562228300.jpg',
    alt: 'Board-formed concrete and warm cedar coastal pavilion overlooking calm misty fjord waters at dawn',
    title: 'Lysefjord Coastal Pavilion',
    subtitle: 'Board-formed concrete windbreak walls paired with oiled Nordic cedar soffits above tidal granite.',
    description: 'Board-formed concrete windbreak walls paired with oiled Nordic cedar soffits above tidal granite.',
    badge: 'Monograph 01',
    price: '$84',
    link: '#edition-nordic-pavilion',
    ctaLabel: 'View Study',
    location: 'Rogaland, Norway',
    year: '2026',
    typology: 'Coastal Residence',
    area: '148 m²',
    notes:
      'Set directly above tidal granite ledges, this single-level pavilion pairs raw board-formed concrete windbreak walls with a deep cedar canopy that shelters triple-glazed sliding panels from North Sea squalls.',
  },
  {
    id: 'coastal-boathouse',
    category: 'Coastal & Water',
    imageUrl: '/src/assets/images/card_coastal_boathouse_1796563790499.jpg',
    alt: 'Weathered larch wood boathouse and cantilevered timber pier extending over a still Scandinavian lake at dusk',
    title: 'Värmland Larch Boathouse',
    subtitle: 'Untreated heartwood larch siding and a cantilevered pier anchored into submerged glacial boulders.',
    description: 'Untreated heartwood larch siding and a cantilevered pier anchored into submerged glacial boulders.',
    badge: 'New Release',
    price: '$72',
    link: '#edition-coastal-boathouse',
    ctaLabel: 'View Study',
    location: 'Karlstad, Sweden',
    year: '2026',
    typology: 'Lakefront Boathouse',
    area: '96 m²',
    notes:
      'Constructed with mortised timber joinery and zero synthetic sealants, the boathouse silver-weathers naturally alongside a 14-meter pier framed in galvanized steel.',
  },
  {
    id: 'kyoto-cedar-courtyard',
    category: 'Courtyard & Civic',
    imageUrl: '/src/assets/images/slide_kyoto_courtyard_1796562229479.jpg',
    alt: 'Contemporary Japanese courtyard residence with charred cedar siding, raked gravel garden, and maple tree at golden hour',
    title: 'Higashiyama Cedar House',
    subtitle: 'Inward-facing courtyard dwelling clad in yakisugi charred cedar around a basalt stepping path.',
    description: 'Inward-facing courtyard dwelling clad in yakisugi charred cedar around a basalt stepping path.',
    badge: 'Monograph 03',
    price: '$96',
    link: '#edition-kyoto-courtyard',
    ctaLabel: 'View Study',
    location: 'Kyoto, Japan',
    year: '2025',
    typology: 'Urban Courtyard',
    area: '215 m²',
    notes:
      'Clad in traditional yakisugi charred cedar, two L-shaped timber wings frame a micro-climate gravel garden. Deep eaves regulate summer sun angles while sliding shoji screens open living quarters onto the engawa veranda.',
  },
  {
    id: 'limestone-library',
    category: 'Courtyard & Civic',
    imageUrl: '/src/assets/images/card_limestone_library_1796563791420.jpg',
    alt: 'Quiet architectural library interior with floor-to-ceiling white oak shelving and solid travertine reading table',
    title: 'Aarhus Archive & Reading Room',
    subtitle: 'Clerestory-lit private archive lined with white oak shelving and monolithic travertine tables.',
    description: 'Clerestory-lit private archive lined with white oak shelving and monolithic travertine tables.',
    badge: 'Print Edition',
    price: '$110',
    link: '#edition-limestone-library',
    ctaLabel: 'View Study',
    location: 'Aarhus, Denmark',
    year: '2025',
    typology: 'Private Library',
    area: '280 m²',
    notes:
      'Acoustic white oak bays absorb ambient sound beneath a vaulted plaster ceiling washed evenly by north-facing clerestory glazing.',
  },
  {
    id: 'alpine-ridge-observatory',
    category: 'Alpine & Desert',
    imageUrl: '/src/assets/images/slide_alpine_observatory_1796562228543.jpg',
    alt: 'Cantilevered concrete and glass mountain shelter glowing warmly on a snowy alpine ridge at twilight',
    title: 'Bernese Ridge Refuge',
    subtitle: 'Post-tensioned concrete core anchoring a triple-glazed alpine lookout at 2,640 meters elevation.',
    description: 'Post-tensioned concrete core anchoring a triple-glazed alpine lookout at 2,640 meters elevation.',
    badge: 'Monograph 05',
    price: '$88',
    link: '#edition-alpine-observatory',
    ctaLabel: 'View Study',
    location: 'Valais, Switzerland',
    year: '2026',
    typology: 'Alpine Refuge',
    area: '112 m²',
    notes:
      'Engineered to withstand 180 km/h ridge winds at 2,640 meters elevation, the post-tensioned concrete core anchors a lightweight steel-and-glass viewing room heated by closed-loop geothermal exchange.',
  },
  {
    id: 'basalt-bathhouse',
    category: 'Coastal & Water',
    imageUrl: '/src/assets/images/card_basalt_bathhouse_1796563792646.jpg',
    alt: 'Minimalist thermal bathhouse sculpted from dark honed basalt stone with steam rising over a calm plunge pool',
    title: 'Reykjanes Basalt Thermal',
    subtitle: 'Geothermal stone bathhouse carved from local volcanic basalt with narrow morning light slots.',
    description: 'Geothermal stone bathhouse carved from local volcanic basalt with narrow morning light slots.',
    badge: 'Limited Run',
    price: '$125',
    link: '#edition-basalt-bathhouse',
    ctaLabel: 'View Study',
    location: 'Grindavik, Iceland',
    year: '2026',
    typology: 'Thermal Bathhouse',
    area: '420 m²',
    notes:
      'Thick monolithic basalt slabs retain radiant geothermal warmth while a 30-centimeter roof slot casts a shifting blade of daylight across rising mineral steam.',
  },
  {
    id: 'sonoran-rammed-earth',
    category: 'Alpine & Desert',
    imageUrl: '/src/assets/images/slide_desert_monolith_1796562230327.jpg',
    alt: 'Rammed-earth desert courtyard villa with slatted timber pergola casting geometric shadows beside a reflecting pool',
    title: 'Sonoran Rammed-Earth Villa',
    subtitle: 'Compacted ochre earth walls and slatted timber pergolas tuned for passive desert cooling.',
    description: 'Compacted ochre earth walls and slatted timber pergolas tuned for passive desert cooling.',
    badge: 'Monograph 07',
    price: '$92',
    link: '#edition-desert-monolith',
    ctaLabel: 'View Study',
    location: 'Tucson, Arizona',
    year: '2025',
    typology: 'Desert Villa',
    area: '340 m²',
    notes:
      'Compacted on-site from local desert aggregate, 50-centimeter monolithic walls delay daytime heat transfer by over ten hours while a central reflecting basin cools prevailing cross-breezes.',
  },
  {
    id: 'civic-atrium-gallery',
    category: 'Courtyard & Civic',
    imageUrl: '/src/assets/images/slide_atrium_gallery_1796562230183.jpg',
    alt: 'Sunlit concrete museum atrium with sweeping curved staircase and geometric sunbeams across terrazzo floor',
    title: 'Kunsthalle North Atrium',
    subtitle: 'Daylit civic gallery anchored by a sculptural curved concrete stair and sawtooth skylights.',
    description: 'Daylit civic gallery anchored by a sculptural curved concrete stair and sawtooth skylights.',
    badge: 'Monograph 08',
    price: '$105',
    link: '#edition-atrium-gallery',
    ctaLabel: 'View Study',
    location: 'Basel, Switzerland',
    year: '2026',
    typology: 'Cultural Civic',
    area: '1,860 m²',
    notes:
      'North-facing sawtooth trusses filter natural daylight evenly across honed terrazzo floors, guiding visitors up a continuous sweeping concrete stair into upper-level sculpture halls.',
  },
];
