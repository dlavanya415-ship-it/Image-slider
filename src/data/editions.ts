import { CAROUSEL_CONFIG, SLIDES, type CarouselSlide } from './slides';

export type MultiCardSlide = CarouselSlide;

export const MULTI_CAROUSEL_CONFIG = CAROUSEL_CONFIG;
export const EDITION_SLIDES: MultiCardSlide[] = SLIDES;

/**
 * Structured dataset for the Material Assemblies & Field Notes multi-card carousel.
 */
export const MATERIAL_SLIDES: MultiCardSlide[] = [
  {
    id: 'assembly-charred-cedar',
    category: 'Timber & Glazing',
    imageUrl: '/src/assets/images/material_charred_cedar_1796564325506.jpg',
    alt: 'Macro view of dark charred yakisugi cedar timber siding joined by brushed bronze flashing in raking sunlight',
    title: 'Yakisugi Cedar & Brushed Bronze',
    subtitle: 'Kiln-charred cypress cladding detailed with ventilated bronze drip flashings to eliminate fastener staining.',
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
    category: 'Earth & Stone',
    imageUrl: '/src/assets/images/material_rammed_earth_1796564325558.jpg',
    alt: 'Layered ochre and sandstone rammed-earth wall meeting a dark honed basalt floor plinth in desert sunlight',
    title: 'Compacted Ochre Rammed Earth',
    subtitle: 'Pneumatically tamped desert aggregate lifts resting on a capillary-break basalt plinth for thermal stability.',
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
    category: 'Concrete & Light',
    imageUrl: '/src/assets/images/material_terrazzo_light_1796564326995.jpg',
    alt: 'Minimalist concrete museum gallery corridor with pale poured terrazzo floor and diagonal skylight sunbeams',
    title: 'Board-Formed Concrete & Terrazzo',
    subtitle: 'High-albedo river aggregate terrazzo tuned to bounce north-lit clerestory beams deep into gallery bays.',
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
    category: 'Timber & Glazing',
    imageUrl: '/src/assets/images/material_alpine_joinery_1796564327708.jpg',
    alt: 'Precision white oak corner window mullion framing misty Nordic evergreen trees in soft overcast light',
    title: 'White Oak Thermal Mullion',
    subtitle: 'Laminated quarter-sawn oak corner post concealing structural steel tension rods and triple-pane glazing.',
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
    category: 'Earth & Stone',
    imageUrl: '/src/assets/images/card_basalt_bathhouse_1796563792646.jpg',
    alt: 'Dark honed volcanic basalt walls and plunge pool lit by a narrow shaft of morning sunlight through steam',
    title: 'Honed Volcanic Basalt Masonry',
    subtitle: 'Dense interlocking stone blocks cut from quarry beds to resist continuous mineral steam and freeze cycles.',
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
    category: 'Concrete & Light',
    imageUrl: '/src/assets/images/card_limestone_library_1796563791420.jpg',
    alt: 'White oak library shelving bays and travertine reading table beneath a vaulted clerestory ceiling',
    title: 'Slatted White Oak Acoustic Bays',
    subtitle: 'Full-height book storage engineered as Helmholtz resonators to quiet double-height reading halls.',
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
