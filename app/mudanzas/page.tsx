import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { VehicleImageCarousel } from "@/components/vehicle-image-carousel";
import wsp from "@/public/images/iconos/wsp.png";

/* =========================================================
   CONSTANTES
========================================================= */
const siteUrl = "https://www.movibox.com.ar";
const pageUrl = `${siteUrl}/mudanzas`;
const ogImage = `${siteUrl}/images/header/flota.webp`;
const orgId = `${siteUrl}/#movingcompany`;
const googleReviewsUrl = "https://share.google/HgF8uA5kwawwJXYdq";

const WHATSAPP_NUMBER = "5493512586221";
const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// ⚠️ Confirmá estas medidas reales del camión (4,40 × 2,30 × 2,0 m ≈ 19,4 m³).
// Usá el mismo dato en toda la web.
const truck = {
  capacity: "20 m³",
  length: "4,40 m",
  width: "2,30 m",
  height: "2,0 m",
};

// ⚠️ Dejá solo las localidades donde realmente trabajan.
const zonas = [
  "Córdoba Capital",
  "Villa Carlos Paz",
  "Alta Gracia",
  "Unquillo",
  "Docta",
  "La Calera",
  "Nueva Córdoba",
  "Barrio Jardín",
  "Centro de Córdoba",
];

