import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, RevealBlock } from '../ui/MaskReveal';

type RouteId = 'san-antero' | 'playa-bolivar' | 'playa-blanca' | 'covenas';

export function LocationSection() {
  const { t, lang } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [highlightedRoute, setHighlightedRoute] = useState<RouteId | null>(null);
  const [inViewport, setInViewport] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Only animate SVG route pulses when the Location section is actually in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { rootMargin: '120px 0px', threshold: 0.02 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const svg = svgRef.current;
    if (reducedMotion || !svg || !section) return;

    const ctx = gsap.context(() => {
      const rings = svg.querySelectorAll<SVGCircleElement>('[data-svg-ring]');
      const paths = svg.querySelectorAll<SVGPathElement>('[data-svg-route]');
      const nodes = svg.querySelectorAll<SVGGElement>('[data-svg-node]');

      rings.forEach((circle) => {
        const len = circle.getTotalLength();
        gsap.set(circle, { strokeDasharray: len, strokeDashoffset: len });
      });

      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(nodes, { opacity: 0, scale: 0.78, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svg,
          start: 'top 78%',
          once: true,
        },
      });

      tl.to(rings, {
        strokeDashoffset: 0,
        duration: 1.35,
        stagger: 0.18,
        ease: EASES.InOut,
      })
        .to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: 0.16,
            ease: EASES.Out,
          },
          0.35
        )
        .to(
          nodes,
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: EASES.Out,
          },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const isRouteEmphasized = (id: RouteId) =>
    highlightedRoute === null || highlightedRoute === id;

  const parkLabel = lang === 'es' ? 'PARQUE DE SAN ANTERO' : 'SAN ANTERO MAIN PARK';
  const seaLabel =
    lang === 'es'
      ? 'MAR CARIBE · GOLFO DE MORROSQUILLO'
      : 'CARIBBEAN SEA · GULF OF MORROSQUILLO';
  const clubSubLabel = lang === 'es' ? 'CLUB CAMPESTRE Y DE PLAYA' : 'COUNTRY & BEACH CLUB';
  const distLabel = lang === 'es' ? '2,5 KM · RUTA 90' : '2.5 KM · ROUTE 90';
  const northSubLabel = lang === 'es' ? 'RUTA NORTE · ~10 MIN' : 'NORTH ROUTE · ~10 MIN';

  return (
    <section
      ref={sectionRef}
      data-chapter-index="5"
      data-telemetry="light"
      className="relative overflow-clip bg-[#4A3C35] px-4 py-24 text-[#DBD6CC] sm:px-8 sm:py-32 lg:pl-24 lg:pr-14"
    >
      {/* Subtle Coastal SW Daphne Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_38%_58%,rgba(130,148,164,0.22)_0%,rgba(74,60,53,0)_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Heading */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
              {t.vista.location.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.location.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#DBD6CC]"
              lineClassName="last:italic last:text-[#DBD6CC]/82"
            />
          </div>

          <RevealBlock delay={0.12} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#DBD6CC]/80 sm:text-[15px]">
              {t.vista.location.lead}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 border border-[#8294A4]/60 bg-[#8294A4]/16 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DBD6CC]">
              <Navigation className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
              <span>{t.vista.location.distanceBadge}</span>
            </div>
          </RevealBlock>
        </div>

        {/* Pure Stylized Architectural Cartography SVG — Zero expensive feGaussianBlur filter */}
        <div className="relative overflow-hidden border border-[#9EA3A6]/24 bg-[#4A3C35] shadow-[0_32px_80px_rgba(74,60,53,0.5)]">
          <div className="relative aspect-[16/9] w-full">
            <svg
              ref={svgRef}
              viewBox="0 0 1600 900"
              className="h-full w-full"
              role="img"
              aria-label={t.vista.location.ringsLabel}
            >
              <defs>
                <linearGradient id="route-covenas-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8294A4" />
                  <stop offset="100%" stopColor="#DBD6CC" />
                </linearGradient>
                <pattern id="sw-topo-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path
                    d="M 80 0 L 0 0 0 80"
                    fill="none"
                    stroke="#DBD6CC"
                    strokeOpacity="0.045"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              {/* Base Dark Cove Canvas + Subtle Coastal Daphne Sea Tint */}
              <rect x="0" y="0" width="1600" height="900" fill="#4A3C35" />
              <rect x="0" y="0" width="1600" height="440" fill="#8294A4" fillOpacity="0.16" />

              {/* Bathymetric Sea Contours */}
              <g fill="none" stroke="#9EA3A6" strokeOpacity="0.14" strokeWidth="1">
                <path d="M 0 385 Q 200 345 360 220 Q 520 120 640 42 Q 775 110 960 150 T 1600 225" />
                <path d="M 0 335 Q 210 290 365 165 Q 525 70 640 16 Q 795 75 985 115 T 1600 180" />
              </g>

              {/* San Antero Peninsula Landmass Silhouette rising to Punta Bolívar in the North */}
              <path
                d="M 0 430 Q 155 405 265 320 Q 325 268 430 226 Q 535 182 588 114 Q 638 64 694 112 Q 765 182 920 202 Q 1125 196 1345 205 Q 1475 218 1600 268 L 1600 900 L 0 900 Z"
                fill="#4A3C35"
              />
              <path
                d="M 0 430 Q 155 405 265 320 Q 325 268 430 226 Q 535 182 588 114 Q 638 64 694 112 Q 765 182 920 202 Q 1125 196 1345 205 Q 1475 218 1600 268 L 1600 900 L 0 900 Z"
                fill="#8A8074"
                fillOpacity="0.18"
                stroke="#DBD6CC"
                strokeOpacity="0.34"
                strokeWidth="1.6"
              />

              {/* Architectural Grid Overlay */}
              <rect x="0" y="0" width="1600" height="900" fill="url(#sw-topo-grid)" />

              {/* Topographic Land Contours */}
              <g fill="none" stroke="#9EA3A6" strokeOpacity="0.12" strokeWidth="1">
                <path d="M 45 555 Q 280 510 520 585 T 1060 605 T 1560 510" />
                <path d="M 110 700 Q 410 650 720 730 T 1340 705 T 1600 645" />
                <path d="M 275 885 Q 480 810 790 845 T 1410 800" />
                <path d="M 555 215 Q 690 310 890 385 T 1390 465" />
              </g>

              {/* Main Coastal Corridor Highway (Ruta 90) */}
              <path
                d="M 182 900 Q 355 780 515 655 Q 685 520 885 395 Q 1100 260 1345 205 Q 1480 200 1600 245"
                fill="none"
                stroke="#9EA3A6"
                strokeOpacity="0.28"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 182 900 Q 355 780 515 655 Q 685 520 885 395 Q 1100 260 1345 205 Q 1480 200 1600 245"
                fill="none"
                stroke="#DBD6CC"
                strokeOpacity="0.48"
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />

              {/* Sea Watermark */}
              <text
                x="68"
                y="62"
                fill="#DBD6CC"
                fillOpacity="0.4"
                fontSize="11"
                fontWeight="600"
                letterSpacing="4"
              >
                {seaLabel}
              </text>

              {/* Concentric Connectivity Time Rings centered on El Doral (630, 565) */}
              <g fill="none">
                <circle
                  data-svg-ring
                  cx="630"
                  cy="565"
                  r="105"
                  stroke="#DBD6CC"
                  strokeOpacity="0.48"
                  strokeWidth="1.4"
                />
                <circle
                  data-svg-ring
                  cx="630"
                  cy="565"
                  r="208"
                  stroke="#9EA3A6"
                  strokeOpacity="0.38"
                  strokeWidth="1.25"
                />
                <circle
                  data-svg-ring
                  cx="630"
                  cy="565"
                  r="312"
                  stroke="#9EA3A6"
                  strokeOpacity="0.26"
                  strokeWidth="1.2"
                />
              </g>

              {/* Ring Time Badges */}
              <g data-svg-node className="font-[var(--font-sans)]">
                <rect
                  x="676"
                  y="646"
                  width="66"
                  height="24"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.95"
                  stroke="#9EA3A6"
                  strokeOpacity="0.45"
                />
                <text
                  x="709"
                  y="662"
                  textAnchor="middle"
                  fill="#DBD6CC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  5 MIN
                </text>

                <rect
                  x="760"
                  y="726"
                  width="76"
                  height="24"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.95"
                  stroke="#9EA3A6"
                  strokeOpacity="0.45"
                />
                <text
                  x="798"
                  y="742"
                  textAnchor="middle"
                  fill="#DBD6CC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  10 MIN
                </text>

                <rect
                  x="892"
                  y="622"
                  width="76"
                  height="24"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.95"
                  stroke="#9EA3A6"
                  strokeOpacity="0.45"
                />
                <text
                  x="930"
                  y="638"
                  textAnchor="middle"
                  fill="#DBD6CC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  15 MIN
                </text>
              </g>

              {/* Lightweight Dual-Stroke Halo Underlays (replaces expensive feGaussianBlur) */}
              <g fill="none" strokeLinecap="round" opacity="0.22">
                <path d="M 630 565 C 620 415 650 255 640 108" stroke="#8294A4" strokeWidth="8" />
                <path d="M 630 565 Q 485 385 315 278" stroke="#DBD6CC" strokeWidth="7" />
                <path d="M 630 565 C 885 495 1145 345 1345 205" stroke="#8294A4" strokeWidth="7" />
                <path d="M 630 565 Q 485 685 355 805 L 255 742" stroke="#8A8074" strokeWidth="7" />
              </g>

              {/* NORTH ROUTE: El Doral -> Playa Bolívar / Punta Bolívar */}
              <path
                id="path-playa-bolivar"
                data-svg-route
                d="M 630 565 C 620 415 650 255 640 108"
                fill="none"
                stroke="#8294A4"
                strokeWidth={highlightedRoute === 'playa-bolivar' ? 3.8 : 2.8}
                strokeOpacity={isRouteEmphasized('playa-bolivar') ? 1 : 0.25}
                strokeLinecap="round"
              />

              {/* NORTHWEST ROUTE: El Doral -> Playa Blanca (10 min) */}
              <path
                id="path-playa-blanca"
                data-svg-route
                d="M 630 565 Q 485 385 315 278"
                fill="none"
                stroke="#DBD6CC"
                strokeWidth={highlightedRoute === 'playa-blanca' ? 3.4 : 2.3}
                strokeOpacity={isRouteEmphasized('playa-blanca') ? 0.96 : 0.25}
                strokeLinecap="round"
              />

              {/* NORTHEAST ROUTE: El Doral -> Coveñas (15 min) */}
              <path
                id="path-covenas"
                data-svg-route
                d="M 630 565 C 885 495 1145 345 1345 205"
                fill="none"
                stroke="url(#route-covenas-grad)"
                strokeWidth={highlightedRoute === 'covenas' ? 3.4 : 2.3}
                strokeOpacity={isRouteEmphasized('covenas') ? 0.96 : 0.25}
                strokeLinecap="round"
              />

              {/* SOUTHWEST ROUTE: El Doral -> San Antero Main Park (2,5 km) */}
              <path
                id="path-san-antero"
                data-svg-route
                d="M 630 565 Q 485 685 355 805 L 255 742"
                fill="none"
                stroke="#8A8074"
                strokeWidth={highlightedRoute === 'san-antero' ? 3.4 : 2.5}
                strokeOpacity={isRouteEmphasized('san-antero') ? 0.98 : 0.28}
                strokeLinecap="round"
              />

              {/* Traveling Light Pulses — only active while section is in viewport */}
              {!reducedMotion && inViewport && (
                <>
                  <circle
                    r="5"
                    fill="#DBD6CC"
                    stroke="#8294A4"
                    strokeWidth="2"
                    opacity={isRouteEmphasized('playa-bolivar') ? 1 : 0.2}
                  >
                    <animateMotion dur="3.8s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-playa-bolivar" />
                    </animateMotion>
                  </circle>
                  <circle
                    r="4.5"
                    fill="#DBD6CC"
                    opacity={isRouteEmphasized('playa-blanca') ? 0.95 : 0.2}
                  >
                    <animateMotion dur="4.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-playa-blanca" />
                    </animateMotion>
                  </circle>
                  <circle
                    r="4.5"
                    fill="#8294A4"
                    opacity={isRouteEmphasized('covenas') ? 0.96 : 0.2}
                  >
                    <animateMotion dur="5.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-covenas" />
                    </animateMotion>
                  </circle>
                  <circle
                    r="4.5"
                    fill="#DBD6CC"
                    opacity={isRouteEmphasized('san-antero') ? 0.95 : 0.2}
                  >
                    <animateMotion dur="3.6s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-san-antero" />
                    </animateMotion>
                  </circle>
                </>
              )}

              {/* NORTH TIP NODE: Playa Bolívar / Punta Bolívar */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('playa-bolivar') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="640" cy="108" r="18" fill="#8294A4" fillOpacity="0.28" />
                <circle cx="640" cy="108" r="7" fill="#8294A4" stroke="#DBD6CC" strokeWidth="2.2" />
                <rect
                  x="672"
                  y="42"
                  width="318"
                  height="68"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.96"
                  stroke="#8294A4"
                  strokeWidth="1.4"
                />
                <text x="692" y="70" fill="#DBD6CC" fontSize="14" fontWeight="700" letterSpacing="1.8">
                  PLAYA BOLÍVAR / PUNTA BOLÍVAR
                </text>
                <text x="692" y="94" fill="#8294A4" fontSize="12.5" fontWeight="700" letterSpacing="2">
                  {northSubLabel}
                </text>
              </g>

              {/* NORTHWEST NODE: Playa Blanca */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('playa-blanca') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="315" cy="278" r="15" fill="#DBD6CC" fillOpacity="0.2" />
                <circle cx="315" cy="278" r="6" fill="#DBD6CC" />
                <rect
                  x="86"
                  y="168"
                  width="216"
                  height="66"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.95"
                  stroke="#9EA3A6"
                  strokeOpacity="0.55"
                />
                <text x="106" y="196" fill="#DBD6CC" fontSize="14" fontWeight="600" letterSpacing="2">
                  PLAYA BLANCA
                </text>
                <text x="106" y="219" fill="#8294A4" fontSize="13" fontWeight="700" letterSpacing="2.2">
                  10 MIN
                </text>
              </g>

              {/* NORTHEAST NODE: Coveñas */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('covenas') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="1345" cy="205" r="15" fill="#DBD6CC" fillOpacity="0.2" />
                <circle cx="1345" cy="205" r="6" fill="#DBD6CC" />
                <rect
                  x="1252"
                  y="98"
                  width="210"
                  height="64"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.95"
                  stroke="#9EA3A6"
                  strokeOpacity="0.55"
                />
                <text x="1272" y="125" fill="#DBD6CC" fontSize="15" fontWeight="600" letterSpacing="2.4">
                  COVEÑAS
                </text>
                <text x="1272" y="148" fill="#8294A4" fontSize="13" fontWeight="700" letterSpacing="2.2">
                  15 MIN
                </text>
              </g>

              {/* SOUTHWEST NODE: San Antero Park (2,5 km) */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('san-antero') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="255" cy="742" r="15" fill="#8A8074" fillOpacity="0.32" />
                <circle cx="255" cy="742" r="6" fill="#8A8074" stroke="#DBD6CC" strokeWidth="2" />
                <rect
                  x="76"
                  y="772"
                  width="268"
                  height="66"
                  rx="2"
                  fill="#4A3C35"
                  fillOpacity="0.96"
                  stroke="#8A8074"
                  strokeOpacity="0.75"
                />
                <text x="96" y="798" fill="#DBD6CC" fontSize="13.5" fontWeight="600" letterSpacing="2">
                  {parkLabel}
                </text>
                <text x="96" y="822" fill="#9EA3A6" fontSize="12.5" fontWeight="700" letterSpacing="2">
                  {distLabel}
                </text>
              </g>

              {/* ORIGIN PIN: El Doral San Antero */}
              <g data-svg-node>
                <circle cx="630" cy="565" r="24" fill="#8294A4" fillOpacity="0.28" />
                <circle cx="630" cy="565" r="9.5" fill="#8294A4" stroke="#DBD6CC" strokeWidth="2.5" />
                <rect x="658" y="494" width="258" height="60" rx="2" fill="#DBD6CC" fillOpacity="0.98" />
                <text x="676" y="520" fill="#4A3C35" fontSize="15" fontWeight="700" letterSpacing="2">
                  EL DORAL SAN ANTERO
                </text>
                <text x="676" y="540" fill="#8A8074" fontSize="11" fontWeight="700" letterSpacing="2">
                  {clubSubLabel}
                </text>
              </g>

              {/* Architectural North Compass & Scale Bar */}
              <g opacity="0.72">
                <path
                  d="M 1492 758 L 1502 728 L 1512 758 L 1502 750 Z"
                  fill="none"
                  stroke="#DBD6CC"
                  strokeWidth="1.4"
                />
                <text
                  x="1502"
                  y="718"
                  textAnchor="middle"
                  fill="#DBD6CC"
                  fontSize="12"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  N
                </text>
                <line x1="1335" y1="816" x2="1520" y2="816" stroke="#DBD6CC" strokeWidth="1.2" />
                <line x1="1335" y1="810" x2="1335" y2="822" stroke="#DBD6CC" strokeWidth="1.2" />
                <line x1="1427" y1="810" x2="1427" y2="822" stroke="#DBD6CC" strokeWidth="1.2" />
                <line x1="1520" y1="810" x2="1520" y2="822" stroke="#DBD6CC" strokeWidth="1.2" />
                <text x="1335" y="842" textAnchor="middle" fill="#DBD6CC" fontSize="11" letterSpacing="1">
                  0
                </text>
                <text x="1427" y="842" textAnchor="middle" fill="#DBD6CC" fontSize="11" letterSpacing="1">
                  2,5
                </text>
                <text x="1520" y="842" textAnchor="middle" fill="#DBD6CC" fontSize="11" letterSpacing="1">
                  5,0 km
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Interactive Coastal Route Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.vista.location.routes.map((route) => {
            const active = highlightedRoute === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onMouseEnter={() => setHighlightedRoute(route.id)}
                onMouseLeave={() => setHighlightedRoute(null)}
                onClick={() =>
                  setHighlightedRoute((prev) => (prev === route.id ? null : route.id))
                }
                className={`group flex flex-col justify-between border p-5 text-left transition-[background-color,border-color] duration-300 sm:p-6 ${
                  active
                    ? 'border-[#8294A4] bg-[#8294A4]/22'
                    : 'border-[#9EA3A6]/22 bg-[#8A8074]/12 hover:border-[#8294A4]/65 hover:bg-[#8294A4]/14'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8294A4]">
                      {route.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-[var(--font-editorial)] text-2xl font-normal leading-snug text-[#DBD6CC]">
                      {route.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] tabular-nums sm:text-3xl">
                    {route.metric}
                  </span>
                </div>
                <p className="mt-4 border-t border-[#9EA3A6]/20 pt-3 text-xs leading-relaxed text-[#DBD6CC]/76">
                  {route.detail}
                </p>
              </button>
            );
          })}
        </div>

        {/* Complementary Distance Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#9EA3A6]/20 pt-5 text-[11px] text-[#9EA3A6]">
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
            <Compass className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
            {t.vista.location.ringsLabel}
          </span>
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
            <MapPin className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
            {t.vista.location.serviceNoteTitle}
          </span>
        </div>
      </div>
    </section>
  );
}
