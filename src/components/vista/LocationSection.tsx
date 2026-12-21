import { useRef, useState } from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { EASES, gsap, useGSAP, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines } from '../ui/MaskReveal';

type RouteId = 'san-antero' | 'playa-blanca' | 'covenas';

export function LocationSection() {
  const { t, lang } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [highlightedRoute, setHighlightedRoute] = useState<RouteId | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current || !sectionRef.current) return;

      const rings = svgRef.current.querySelectorAll<SVGCircleElement>('[data-svg-ring]');
      const paths = svgRef.current.querySelectorAll<SVGPathElement>('[data-svg-route]');
      const nodes = svgRef.current.querySelectorAll<SVGGElement>('[data-svg-node]');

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
          trigger: svgRef.current,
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
            stagger: 0.2,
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
            stagger: 0.12,
            ease: EASES.Out,
          },
          0.75
        );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const isRouteEmphasized = (id: RouteId) =>
    highlightedRoute === null || highlightedRoute === id;

  const parkLabel = lang === 'es' ? 'PARQUE DE SAN ANTERO' : 'SAN ANTERO MAIN PARK';
  const seaLabel = lang === 'es' ? 'MAR CARIBE · GOLFO DE MORROSQUILLO' : 'CARIBBEAN SEA · GULF OF MORROSQUILLO';
  const clubSubLabel = lang === 'es' ? 'CLUB CAMPESTRE Y DE PLAYA' : 'COUNTRY & BEACH CLUB';
  const distLabel = lang === 'es' ? '2,5 KM · < 5 MIN' : '2.5 KM · < 5 MIN';

  return (
    <section
      ref={sectionRef}
      data-chapter-index="4"
      data-telemetry="light"
      className="relative overflow-clip bg-[#0B3C44] px-4 py-24 text-[#F7F3EC] sm:px-8 sm:py-32 lg:pl-24 lg:pr-14"
    >
      {/* Subtle Coastal Topography Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_35%_60%,rgba(14,90,100,0.45)_0%,rgba(11,60,68,0)_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Heading */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {t.vista.location.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.location.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#F7F3EC]"
              lineClassName="last:italic last:text-[#F7F3EC]/85"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#F7F3EC]/78 sm:text-[15px]">
              {t.vista.location.lead}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 border border-[#9E5A28]/55 bg-[#0E5A64]/45 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F3EC]">
              <Navigation className="h-3.5 w-3.5 text-[#9E5A28]" strokeWidth={1.5} />
              <span>{t.vista.location.distanceBadge}</span>
            </div>
          </div>
        </div>

        {/* Pure Stylized Architectural Cartography + Animated SVG Overlay (Zero Double Labels) */}
        <div className="relative overflow-hidden border border-[#F7F3EC]/15 bg-[#072930] shadow-[0_32px_80px_rgba(0,0,0,0.34)]">
          <div className="relative aspect-[16/9] w-full">
            <svg
              ref={svgRef}
              viewBox="0 0 1600 900"
              className="h-full w-full"
              role="img"
              aria-label={t.vista.location.ringsLabel}
            >
              <defs>
                <filter id="doral-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="route-copper" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9E5A28" />
                  <stop offset="100%" stopColor="#F7F3EC" />
                </linearGradient>
                <linearGradient id="sea-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#051E24" />
                  <stop offset="100%" stopColor="#09333C" />
                </linearGradient>
                <linearGradient id="land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F4650" />
                  <stop offset="55%" stopColor="#0B3C44" />
                  <stop offset="100%" stopColor="#082E35" />
                </linearGradient>
                <pattern id="topo-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path
                    d="M 80 0 L 0 0 0 80"
                    fill="none"
                    stroke="#F7F3EC"
                    strokeOpacity="0.035"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              {/* Base Sea Surface */}
              <rect x="0" y="0" width="1600" height="900" fill="url(#sea-grad)" />

              {/* Subtle Bathymetric Sea Contours */}
              <g fill="none" stroke="#F7F3EC" strokeOpacity="0.06" strokeWidth="1">
                <path d="M 0 330 Q 210 290 380 120 T 760 55 T 1180 130 T 1600 185" />
                <path d="M 0 285 Q 200 245 360 85 T 770 25 T 1200 95 T 1600 145" />
              </g>

              {/* Stylized San Antero — Playa Blanca — Coveñas Landmass Silhouette */}
              <path
                d="M 0 368 Q 145 352 248 292 Q 332 242 405 142 Q 468 62 560 44 Q 676 16 742 36 Q 825 144 965 148 Q 1125 142 1265 182 Q 1415 212 1600 286 L 1600 900 L 0 900 Z"
                fill="url(#land-grad)"
                stroke="#F7F3EC"
                strokeOpacity="0.22"
                strokeWidth="1.6"
              />

              {/* Subtle Architectural Coordinate Grid over Landmass */}
              <rect x="0" y="0" width="1600" height="900" fill="url(#topo-grid)" />

              {/* Stylized Topographic Land Contours & Secondary Country Roads */}
              <g fill="none" stroke="#F7F3EC" strokeOpacity="0.075" strokeWidth="1">
                <path d="M 45 530 Q 280 480 510 560 T 1060 590 T 1560 490" />
                <path d="M 110 680 Q 410 630 720 710 T 1340 690 T 1600 630" />
                <path d="M 275 885 Q 480 795 790 835 T 1410 790" />
                <path d="M 550 165 Q 680 285 875 375 T 1385 455" />
              </g>

              {/* Main Coastal Corridor Highway (Troncal del Caribe: San Antero -> El Doral -> Coveñas) */}
              <path
                d="M 178 900 Q 345 770 505 630 Q 675 495 868 370 Q 1088 228 1347 187 Q 1485 182 1600 232"
                fill="none"
                stroke="#F7F3EC"
                strokeOpacity="0.22"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 178 900 Q 345 770 505 630 Q 675 495 868 370 Q 1088 228 1347 187 Q 1485 182 1600 232"
                fill="none"
                stroke="#F7F3EC"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />

              {/* Sea Watermark Typography */}
              <text
                x="110"
                y="74"
                fill="#F7F3EC"
                fillOpacity="0.24"
                fontSize="11"
                fontWeight="600"
                letterSpacing="4"
              >
                {seaLabel}
              </text>

              {/* Concentric Connectivity Time Rings centered on El Doral (616, 526) */}
              <g fill="none">
                <circle
                  data-svg-ring
                  cx="616"
                  cy="526"
                  r="104"
                  stroke="#F7F3EC"
                  strokeOpacity="0.44"
                  strokeWidth="1.4"
                />
                <circle
                  data-svg-ring
                  cx="616"
                  cy="526"
                  r="198"
                  stroke="#F7F3EC"
                  strokeOpacity="0.32"
                  strokeWidth="1.25"
                />
                <circle
                  data-svg-ring
                  cx="616"
                  cy="526"
                  r="294"
                  stroke="#F7F3EC"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
              </g>

              {/* Crisp Ring Time Badges */}
              <g data-svg-node className="font-[var(--font-sans)]">
                <rect
                  x="656"
                  y="606"
                  width="66"
                  height="24"
                  rx="2"
                  fill="#072930"
                  fillOpacity="0.95"
                  stroke="#F7F3EC"
                  strokeOpacity="0.3"
                />
                <text
                  x="689"
                  y="622"
                  textAnchor="middle"
                  fill="#F7F3EC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  5 MIN
                </text>

                <rect
                  x="734"
                  y="686"
                  width="76"
                  height="24"
                  rx="2"
                  fill="#072930"
                  fillOpacity="0.95"
                  stroke="#F7F3EC"
                  strokeOpacity="0.3"
                />
                <text
                  x="772"
                  y="702"
                  textAnchor="middle"
                  fill="#F7F3EC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  10 MIN
                </text>

                <rect
                  x="864"
                  y="586"
                  width="76"
                  height="24"
                  rx="2"
                  fill="#072930"
                  fillOpacity="0.95"
                  stroke="#F7F3EC"
                  strokeOpacity="0.3"
                />
                <text
                  x="902"
                  y="602"
                  textAnchor="middle"
                  fill="#F7F3EC"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="1.8"
                >
                  15 MIN
                </text>
              </g>

              {/* Route 1: El Doral -> Playa Blanca / Bolívar (10 min) */}
              <path
                id="path-playa-blanca"
                data-svg-route
                d="M 616 526 Q 528 316 317 243"
                fill="none"
                stroke="#F7F3EC"
                strokeWidth={highlightedRoute === 'playa-blanca' ? 3.2 : 2.2}
                strokeOpacity={isRouteEmphasized('playa-blanca') ? 0.96 : 0.25}
                strokeLinecap="round"
                filter="url(#doral-glow)"
              />

              {/* Route 2: El Doral -> Coveñas (15 min) */}
              <path
                id="path-covenas"
                data-svg-route
                d="M 616 526 C 895 516 1188 386 1347 187"
                fill="none"
                stroke="url(#route-copper)"
                strokeWidth={highlightedRoute === 'covenas' ? 3.2 : 2.2}
                strokeOpacity={isRouteEmphasized('covenas') ? 0.96 : 0.25}
                strokeLinecap="round"
                filter="url(#doral-glow)"
              />

              {/* Route 3: El Doral -> San Antero Main Park (2,5 km) */}
              <path
                id="path-san-antero"
                data-svg-route
                d="M 616 526 Q 465 660 338 803 L 232 725"
                fill="none"
                stroke="#9E5A28"
                strokeWidth={highlightedRoute === 'san-antero' ? 3.2 : 2.4}
                strokeOpacity={isRouteEmphasized('san-antero') ? 0.98 : 0.28}
                strokeLinecap="round"
                filter="url(#doral-glow)"
              />

              {/* Traveling Light Pulses along Routes */}
              {!reducedMotion && (
                <>
                  <circle
                    r="4.5"
                    fill="#F7F3EC"
                    opacity={isRouteEmphasized('playa-blanca') ? 0.95 : 0.2}
                  >
                    <animateMotion dur="4.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-playa-blanca" />
                    </animateMotion>
                  </circle>
                  <circle
                    r="4.5"
                    fill="#F7F3EC"
                    opacity={isRouteEmphasized('covenas') ? 0.95 : 0.2}
                  >
                    <animateMotion dur="5.2s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-covenas" />
                    </animateMotion>
                  </circle>
                  <circle
                    r="4.5"
                    fill="#9E5A28"
                    opacity={isRouteEmphasized('san-antero') ? 0.98 : 0.2}
                  >
                    <animateMotion dur="3.6s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1">
                      <mpath href="#path-san-antero" />
                    </animateMotion>
                  </circle>
                </>
              )}

              {/* Destination Node: Playa Blanca / Bolívar */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('playa-blanca') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="317" cy="243" r="15" fill="#F7F3EC" fillOpacity="0.16" />
                <circle cx="317" cy="243" r="6" fill="#F7F3EC" />
                <rect
                  x="104"
                  y="134"
                  width="246"
                  height="68"
                  rx="2"
                  fill="#0B3C44"
                  fillOpacity="0.94"
                  stroke="#F7F3EC"
                  strokeOpacity="0.32"
                />
                <text x="124" y="162" fill="#F7F3EC" fontSize="14" fontWeight="600" letterSpacing="2">
                  PLAYA BLANCA / BOLÍVAR
                </text>
                <text x="124" y="186" fill="#9E5A28" fontSize="13" fontWeight="700" letterSpacing="2.2">
                  10 MIN
                </text>
              </g>

              {/* Destination Node: Coveñas */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('covenas') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="1347" cy="187" r="15" fill="#F7F3EC" fillOpacity="0.16" />
                <circle cx="1347" cy="187" r="6" fill="#F7F3EC" />
                <rect
                  x="1256"
                  y="86"
                  width="208"
                  height="64"
                  rx="2"
                  fill="#0B3C44"
                  fillOpacity="0.94"
                  stroke="#F7F3EC"
                  strokeOpacity="0.32"
                />
                <text x="1276" y="113" fill="#F7F3EC" fontSize="15" fontWeight="600" letterSpacing="2.4">
                  COVEÑAS
                </text>
                <text x="1276" y="136" fill="#9E5A28" fontSize="13" fontWeight="700" letterSpacing="2.2">
                  15 MIN
                </text>
              </g>

              {/* Destination Node: San Antero Park (2,5 km) */}
              <g
                data-svg-node
                style={{ opacity: isRouteEmphasized('san-antero') ? 1 : 0.35 }}
                className="transition-opacity duration-300"
              >
                <circle cx="232" cy="725" r="15" fill="#9E5A28" fillOpacity="0.25" />
                <circle cx="232" cy="725" r="6" fill="#9E5A28" stroke="#F7F3EC" strokeWidth="2" />
                <rect
                  x="88"
                  y="756"
                  width="264"
                  height="66"
                  rx="2"
                  fill="#0B3C44"
                  fillOpacity="0.96"
                  stroke="#9E5A28"
                  strokeOpacity="0.65"
                />
                <text x="108" y="782" fill="#F7F3EC" fontSize="13.5" fontWeight="600" letterSpacing="2">
                  {parkLabel}
                </text>
                <text x="108" y="806" fill="#9E5A28" fontSize="13" fontWeight="700" letterSpacing="2">
                  {distLabel}
                </text>
              </g>

              {/* Project Origin Pin: El Doral San Antero */}
              <g data-svg-node>
                <circle cx="616" cy="526" r="24" fill="#9E5A28" fillOpacity="0.24" />
                <circle cx="616" cy="526" r="9.5" fill="#9E5A28" stroke="#F7F3EC" strokeWidth="2.5" />
                <rect x="642" y="456" width="256" height="60" rx="2" fill="#F7F3EC" fillOpacity="0.97" />
                <text x="660" y="482" fill="#0B3C44" fontSize="15" fontWeight="700" letterSpacing="2">
                  EL DORAL SAN ANTERO
                </text>
                <text x="660" y="502" fill="#9E5A28" fontSize="11" fontWeight="700" letterSpacing="2">
                  {clubSubLabel}
                </text>
              </g>

              {/* Minimalist Architectural North Compass & Scale Bar */}
              <g opacity="0.65">
                <path d="M 1492 758 L 1502 728 L 1512 758 L 1502 750 Z" fill="none" stroke="#F7F3EC" strokeWidth="1.4" />
                <text x="1502" y="718" textAnchor="middle" fill="#F7F3EC" fontSize="12" fontWeight="600" letterSpacing="2">
                  N
                </text>
                <line x1="1335" y1="816" x2="1520" y2="816" stroke="#F7F3EC" strokeWidth="1.2" />
                <line x1="1335" y1="810" x2="1335" y2="822" stroke="#F7F3EC" strokeWidth="1.2" />
                <line x1="1427" y1="810" x2="1427" y2="822" stroke="#F7F3EC" strokeWidth="1.2" />
                <line x1="1520" y1="810" x2="1520" y2="822" stroke="#F7F3EC" strokeWidth="1.2" />
                <text x="1335" y="842" textAnchor="middle" fill="#F7F3EC" fontSize="11" letterSpacing="1">
                  0
                </text>
                <text x="1427" y="842" textAnchor="middle" fill="#F7F3EC" fontSize="11" letterSpacing="1">
                  2,5
                </text>
                <text x="1520" y="842" textAnchor="middle" fill="#F7F3EC" fontSize="11" letterSpacing="1">
                  5,0 km
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Interactive Coastal Route Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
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
                className={`group flex flex-col justify-between border p-6 text-left transition-all duration-300 ${
                  active
                    ? 'border-[#9E5A28] bg-[#0E5A64]/65'
                    : 'border-[#F7F3EC]/14 bg-[#0E5A64]/20 hover:border-[#F7F3EC]/35 hover:bg-[#0E5A64]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                      {route.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-[var(--font-editorial)] text-2xl font-normal text-[#F7F3EC]">
                      {route.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-[var(--font-editorial)] text-3xl font-light text-[#F7F3EC] tabular-nums">
                    {route.metric}
                  </span>
                </div>
                <p className="mt-4 border-t border-[#F7F3EC]/12 pt-3 text-xs leading-relaxed text-[#F7F3EC]/72">
                  {route.detail}
                </p>
              </button>
            );
          })}
        </div>

        {/* Complementary Distance Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F3EC]/12 pt-5 text-[11px] text-[#F7F3EC]/62">
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
            <Compass className="h-3.5 w-3.5 text-[#9E5A28]" strokeWidth={1.5} />
            {t.vista.location.ringsLabel}
          </span>
          <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
            <MapPin className="h-3.5 w-3.5 text-[#9E5A28]" strokeWidth={1.5} />
            {t.vista.location.serviceNoteTitle}
          </span>
        </div>
      </div>
    </section>
  );
}