/* =========================================================
   METADATA
========================================================= */
const metaTitle = "Mudanzas en Córdoba Capital y Provincia | Movibox";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: metaTitle,
  description:
    "Mudanzas de casas, departamentos y oficinas en Córdoba. Camión de caja cerrada, ayudantes y protección de muebles. Presupuesto sin compromiso por WhatsApp.",
  alternates: {
    canonical: pageUrl,
    languages: { "es-AR": pageUrl },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Movibox Mudanzas",
    title: metaTitle,
    description:
      "Mudanzas de casas, departamentos y oficinas en Córdoba. Camión, ayudantes y presupuesto por WhatsApp.",
    url: pageUrl,
    images: [
      {
        url: ogImage,
        width: 1448,
        height: 1086,
        alt: "Flota de Movibox para mudanzas en Córdoba Capital y provincia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description:
      "Mudanzas de casas, departamentos y oficinas en Córdoba. Camión, ayudantes y presupuesto por WhatsApp.",
    images: [ogImage],
  },
};

/* =========================================================
   ESTILOS
========================================================= */
const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";
const homeButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2 active:translate-y-0 hover:-translate-y-px";
const primaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-sm font-bold text-white shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-secondary-600 hover:shadow-none active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary bg-white px-6 text-sm font-bold text-primary shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const inlineLinkClass =
  "font-semibold underline underline-offset-4 hover:no-underline";

/* =========================================================
   DATOS
========================================================= */
const reviews = [
  {
    inicial: "L",
    name: "Ludmila Bustos",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "¡Excelente el servicio!!! Nos encantó, los chicos cargaron y embalaron todo con mucho cuidado. El camión un lujo, están muy bien preparados y se nota que tienen muchísima experiencia. Muchas gracias por todo 🙌🏻",
    rating: 5,
  },
  {
    inicial: "P",
    name: "Pedro César Costa",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "¡Excelente, muy rápido, eficiente, el camión mucho espacio y los chicos trataron todo con mucho cuidado. Muy recomendable!!!",
    rating: 5,
  },
  {
    inicial: "P",
    name: "Pilar Fourcade",
    origin: "Local Guide · Reseña en Google",
    text: "Lo busqué siguiendo la referencia de una empresa chilena impecable y estuvieron más que a la altura: celeridad en la respuesta, comunicación clara, organización de logística a medida y un equipazo prolijo y educado en la jornada. Hicimos 3 servicios en uno con profesionalismo y buen precio. Y todo muy cuidado!",
    rating: 5,
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Camión y ayudantes para tu mudanza",
    description:
      "Vamos con camión propio y ayudantes para cargar y descargar tus cosas en Córdoba Capital y provincia, coordinando día, horario y recorrido.",
  },
  {
    icon: ShieldCheck,
    title: "Protección para tus muebles",
    description:
      "Cuidamos tus muebles con mantas, film, fajas, carro y herramientas para evitar golpes o rayones desde que salen hasta que llegan.",
  },
  {
    icon: PackageCheck,
    title: "Carga segura y cuidado en cada detalle",
    description:
      "Acomodamos todo con firmeza para que viaje seguro y prestamos atención a cada rincón de tu casa, depto u oficina.",
  },
  {
    icon: MessageCircle,
    title: "Servicio de embalaje opcional",
    description:
      "Si querés ganar tiempo o tenés cosas delicadas, podés sumarle embalaje opcional y hablar directo con nosotros por WhatsApp.",
  },
];

const faqItems = [
  {
    question: "¿Qué incluye el servicio de mudanza en Córdoba?",
    answer:
      "Incluye camión, personal para carga y descarga, organización del traslado y protección de muebles con mantas, film, fajas y herramientas.",
  },
  {
    question: "¿Los ayudantes están incluidos?",
    answer:
      "Sí, el servicio contempla personal para la carga y descarga. Coordinamos el trabajo según lo que necesitás trasladar.",
  },
  {
    question: "¿Cuánto cuesta una mudanza en Córdoba?",
    answer:
      "En Córdoba Capital hay una tarifa por hora. Para otros recorridos, el presupuesto se define según el trayecto, el volumen y las características de la mudanza. Escribinos por WhatsApp y te pasamos el valor.",
  },
  {
    question: "¿El presupuesto tiene algún compromiso?",
    answer:
      "El presupuesto es sin compromiso. Si decidís avanzar, coordinamos la fecha y el alcance del servicio.",
  },
  {
    question: "¿Cómo se coordina la fecha?",
    answer:
      "Escribinos por WhatsApp con la fecha que tenés en mente, el origen, el destino y qué necesitás trasladar para coordinar el servicio.",
  },
  {
    question: "¿Realizan mudanzas dentro y fuera de Córdoba?",
    answer:
      "Sí, trabajamos en Córdoba Capital y distintas localidades de la provincia. Consultanos por tu recorrido.",
  },
  {
    question: "¿Hacen mudanzas de oficinas y locales?",
    answer:
      "Sí, además de casas y departamentos hacemos mudanzas de oficinas y locales en Córdoba Capital y provincia. Contanos qué muebles y equipos hay que trasladar y la fecha para presupuestar.",
  },
  {
    question: "¿Cómo protegen los muebles durante el traslado?",
    answer:
      "Usamos mantas, film, fajas y herramientas para proteger y sujetar los muebles durante la mudanza.",
  },
  {
    question: "¿Cuánto tiempo puede durar una mudanza?",
    answer:
      "Depende del volumen, el recorrido y las condiciones de acceso. Al pedir el presupuesto, contanos esos detalles para coordinar mejor.",
  },
];

/* =========================================================
   JSON-LD
========================================================= */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Mudanzas en Córdoba Capital y Provincia",
      description:
        "Mudanzas de casas, departamentos y oficinas en Córdoba Capital y provincia, con cotizaciones por WhatsApp.",
      inLanguage: "es-AR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": orgId },
      mainEntity: { "@id": `${pageUrl}#residential-moving` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImage,
      },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#residential-moving`,
      name: "Mudanzas residenciales en Córdoba",
      serviceType: "Mudanzas residenciales",
      description:
        "Mudanzas de casas y departamentos en Córdoba Capital y provincia, con camión de caja cerrada y ayudantes para carga y descarga.",
      provider: { "@id": orgId },
      areaServed: [
        {
          "@type": "City",
          name: "Córdoba",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Provincia de Córdoba",
          },
        },
        { "@type": "AdministrativeArea", name: "Provincia de Córdoba" },
      ],
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#commercial-moving`,
      name: "Mudanzas comerciales en Córdoba",
      serviceType: "Mudanzas comerciales",
      description:
        "Mudanzas de oficinas y locales en Córdoba Capital y provincia.",
      provider: { "@id": orgId },
      areaServed: [
        {
          "@type": "City",
          name: "Córdoba",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Provincia de Córdoba",
          },
        },
        { "@type": "AdministrativeArea", name: "Provincia de Córdoba" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Mudanzas en Córdoba",
          item: pageUrl,
        },
      ],
    },
  ],
};

