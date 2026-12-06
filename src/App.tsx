import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  MultiCardCarousel,
  type MultiCarouselStepMode,
} from './components/MultiCardCarousel';
import { ProjectModal, type ProjectModalItem } from './components/ProjectModal';
import {
  EDITION_SLIDES,
  MATERIAL_SLIDES,
  MULTI_CAROUSEL_CONFIG,
} from './data/editions';

export default function App() {
  // Primary Monographs Multi-Card Carousel configuration
  const [stepMode, setStepMode] = useState<MultiCarouselStepMode>(
    MULTI_CAROUSEL_CONFIG.defaultStepMode
  );
  const [loopEnds, setLoopEnds] = useState<boolean>(MULTI_CAROUSEL_CONFIG.defaultLoop);
  const [desktopColumns, setDesktopColumns] = useState<3 | 4>(4);

  // Secondary Material Studies Multi-Card Carousel configuration
  const [materialStepMode, setMaterialStepMode] =
    useState<MultiCarouselStepMode>('page');

  // Detail brief modal state
  const [selectedBrief, setSelectedBrief] = useState<ProjectModalItem | null>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const editionsVisibleCounts = useMemo(
    () => ({
      mobile: 1,
      tablet: 2,
      desktop: 3,
      wide: desktopColumns,
    }),
    [desktopColumns]
  );

  const materialsVisibleCounts = useMemo(
    () => ({
      mobile: 1,
      tablet: 2,
      desktop: 3,
      wide: 3,
    }),
    []
  );

  const handleOpenBrief = (
    item: ProjectModalItem,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    setSelectedBrief(item);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setIsSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-zinc-900">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#fafafa]/90 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="font-display text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
          >
            Meridian Spatial
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#overview"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Overview
            </a>
            <a
              href="#editions"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Editions
            </a>
            <a
              href="#practice"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Practice
            </a>
            <a
              href="#field-notes"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Field Notes
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Request Dossier
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Split-Screen Editorial Hero Section */}
        <section
          id="overview"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <p className="text-xs font-medium text-zinc-500">
                  Architectural Practice · Zurich · Kyoto · Oslo
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold tracking-tight text-zinc-950 leading-[1.08]">
                  Architecture calibrated to terrain, timber, and light
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                  Meridian Spatial designs residential retreats, thermal bathhouses, and daylit
                  cultural halls across coastal, desert, and alpine geographies—documenting each
                  built work in measured archival monographs.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => scrollToSection('editions')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span>Browse Print Editions</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href="#practice"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-zinc-800 hover:text-zinc-950 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  Read Practice Methodology
                </a>
              </div>
            </div>

            {/* Right Dominant Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200/80">
                <img
                  src="/src/assets/images/slide_alpine_observatory_1796562228543.jpg"
                  alt="Cantilevered concrete and floor-to-ceiling glass alpine refuge glowing warmly on a snowy ridge at twilight"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                      Bernese Ridge Refuge
                    </p>
                    <p className="text-xs text-zinc-200 mt-0.5">
                      Valais, Switzerland · Elevation 2,640m · Completed 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative Proof Row Below Hero Split */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            <div className="py-5 pr-4 sm:px-5 first:pl-0">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 font-mono tabular-nums">
                18
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600">
                Completed residential and cultural commissions since 2014
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 font-mono tabular-nums">
                12 yrs
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600">
                Longitudinal timber and stone weathering field records
              </p>
            </div>
            <div className="py-5 pr-4 sm:px-5">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 font-mono tabular-nums">
                480+
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600">
                Measured solar azimuth and wind-load site surveys logged
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5 last:pr-0">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 font-mono tabular-nums">
                8
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600">
                Archival hardcover monographs and detail folios in print
              </p>
            </div>
          </div>
        </section>

        {/* Multi-Image Slider Section 1: Architectural Monographs (4 / 3 / 2 / 1 responsive cards) */}
        <section
          id="editions"
          className="border-t border-zinc-200/80 bg-white py-14 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-zinc-500">
                  Featured Collection · Print Monographs 01–08
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950">
                  Selected architectural works in print
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Each monograph pairs large-format seasonal photography with 1:50 structural
                  sections, material schedules, and energy balance data.
                </p>
              </div>

              {/* Interactive Multi-Carousel Behavior Controls */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div
                  role="group"
                  aria-label="Carousel step behavior"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200"
                >
                  <button
                    type="button"
                    onClick={() => setStepMode('item')}
                    aria-pressed={stepMode === 'item'}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      stepMode === 'item'
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    Step 1 Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setStepMode('page')}
                    aria-pressed={stepMode === 'page'}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      stepMode === 'page'
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    Step 1 Page
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Carousel end boundary behavior"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200"
                >
                  <button
                    type="button"
                    onClick={() => setLoopEnds(true)}
                    aria-pressed={loopEnds}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      loopEnds
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    Loop
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoopEnds(false)}
                    aria-pressed={!loopEnds}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      !loopEnds
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    Stop at Ends
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Desktop cards per view"
                  className="hidden xl:inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200"
                >
                  <button
                    type="button"
                    onClick={() => setDesktopColumns(3)}
                    aria-pressed={desktopColumns === 3}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      desktopColumns === 3
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    3 Columns
                  </button>
                  <button
                    type="button"
                    onClick={() => setDesktopColumns(4)}
                    aria-pressed={desktopColumns === 4}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      desktopColumns === 4
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    4 Columns
                  </button>
                </div>
              </div>
            </div>

            <MultiCardCarousel
              slides={EDITION_SLIDES}
              stepMode={stepMode}
              loop={loopEnds}
              autoPlay={MULTI_CAROUSEL_CONFIG.autoPlay}
              autoPlayIntervalMs={MULTI_CAROUSEL_CONFIG.autoPlayIntervalMs}
              visibleCounts={editionsVisibleCounts}
              onCardAction={handleOpenBrief}
              ariaLabel="Architectural monograph editions multi-card carousel"
            />
          </div>
        </section>

        {/* Studio Practice Feature Blocks & Attributable Endorsement */}
        <section id="practice" className="border-t border-zinc-200/80 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-zinc-500">Practice & Methodology</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  Built for permanence across exposed landscapes
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Every commission begins with a twelve-month microclimate study—mapping solar
                  azimuth, prevailing wind loads, and local aggregate supply before drawing a
                  structural grid.
                </p>
              </div>

              <figure className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
                <blockquote className="text-sm text-zinc-700 leading-relaxed">
                  “Before our Kunsthalle daylighting retrofit, afternoon glare pushed gallery
                  luminance 42% above archival limits. Meridian’s sawtooth truss study stabilized
                  seasonal lux levels across every hall without mechanical louvers.”
                </blockquote>
                <figcaption className="pt-3 border-t border-zinc-100 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-900">Dr. Henrik Lindholm</span>
                  <span aria-hidden="true"> · </span>
                  <span>Chief Curator, Kunsthalle Basel North</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-b border-zinc-200 self-start">
              <div className="py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-950">
                    01. Site-Specific Structural Anchoring
                  </h3>
                  <p className="text-xs text-zinc-500">Geotechnical & Wind Engineering</p>
                </div>
                <p className="text-sm text-zinc-600 sm:max-w-md leading-relaxed">
                  Cantilevered post-tensioned slabs and drilled micropile foundations preserve
                  coastal granite ledges and fragile alpine ridgelines without broad excavation.
                </p>
              </div>

              <div className="py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-950">
                    02. Uncoated Weathering Envelopes
                  </h3>
                  <p className="text-xs text-zinc-500">Timber, Earth & Stone Assemblies</p>
                </div>
                <p className="text-sm text-zinc-600 sm:max-w-md leading-relaxed">
                  Kiln-charred yakisugi cedar, compacted desert earth, and split volcanic basalt
                  develop natural protective patinas without synthetic paints or re-sealing cycles.
                </p>
              </div>

              <div className="py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-950">
                    03. Passive Thermal & Daylight Mass
                  </h3>
                  <p className="text-xs text-zinc-500">40–65% Lower Conditioning Load</p>
                </div>
                <p className="text-sm text-zinc-600 sm:max-w-md leading-relaxed">
                  Deep cedar soffit overhangs, high-mass earth walls, and north-facing clerestory
                  skylights moderate seasonal temperature swings naturally across hemispheres.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Image Slider Section 2: Material Assemblies & Field Studies (3 / 2 / 1 responsive cards) */}
        <section
          id="field-notes"
          className="border-t border-zinc-200/80 bg-white py-14 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-zinc-500">
                  Material Research · Envelope & Joinery Details
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950">
                  Material assemblies tested in the field
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Full-scale wall mockups, thermal glazing mullions, and acoustic timber bays
                  monitored across multiple winters prior to specification.
                </p>
              </div>

              <div
                role="group"
                aria-label="Material carousel step behavior"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200 self-start sm:self-auto shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setMaterialStepMode('item')}
                  aria-pressed={materialStepMode === 'item'}
                  className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    materialStepMode === 'item'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Step 1 Card
                </button>
                <button
                  type="button"
                  onClick={() => setMaterialStepMode('page')}
                  aria-pressed={materialStepMode === 'page'}
                  className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    materialStepMode === 'page'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  Step 1 Page
                </button>
              </div>
            </div>

            <MultiCardCarousel
              slides={MATERIAL_SLIDES}
              stepMode={materialStepMode}
              loop={true}
              autoPlay={true}
              autoPlayIntervalMs={5800}
              visibleCounts={materialsVisibleCounts}
              onCardAction={handleOpenBrief}
              ariaLabel="Material assemblies and spatial field studies carousel"
            />
          </div>
        </section>

        {/* Minimalist Monograph & Consultation Form */}
        <section id="contact" className="border-t border-zinc-200/80 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-500">Commissions & Print Orders</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  Request a print dossier or studio consultation
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Order archival hardcover monographs, request specification sheets, or schedule a
                  preliminary site feasibility review with our directors.
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 text-xs text-zinc-600">
                <div>
                  <p className="font-semibold text-zinc-900">Zurich Studio</p>
                  <p>Talstrasse 82, 8001 Zürich · Mon–Fri, 09:00–18:00 CET</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-900">Kyoto Atelier</p>
                  <p>Nakagyo Ward, Kyoto 604-8006 · By appointment</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-900">Oslo Workshop</p>
                  <p>Akershusstranda 21, 0150 Oslo · Coastal structural lab</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
                {isSubmitted ? (
                  <div role="status" className="flex items-start gap-4">
                    <CheckCircle2
                      className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-zinc-950">
                        Inquiry received
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">
                        Thank you, {name}. Our studio coordinator will send dossier details and
                        availability to {email} within two business days.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="mt-2 inline-flex items-center min-h-[36px] text-xs font-medium text-zinc-900 underline underline-offset-4 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                    {formError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="inquiry-name"
                          className="block text-sm font-medium text-zinc-800"
                        >
                          Full name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Claire Lindqvist"
                          required
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-zinc-800"
                        >
                          Email address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="claire@studio-example.com"
                          required
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-zinc-800"
                      >
                        Project or monograph inquiry
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share site location, architectural typology, or specific monograph edition numbers..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                      />
                    </div>

                    <button
                      type="submit"
                      className="min-h-[44px] px-6 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Structured Multi-Column Editorial Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-zinc-200/80">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-display text-base font-semibold text-zinc-950">
                Meridian Spatial
              </p>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
                Independent architectural practice and monograph publisher dedicated to climate-tuned
                timber, stone, and concrete structures.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold text-zinc-900">Sections</p>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <a href="#overview" className="hover:text-zinc-950 transition-colors">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#editions" className="hover:text-zinc-950 transition-colors">
                    Print Editions
                  </a>
                </li>
                <li>
                  <a href="#practice" className="hover:text-zinc-950 transition-colors">
                    Practice
                  </a>
                </li>
                <li>
                  <a href="#field-notes" className="hover:text-zinc-950 transition-colors">
                    Field Notes
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold text-zinc-900">Featured Monographs</p>
              <ul className="space-y-2 text-sm text-zinc-600">
                {EDITION_SLIDES.slice(0, 4).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      onClick={(e) => handleOpenBrief(item, e)}
                      className="hover:text-zinc-950 transition-colors"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold text-zinc-900">Studios</p>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>Zurich, CH</li>
                <li>Kyoto, JP</li>
                <li>Oslo, NO</li>
                <li>
                  <a href="#contact" className="hover:text-zinc-950 transition-colors">
                    Contact Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© 2026 Meridian Spatial Architecture. All rights reserved.</p>
            <p>Archival Print Editions · ISSN 2813-4092</p>
          </div>
        </div>
      </footer>

      <ProjectModal slide={selectedBrief} onClose={() => setSelectedBrief(null)} />
    </div>
  );
}
