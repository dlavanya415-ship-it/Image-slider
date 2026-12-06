export interface MultiCardSlide {
  /** Unique identifier used for React keys and deep linking */
  id: string;
  /** High-resolution image URL or local asset path */
  imageUrl: string;
  /** Descriptive alt text for accessibility and fallback state */
  alt: string;
  /** Card heading */
  title: string;
  /** Short supporting description */
  description?: string;
  /** Optional category or edition label (rendered as clean unboxed typography) */
  badge?: string;
  /** Optional price or index value (rendered in tabular figures) */
  price?: string;
  /** Optional destination link or anchor */
  link?: string;
  /** Optional link button label */
  ctaLabel?: string;
  /** Optional extended metadata for the detail brief modal */
  location?: string;
  year?: string;
  notes?: string;
}

export const MULTI_CAROUSEL_CONFIG = {
  autoPlay: true,
  autoPlayIntervalMs: 4800,
  defaultStepMode: 'item' as 'item' | 'page',
  defaultLoop: true,
  /** Responsive cards per view */
  visibleCounts: {
    mobile: 1, // < 640px
    tablet: 2, // 640px - 1023px
    desktop: 3, // 1024px - 1279px
    wide: 4, // >= 1280px
  },
};

/**
 * Easy-to-edit multi-card carousel slides array.
 * Add, remove, or reorder entries here to update the slider.
 */