/* =========================================================
   PÁGINA
========================================================= */
export default function MudanzasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex min-h-screen flex-col overflow-x-hidden bg-background">
        {/* =====================================================
            HERO
        ====================================================== */}
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-[95svh] items-center overflow-hidden bg-primary pt-24"
        >
          <Image
            src="/images/header/flota.webp"
            alt="Vehículos de Movibox para realizar mudanzas en Córdoba Capital y provincia"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={60}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[85%] bg-gradient-to-r from-black/70 via-black/40 to-transparent"
          />

          <div
            className={`${containerWidth} relative z-10 pb-32 pt-16 sm:pb-28 md:pb-24`}
          >
            <div className="flex flex-col items-start text-left">
              <div className="w-full space-y-5 md:max-w-2xl">
                <h1
                  id="hero-title"
                  className="text-4xl font-black leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-6xl"
                >
                  Mudanzas en Córdoba
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
                  Mudanzas de casas, departamentos y oficinas en Córdoba Capital
                  y provincia. Camión, ayudantes y protección para tus muebles.
                  Pedí tu presupuesto por WhatsApp.
                </p>

                <div className="flex w-full justify-center pt-4 md:justify-start md:pt-2">
                  <HeroButtons
                    whatsappMessage="Hola, quiero cotizar una mudanza en Córdoba. ¿Me pasan un presupuesto?"
                    whatsappLabel="Cotizar mi mudanza"
                  />
                </div>
              </div>
            </div>
          </div>

          <Link
            href="#que-incluye"
            aria-label="Bajar a qué incluye tu mudanza"
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 md:bottom-8"
          >
            <ChevronDown className="h-10 w-10 animate-bounce text-white/80" />
          </Link>
        </section>

        {/* =====================================================
            QUÉ INCLUYE TU MUDANZA
        ====================================================== */}
        <section
          id="que-incluye"
          aria-labelledby="que-incluye-title"
          className="scroll-mt-20 bg-background py-16 md:py-20"
        >
          <div className={containerWidth}>
            <div className="mb-10 text-center md:mb-12">
              <h2
                id="que-incluye-title"
                className="text-3xl font-black leading-tight text-primary sm:text-5xl"
              >
                Qué incluye tu mudanza
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Hacemos mudanzas con camión, ayudantes, herramientas, carro y
                mantas, más servicio de embalaje opcional. Tomamos todas las
                precauciones para proteger tus muebles de principio a fin.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="flex h-full flex-col rounded-lg bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <benefit.icon
                    aria-hidden="true"
                    className="mb-4 h-10 w-10 text-secondary"
                  />
                  <h3 className="text-lg font-bold text-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <div className="h-[3px] w-9 rounded-full bg-secondary" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            NUESTRO CAMIÓN
        ====================================================== */}
        <section
          id="camion"
          aria-labelledby="camion-title"
          className="scroll-mt-20 bg-primary py-14 text-white md:py-20"
        >
          <div className="mx-auto w-[92%] max-w-6xl md:w-[80%]">
            <div className="text-center">
              <h2
                id="camion-title"
                className="text-3xl font-black leading-tight text-white sm:text-5xl"
              >
                Nuestro camión de mudanzas
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
                Conocé el vehículo que usamos para trasladar tus muebles de
                forma segura y organizada.
              </p>
            </div>

            <div className="mt-7 grid gap-8 2xl:mt-10 2xl:grid-cols-12 2xl:gap-10">
              <div className="flex w-full flex-col items-center 2xl:col-span-6">
                <div className="w-full overflow-hidden rounded-2xl border border-white/25 bg-white/10 shadow-xl 2xl:aspect-[4/3] [&>div]:!w-full [&>div]:!rounded-2xl [&>div]:!bg-transparent [&>div]:!p-0 2xl:[&>div]:!h-full 2xl:[&>div]:!aspect-auto">
                  <VehicleImageCarousel
                    initialIndex={1}
                    fillHeight
                  />
                </div>
              </div>

              <article className="mx-auto flex min-h-[380px] w-full max-w-xl flex-col justify-between rounded-2xl border border-white/30 bg-primary-900 p-6 text-left shadow-2xl sm:min-h-[400px] sm:p-8 2xl:col-span-6 2xl:aspect-[4/3] 2xl:min-h-0 2xl:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                    CAPACIDAD DE CARGA
                  </p>
                  <h3 className="mt-1 text-4xl font-black tracking-tight text-white sm:text-5xl">
                    {truck.capacity}
                  </h3>

                  <div className="mt-5 inline-flex rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white 2xl:mt-3">
                    Caja cerrada
                  </div>

                  <dl className="mt-6 grid grid-cols-3 divide-x divide-white/20 rounded-lg border border-white/20 bg-white/5 py-3 text-center 2xl:mt-4">
                    {[
                      { label: "Largo", value: truck.length },
                      { label: "Ancho", value: truck.width },
                      { label: "Alto", value: truck.height },
                    ].map((item) => (
                      <div key={item.label} className="px-2">
                        <dt className="block text-[11px] font-medium text-white/70">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 block text-sm font-extrabold text-white sm:text-base">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-sm leading-relaxed text-white/85 2xl:mt-3">
                    Las medidas y la caja cerrada nos ayudan a planificar el
                    espacio para tu mudanza. Consultanos y coordinamos según el
                    volumen de tus pertenencias.
                  </p>
                </div>

                <div className="mt-6 flex flex-col items-center gap-2.5 2xl:mt-4">
                  <WhatsAppConversionLink
                    href={waLink(
                      "Hola 👋, quería consultar por una mudanza. ¿Me cuentan cómo trabajan y me pasan un presupuesto?",
                    )}
                    className={`${primaryButtonClass} max-w-full bg-secondary text-white hover:bg-secondary/90`}
                  >
                    <Image
                      src={wsp}
                      alt=""
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain brightness-0 invert"
                    />
                    Presupuesto por WhatsApp
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </WhatsAppConversionLink>
                  <span className="text-center text-xs text-white/75">
                    Contanos qué necesitás trasladar y te asesoramos.
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            ¿CÓMO AGENDAR TU MUDANZA?
        ====================================================== */}
        <section
          data-gsap-sequence
          aria-labelledby="como-agendar-title"
          className="bg-background py-16 md:py-20"
        >
          <div className={containerWidth}>
            <div
              data-gsap-sequence-heading
              className="mb-12 text-center md:mb-14"
            >
              <h2
                id="como-agendar-title"
                className="text-3xl font-black leading-tight text-primary sm:text-5xl"
              >
                ¿Cómo agendar tu mudanza?
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Organizamos tu mudanza en tres simples pasos para que no tengas
                que preocuparte por nada.
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              <div className="relative">
                {/* LÍNEAS DESKTOP */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 544"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
                >
                  <path
                    data-gsap-route-segment="1"
                    d="M396 80 H668 Q748 80 748 160 V192"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  <path
                    data-gsap-route-segment="2"
                    d="M748 352 V384 Q748 464 668 464 H396"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  <circle
                    data-gsap-step-dot="1"
                    cx="396"
                    cy="80"
                    r="4"
                    fill="#FF6A13"
                  />
                  <circle
                    data-gsap-step-dot="2"
                    cx="748"
                    cy="192"
                    r="4"
                    fill="#FF6A13"
                  />
                  <circle
                    data-gsap-step-dot="2"
                    cx="748"
                    cy="352"
                    r="4"
                    fill="#FF6A13"
                  />
                  <circle
                    data-gsap-step-dot="3"
                    cx="396"
                    cy="464"
                    r="4"
                    fill="#FF6A13"
                  />
                </svg>

                <ol className="relative z-10 grid grid-cols-1 lg:grid-cols-[44%_56%] lg:grid-rows-[160px_160px_160px] lg:gap-y-8">
                  {/* PASO 1 */}
                  <li className="contents">
                    <article
                      data-gsap-step
                      className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-1 lg:row-start-1 lg:w-[90%]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xl font-black tracking-tight text-primary">
                          01
                        </span>
                        <span className="rounded border border-primary/20 bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                          CONTACTO
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
                        Contactanos
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Llamanos o escribinos por WhatsApp para contarnos qué
                        tipo de mudanza necesitás.
                      </p>
                    </article>
                  </li>

                  <div
                    data-gsap-step-connector="1"
                    aria-hidden="true"
                    className="flex flex-col items-center py-1.5 lg:hidden"
                  >
                    <div className="h-2 w-2 rounded-full bg-secondary" />
                    <div
                      data-gsap-connector-line
                      className="h-7 w-0 border-l-2 border-dashed border-primary/35"
                    />
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
                  </div>

                  {/* PASO 2 */}
                  <li className="contents">
                    <article
                      data-gsap-step
                      className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-2 lg:row-start-2 lg:w-[90%] lg:justify-self-end"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xl font-black tracking-tight text-primary">
                          02
                        </span>
                        <span className="rounded border border-primary/20 bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                          COORDINACIÓN
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
                        Contanos qué necesitás
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Coordinamos el origen, el destino, qué necesitás
                        trasladar y la fecha de tu mudanza.
                      </p>
                    </article>
                  </li>

                  <div
                    data-gsap-step-connector="2"
                    aria-hidden="true"
                    className="flex flex-col items-center py-1.5 lg:hidden"
                  >
                    <div className="h-2 w-2 rounded-full bg-secondary" />
                    <div
                      data-gsap-connector-line
                      className="h-7 w-0 border-l-2 border-dashed border-primary/35"
                    />
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
                  </div>

                  {/* PASO 3 */}
                  <li className="contents">
                    <article
                      data-gsap-step
                      className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-1 lg:row-start-3 lg:w-[90%]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xl font-black tracking-tight text-primary">
                          03
                        </span>
                        <span className="rounded border border-primary/20 bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                          MUDANZA
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
                        Confirmamos tu turno
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Acordamos el día y la hora. Nuestro equipo va a tu
                        domicilio para realizar la mudanza.
                      </p>
                    </article>
                  </li>
                </ol>
              </div>

              <div
                data-gsap-step-connector="3"
                aria-hidden="true"
                className="flex flex-col items-center pb-1 pt-1.5 lg:hidden"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-secondary/80" />
                <div
                  data-gsap-connector-line
                  className="h-5 w-0 border-l-2 border-dashed border-primary/30"
                />
              </div>

              <div
                data-gsap-sequence-cta
                className="mt-3 flex justify-center lg:mt-10"
              >
                <WhatsAppConversionLink
                  href={waLink(
                    "Hola, quiero consultar por una mudanza. Necesito un presupuesto.",
                  )}
                  className={primaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain brightness-0 invert"
                  />
                  Consultar por mi mudanza
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA FINAL
        ====================================================== */}
        <section
          aria-labelledby="cta-title"
          className="w-full overflow-hidden bg-primary py-14 md:py-20"
        >
          <div className={containerWidth}>
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
              <div className="flex flex-col items-center text-center text-white md:items-start md:text-left">
                <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                  MOVIBOX · CÓRDOBA
                </span>

                <h2
                  id="cta-title"
                  className="max-w-xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl"
                >
                  Tu próxima mudanza,
                  <span className="block">en buenas manos.</span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 md:text-base">
                  Contanos origen, destino y qué necesitás trasladar. Te
                  enviamos el presupuesto y coordinamos por WhatsApp. También
                  hacemos{" "}
                  <Link
                    href="/fletes"
                    className={`${inlineLinkClass} text-white`}
                  >
                    fletes
                  </Link>{" "}
                  y tenemos{" "}
                  <Link
                    href="/guardamuebles"
                    className={`${inlineLinkClass} text-white`}
                  >
                    guardamuebles
                  </Link>{" "}
                  en Córdoba.
                </p>

                <div className="mt-6">
                  <WhatsAppConversionLink
                    href={waLink(
                      "Hola, quiero solicitar un presupuesto para una mudanza en Córdoba. ¿Me pueden cotizar?",
                    )}
                    className={`${homeButtonClass} bg-secondary text-secondary-foreground hover:bg-secondary/90`}
                  >
                    <Image
                      src={wsp}
                      alt=""
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain brightness-0 invert"
                    />
                    Presupuesto por WhatsApp
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </WhatsAppConversionLink>
                </div>
              </div>

              <div className="relative mx-auto aspect-[4/3] w-full max-w-[480px] overflow-hidden rounded-xl shadow-xl md:ml-auto">
                <Image
                  src="/images/personal/team.jpg"
                  alt="Equipo de Movibox listo para realizar una mudanza en Córdoba"
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
        {/* =====================================================
            RESEÑAS DE CLIENTES
        ====================================================== */}
        <section
          aria-labelledby="resenas-title"
          className="bg-background py-16 md:py-20"
        >
          <div className={containerWidth}>
            <div className="mb-8 text-center md:mb-10">
              <h2
                id="resenas-title"
                className="text-3xl font-black leading-tight text-primary sm:text-5xl"
              >
                Lo que dicen nuestros clientes
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Opiniones reales de clientes que confiaron en Movibox.
              </p>
            </div>

            <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <Link
                  key={review.name}
                  href={googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver la reseña de ${review.name} en Google`}
                  className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-white p-5 shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg md:p-6">
                    <div
                      className="mb-3 flex items-center gap-1"
                      role="img"
                      aria-label={`${review.rating} de 5 estrellas`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          aria-hidden="true"
                          className="h-4 w-4 fill-secondary text-secondary"
                        />
                      ))}
                    </div>

                    <p className="flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                      “{review.text}”
                    </p>

                    <div className="mt-4 border-t border-slate-200 pt-3">
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground"
                        >
                          {review.inicial}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-primary">
                            {review.name}
                          </h3>
                          <p className="mt-0.5 text-[10px] text-slate-500">
                            {review.origin}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex justify-center md:mt-9">
              <Link
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineButtonClass}
              >
                Ver todas nuestras reseñas en Google
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            PREGUNTAS FRECUENTES
        ====================================================== */}
        <section
          id="preguntas-frecuentes"
          aria-labelledby="faq-title"
          className="scroll-mt-20 bg-white py-16 md:py-20"
        >
          <div className={containerWidth}>
            <div className="mb-10 text-center md:mb-12">
              <h2
                id="faq-title"
                className="text-3xl font-black leading-tight text-primary sm:text-5xl"
              >
                Preguntas frecuentes sobre mudanzas en Córdoba
              </h2>
            </div>

            <FAQ faqs={faqItems} />
          </div>
        </section>

        {/* =====================================================
            ZONAS Y TIPOS DE MUDANZA
        ====================================================== */}
        <section
          id="zonas"
          aria-labelledby="zonas-title"
          className="scroll-mt-20 bg-background py-12 md:py-16"
        >
          <div className={containerWidth}>
            <div className="rounded-2xl border border-primary/10 bg-white/75 px-5 py-8 shadow-sm sm:px-8 md:py-9">
              <h3 className="flex items-center justify-center gap-2 text-center text-base font-bold text-primary">
                <MapPin aria-hidden="true" className="h-5 w-5 text-secondary" />
                Zonas donde trabajamos
              </h3>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {zonas.map((zona) => (
                  <li
                    key={zona}
                    className="rounded-full border border-primary/10 bg-primary/[0.04] px-3.5 py-1.5 text-sm font-medium text-primary"
                  >
                    {zona}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-sm text-slate-600">
                ¿Tu localidad no está en la lista? Escribinos y te decimos si
                llegamos.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