export const EDITION_SLIDES: MultiCardSlide[] = [
  {
    id: 'monograph-nordic-pavilion',
    imageUrl: '/src/assets/images/slide_nordic_pavilion_1796562228300.jpg',
    alt: 'Board-formed concrete and warm cedar coastal pavilion overlooking calm misty fjord waters at dawn',
    title: 'Lysefjord Coastal Pavilion',
    description: 'Board-formed concrete windbreak walls paired with oiled Nordic cedar soffits above tidal granite.',
    badge: 'Monograph 01',
    price: '$84',
    link: '#edition-nordic-pavilion',
    ctaLabel: 'View Study',
    location: 'Rogaland, Norway',
    year: '2026',
    notes:
      'Set directly above tidal granite ledges, this single-level pavilion pairs raw board-formed concrete windbreak walls with a deep cedar canopy that shelters triple-glazed sliding panels from North Sea squalls.',
  },
  {
    id: 'monograph-coastal-boathouse',
    imageUrl: '/src/assets/images/card_coastal_boathouse_1796563790499.jpg',
    alt: 'Weathered larch wood boathouse and cantilevered timber pier extending over a still Scandinavian lake at dusk',
    title: 'Värmland Larch Boathouse',
    description: 'Untreated heartwood larch siding and a cantilevered pier anchored into submerged glacial boulders.',
    badge: 'New Release',
    price: '$72',
    link: '#edition-coastal-boathouse',
    ctaLabel: 'View Study',
    location: 'Karlstad, Sweden',
    year: '2026',
    notes:
      'Constructed with mortised timber joinery and zero synthetic sealants, the boathouse silver-weathers naturally alongside a 14-meter pier framed in galvanized steel.',
  },
  {
    id: 'monograph-kyoto-courtyard',
    imageUrl: '/src/assets/images/slide_kyoto_courtyard_1796562229479.jpg',
    alt: 'Contemporary Japanese courtyard residence with charred cedar siding, raked gravel garden, and maple tree at golden hour',
    title: 'Higashiyama Cedar House',
    description: 'Inward-facing courtyard dwelling clad in yakisugi charred cedar around a basalt stepping path.',
    badge: 'Monograph 03',
    price: '$96',
    link: '#edition-kyoto-courtyard',
    ctaLabel: 'View Study',
    location: 'Kyoto, Japan',
    year: '2025',
    notes:
      'Clad in traditional yakisugi charred cedar, two L-shaped timber wings frame a micro-climate gravel garden while deep eaves regulate summer solar gain.',
  },
  {
    id: 'monograph-limestone-library',
    imageUrl: '/src/assets/images/card_limestone_library_1796563791420.jpg',
    alt: 'Quiet architectural library interior with floor-to-ceiling white oak shelving and solid travertine reading table',
    title: 'Aarhus Archive & Reading Room',
    description: 'Clerestory-lit private archive lined with white oak shelving and monolithic travertine tables.',
    badge: 'Print Edition',
    price: '$110',
    link: '#edition-limestone-library',
    ctaLabel: 'View Study',
    location: 'Aarhus, Denmark',
    year: '2025',
    notes:
      'Acoustic white oak bays absorb ambient sound beneath a vaulted plaster ceiling washed evenly by north-facing clerestory glazing.',
  },
  {
    id: 'monograph-alpine-observatory',
    imageUrl: '/src/assets/images/slide_alpine_observatory_1796562228543.jpg',
    alt: 'Cantilevered concrete and glass mountain shelter glowing warmly on a snowy alpine ridge at twilight',
    title: 'Bernese Ridge Refuge',
    description: 'Post-tensioned concrete core anchoring a triple-glazed alpine lookout at 2,640 meters elevation.',
    badge: 'Monograph 05',
    price: '$88',
    link: '#edition-alpine-observatory',
    ctaLabel: 'View Study',
    location: 'Valais, Switzerland',
    year: '2026',
    notes:
      'Engineered to withstand 180 km/h ridge winds, the post-tensioned core supports a lightweight steel-and-glass room heated by closed-loop geothermal exchange.',
  },
  {
    id: 'monograph-basalt-bathhouse',
    imageUrl: '/src/assets/images/card_basalt_bathhouse_1796563792646.jpg',
    alt: 'Minimalist thermal bathhouse sculpted from dark honed basalt stone with steam rising over a calm plunge pool',
    title: 'Reykjanes Basalt Thermal',
    description: 'Geothermal stone bathhouse carved from local volcanic basalt with narrow morning light slots.',
    badge: 'Limited Run',
    price: '$125',
    link: '#edition-basalt-bathhouse',
    ctaLabel: 'View Study',
    location: 'Grindavik, Iceland',
    year: '2026',
    notes:
      'Thick monolithic basalt slabs retain radiant geothermal warmth while a 30-centimeter roof slot casts a shifting blade of daylight across rising mineral steam.',
  },
  {
    id: 'monograph-desert-monolith',
    imageUrl: '/src/assets/images/slide_desert_monolith_1796562230327.jpg',
    alt: 'Rammed-earth desert courtyard villa with slatted timber pergola casting geometric shadows beside a reflecting pool',
    title: 'Sonoran Rammed-Earth Villa',
    description: 'Compacted ochre earth walls and slatted timber pergolas tuned for passive desert cooling.',
    badge: 'Monograph 07',
    price: '$92',
    link: '#edition-desert-monolith',
    ctaLabel: 'View Study',
    location: 'Tucson, Arizona',
    year: '2025',
    notes:
      'Compacted on-site from local aggregate, 50-centimeter walls delay daytime heat transfer by ten hours while a central reflecting basin cools cross-breezes.',
  },
  {
    id: 'monograph-atrium-gallery',
    imageUrl: '/src/assets/images/slide_atrium_gallery_1796562230183.jpg',
    alt: 'Sunlit concrete museum atrium with sweeping curved staircase and geometric sunbeams across terrazzo floor',
    title: 'Kunsthalle North Atrium',
    description: 'Daylit civic gallery anchored by a sculptural curved concrete stair and sawtooth skylights.',
    badge: 'Monograph 08',
    price: '$105',
    link: '#edition-atrium-gallery',
    ctaLabel: 'View Study',
    location: 'Basel, Switzerland',
    year: '2026',
    notes:
      'North-facing sawtooth trusses filter natural daylight evenly across honed terrazzo floors, guiding visitors up a sweeping cast-in-place concrete stair.',
  },
];

/**
 * Second structured dataset for the Material Assemblies & Field Notes multi-card carousel.
 */
export const MATERIAL_SLIDES: MultiCardSlide[] = [
  {
    id: 'assembly-charred-cedar',
    imageUrl: '/src/assets/images/material_charred_cedar_1796564325506.jpg',
    alt: 'Macro view of dark charred yakisugi cedar timber siding joined by brushed bronze flashing in raking sunlight',
    title: 'Yakisugi Cedar & Brushed Bronze',
    description: 'Kiln-charred cypress cladding detailed with ventilated bronze drip flashings to eliminate fastener staining.',
    badge: 'Timber Envelope',
    price: 'Spec 01',
    link: '#assembly-charred-cedar',
    ctaLabel: 'Inspect Detail',
    location: 'Kyoto Field Lab · 8-Year Test',
    year: '2026',
    notes:
      'Deep surface carbonization seals resin channels against fungal decay and UV graying. Paired with 3mm brushed silicon-bronze horizontal flashings, rainwater sheds cleanly off vertical joints without chemical sealants.',
  },
  {
    id: 'assembly-rammed-earth',
    imageUrl: '/src/assets/images/material_rammed_earth_1796564325558.jpg',
    alt: 'Layered ochre and sandstone rammed-earth wall meeting a dark honed basalt floor plinth in desert sunlight',
    title: 'Compacted Ochre Rammed Earth',
    description: 'Pneumatically tamped desert aggregate lifts resting on a capillary-break basalt plinth for thermal stability.',
    badge: 'Thermal Mass',
    price: 'Spec 02',
    link: '#assembly-rammed-earth',
    ctaLabel: 'Inspect Detail',
    location: 'Sonoran Desert · 500mm Wall',
    year: '2025',
    notes:
      'Graduated layers of screened alluvial sand, crushed granite, and 6% low-clinker pozzolanic binder deliver a 10.5-hour thermal flywheel effect, damping diurnal desert swings by up to 14°C indoors.',
  },
  {
    id: 'assembly-terrazzo-daylight',
    imageUrl: '/src/assets/images/material_terrazzo_light_1796564326995.jpg',
    alt: 'Minimalist concrete museum gallery corridor with pale poured terrazzo floor and diagonal skylight sunbeams',
    title: 'Board-Formed Concrete & Terrazzo',
    description: 'High-albedo river aggregate terrazzo tuned to bounce north-lit clerestory beams deep into gallery bays.',
    badge: 'Daylighting',
    price: 'Spec 03',
    link: '#assembly-terrazzo-daylight',
    ctaLabel: 'Inspect Detail',
    location: 'Basel Gallery · 380 Lux Avg',
    year: '2026',
    notes:
      'Poured over hydronic radiant tubing and ground to an 800-grit satin finish, the pale limestone aggregate floor acts as a passive light diffuser along 28-meter board-formed concrete walls.',
  },
  {
    id: 'assembly-alpine-joinery',
    imageUrl: '/src/assets/images/material_alpine_joinery_1796564327708.jpg',
    alt: 'Precision white oak corner window mullion framing misty Nordic evergreen trees in soft overcast light',
    title: 'White Oak Thermal Mullion',
    description: 'Laminated quarter-sawn oak corner post concealing structural steel tension rods and triple-pane glazing.',
    badge: 'Glazing Joinery',
    price: 'Spec 04',
    link: '#assembly-alpine-joinery',
    ctaLabel: 'Inspect Detail',
    location: 'Rogaland · Uw 0.68 W/m²K',
    year: '2026',
    notes:
      'Warm interior oak profiles eliminate cold-bridge condensation during sub-zero coastal storms while slim exterior anodized aluminum caps shield exposed edges from driving salt mist.',
  },
  {
    id: 'assembly-basalt-thermal',
    imageUrl: '/src/assets/images/card_basalt_bathhouse_1796563792646.jpg',
    alt: 'Dark honed volcanic basalt walls and plunge pool lit by a narrow shaft of morning sunlight through steam',
    title: 'Honed Volcanic Basalt Masonry',
    description: 'Dense interlocking stone blocks cut from quarry beds to resist continuous mineral steam and freeze cycles.',
    badge: 'Stone Masonry',
    price: 'Spec 05',
    link: '#assembly-basalt-thermal',
    ctaLabel: 'Inspect Detail',
    location: 'Reykjanes · High-Density Stone',
    year: '2026',
    notes:
      'Split-face exterior blocks transition to flamed slip-resistant walkways and honed interior walls, allowing geothermal condensation to sheet quietly back into perimeter floor channels.',
  },
  {
    id: 'assembly-oak-acoustics',
    imageUrl: '/src/assets/images/card_limestone_library_1796563791420.jpg',
    alt: 'White oak library shelving bays and travertine reading table beneath a vaulted clerestory ceiling',
    title: 'Slatted White Oak Acoustic Bays',
    description: 'Full-height book storage engineered as Helmholtz resonators to quiet double-height reading halls.',
    badge: 'Interior Acoustics',
    price: 'Spec 06',
    link: '#assembly-oak-acoustics',
    ctaLabel: 'Inspect Detail',
    location: 'Aarhus · RT60 0.48s',
    year: '2025',
    notes:
      'Micro-perforated timber backing panels behind irregular book bays absorb mid-frequency speech reverberation without visible ceiling baffles, preserving the uninterrupted lime-plaster vault.',
  },
];

