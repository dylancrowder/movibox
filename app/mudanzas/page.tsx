import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
  UsersRound,
} from "lucide-react";
import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { VehicleImageCarousel } from "@/components/vehicle-image-carousel";
import wsp from "@/public/images/iconos/whatsapp.webp";

const homeButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-sm font-bold shadow-card transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2 active:translate-y-0 hover:-translate-y-px";
export const metadata: Metadata = {
  title: "Mudanzas en Córdoba Capital y Provincia | Movibox",
  description:
    "Empresa de mudanzas en Córdoba para casas, departamentos y oficinas. Camión, ayudantes y protección de muebles. Pedí tu presupuesto por WhatsApp.",
  alternates: {
    canonical: "https://www.movibox.com.ar/mudanzas",
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudanzas en Córdoba Capital y Provincia | Movibox",
    description:
      "Mudanzas de casas, departamentos y oficinas en Córdoba Capital y provincia. Camión, ayudantes y presupuesto por WhatsApp.",
    images: ["https://www.movibox.com.ar/images/header/flota.webp"],
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Movibox Mudanzas",
    title: "Mudanzas en Córdoba Capital y Provincia | Movibox",
    description:
      "Mudanzas de casas, departamentos y oficinas en Córdoba Capital y provincia. Camión, ayudantes para carga y descarga y cotizaciones por WhatsApp.",
    url: "https://www.movibox.com.ar/mudanzas",
    images: [
      {
        url: "https://www.movibox.com.ar/images/header/flota.webp",
        alt: "Flota de Movibox para mudanzas en Córdoba Capital y provincia",
      },
    ],
  },
};

const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";
const primaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-secondary px-6 text-sm font-bold text-white shadow-card transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-secondary-600 hover:shadow-card-hover active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const secondaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-bold text-secondary-foreground shadow-card transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary-600 hover:shadow-card-hover active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-primary bg-white px-6 text-sm font-bold text-primary shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const googleReviewsUrl = "https://share.google/HgF8uA5kwawwJXYdq";

const reviews = [
  {
    inicial: "L",
    name: "Ludmila Bustos",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "¡Excelente el servicio!!! Nos encantó, los chicos cargaron y embalaron todo con mucho cuidado. El camión un lujo, están muy bien preparados y se nota que tienen muchísima experiencia. Muchas gracias por todo 🙌🏻",
    rating: 5,
    googleUrl: googleReviewsUrl,
  },
  {
    inicial: "P",
    name: "Pedro César Costa",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "¡Excelente, muy rápido, eficiente, el camión mucho espacio y los chicos trataron todo con mucho cuidado. Muy recomendable!!!",
    rating: 5,
    googleUrl: googleReviewsUrl,
  },
  {
    inicial: "P",
    name: "Pilar Fourcade",
    origin: "Local Guide · Reseña en Google",
    text: "Lo busqué siguiendo la referencia de una empresa chilena impecable y estuvieron más que a la altura: celeridad en la respuesta, comunicación clara, organización de logística a medida y un equipazo prolijo y educado en la jornada. Hicimos 3 servicios en uno con profesionalismo y buen precio. Y todo muy cuidado!",
    rating: 5,
    googleUrl: googleReviewsUrl,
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
const pasos = [
  {
    step: "1",
    title: "Nos contactás por WhatsApp",
    description: "Iniciamos la conversación para conocer qué necesitás.",
    icon: MessageCircle,
  },
  {
    step: "2",
    title: "Nos contás los detalles",
    description: "Compartinos qué trasladás, el origen, el destino y la fecha.",
    icon: PackageCheck,
  },
  {
    step: "3",
    title: "Presupuestamos y coordinamos",
    description:
      "Te enviamos el presupuesto y coordinamos la fecha del servicio.",
    icon: CalendarDays,
  },
  {
    step: "4",
    title: "Realizamos la mudanza",
    description:
      "Hacemos la carga, el traslado y la descarga según lo coordinado.",
    icon: Truck,
  },
];

const faqItems = [
  {
    question: "¿Qué incluye el servicio de mudanza?",
    answer:
      "Incluye camión, personal para carga y descarga, organización del traslado y protección de muebles con mantas, film, fajas y herramientas.",
  },
  {
    question: "¿Los ayudantes están incluidos?",
    answer:
      "Sí, el servicio contempla personal para la carga y descarga. Coordinamos el trabajo según lo que necesitás trasladar.",
  },
  {
    question: "¿Cómo se calcula el precio?",
    answer:
      "En Córdoba Capital hay una tarifa por hora. Para otros recorridos, el presupuesto se define según el trayecto y las características de la mudanza.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.movibox.com.ar/mudanzas#webpage",
      name: "Mudanzas en Córdoba Capital y Provincia",
      description:
        "Mudanzas de casas, departamentos y oficinas en Córdoba Capital y provincia, con cotizaciones por WhatsApp.",
      url: "https://www.movibox.com.ar/mudanzas",
      primaryImageOfPage: "https://www.movibox.com.ar/images/header/flota.webp",
      mainEntity: {
        "@id": "https://www.movibox.com.ar/#movingcompany",
      },
    },
    {
      "@type": "Service",
      "@id": "https://www.movibox.com.ar/mudanzas#residential-moving",
      name: "Mudanzas Residenciales en Córdoba",
      description:
        "Mudanzas de casas y departamentos en Córdoba Capital y provincia, con camión y ayudantes para carga y descarga.",
      serviceType: "Mudanzas residenciales",
      areaServed: [
        { "@type": "City", name: "Córdoba Capital" },
        { "@type": "State", name: "Provincia de Córdoba" },
      ],
      provider: {
        "@id": "https://www.movibox.com.ar/#movingcompany",
      },
      telephone: "+5493512586221",
    },
    {
      "@type": "Service",
      "@id": "https://www.movibox.com.ar/mudanzas#commercial-moving",
      name: "Mudanzas Comerciales en Córdoba",
      description:
        "Mudanzas de oficinas y locales en Córdoba Capital y provincia.",
      serviceType: "Mudanzas comerciales",
      areaServed: [
        { "@type": "City", name: "Córdoba" },
        { "@type": "State", name: "Córdoba" },
      ],
      provider: {
        "@id": "https://www.movibox.com.ar/#movingcompany",
      },
      telephone: "+5493512586221",
    },
    {
      "@type": "FAQPage",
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
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.movibox.com.ar/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Mudanzas en Córdoba",
          item: "https://www.movibox.com.ar/mudanzas",
        },
      ],
    },
  ],
};

export default function MudanzasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <main className="flex min-h-screen flex-col overflow-x-hidden bg-background">
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative flex min-h-[95svh] items-center overflow-hidden bg-primary pt-24">
          <Image
            src="/images/header/flota.webp"
            alt="Vehículos de Movibox para realizar mudanzas en Córdoba Capital y provincia"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            quality={60}
          />

          <div className="absolute inset-0 bg-black/60" />

          <div
            className={`${containerWidth} relative z-10 pb-32 pt-16 sm:pb-28 md:pb-24`}
          >
            <div className="flex flex-col items-start text-left md:items-start md:text-left">
              <div className="w-full space-y-5 md:max-w-2xl">
                <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
                  Mudanzas en Córdoba
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
                  Mudanzas de casas, departamentos y oficinas en Córdoba Capital
                  y provincia, con camión, ayudantes y protección para tus
                  muebles. Pedí tu presupuesto por WhatsApp.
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
        {/* =====================================================
            QUÉ INCLUYE TU MUDANZA
        ====================================================== */}
        <section
          id="que-incluye"
          className="scroll-mt-20 bg-background py-16 md:py-20"
        >
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Qué incluye tu mudanza
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Hacemos mudanzas en Córdoba con camión, ayudantes, herramientas,
                carro y mantas, más servicio de embalaje opcional. Tomamos
                recaudos para proteger tus muebles y cuidar cada detalle de
                principio a fin.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="flex h-full flex-col rounded-lg bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <benefit.icon className="mb-4 h-10 w-10 text-secondary" />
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
            VEHÍCULOS DE MOVIBOX
        ====================================================== */}
        <section id="camion" className="scroll-mt-20 bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Vehículos de Movibox
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Contamos con camión para realizar mudanzas y traslados. Consultá
                qué servicio se adapta al volumen de tus pertenencias.
              </p>
            </div>

            <div className="mx-auto max-w-3xl">
              <article className="overflow-hidden rounded-lg bg-background shadow-md transition-shadow duration-300 hover:shadow-xl">
                <VehicleImageCarousel initialIndex={1} />

                <div className="p-6 md:p-8">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-primary">
                    Organizamos el traslado y tomamos recaudos para proteger tus
                    muebles.
                  </h3>

                  <ul className="mb-6 space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Protección para tus muebles</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>
                        Mantas, film, fajas y herramientas para proteger y
                        sujetar muebles
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Carga segura durante el traslado</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Cuidado en cada detalle</span>
                    </li>
                  </ul>

                  <WhatsAppConversionLink
                    href="https://wa.me/5493512586221?text=Hola%20%F0%9F%91%8B%2C%20quer%C3%ADa%20consultar%20por%20una%20mudanza.%20%C2%BFMe%20cuentan%20c%C3%B3mo%20trabajan%20y%20me%20pasan%20un%20presupuesto%3F"
                    className={`${primaryButtonClass} w-full`}
                  >
                    <Image
                      src={wsp}
                      alt="WhatsApp"
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain"
                    />
                    Presupuesto por WhatsApp
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </WhatsAppConversionLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            ASÍ TRABAJAMOS TU MUDANZA
        ====================================================== */}

        <section className="bg-background py-16 md:py-20">
          <div className={containerWidth}>
            {/* TÍTULO */}
            <div className="mb-12 text-center md:mb-14">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                ¿Cómo agendar tu mudanza?
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Organizamos tu mudanza en tres simples pasos para que no tengas
                que preocuparte por nada.
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              {/* CONTENEDOR DE TARJETAS Y CONECTORES */}
              <div className="relative">
                {/* LÍNEAS DESKTOP */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 544"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
                >
                  {/* PASO 1 → PASO 2 */}
                  <path
                    d="M396 80 H668 Q748 80 748 160 V192"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />

                  {/* PASO 2 → PASO 3 */}
                  <path
                    d="M748 352 V384 Q748 464 668 464 H396"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />

                  {/* PUNTOS DE CONEXIÓN */}
                  <circle cx="396" cy="80" r="4" fill="#FF6A13" />
                  <circle cx="748" cy="192" r="4" fill="#FF6A13" />
                  <circle cx="748" cy="352" r="4" fill="#FF6A13" />
                  <circle cx="396" cy="464" r="4" fill="#FF6A13" />
                </svg>

                {/* TARJETAS */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[44%_56%] lg:grid-rows-[160px_160px_160px] lg:gap-y-8">
                  {/* PASO 1 */}
                  <article className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-1 lg:row-start-1 lg:w-[90%]">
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
                      Llamanos o escribinos por WhatsApp para contarnos qué tipo
                      de mudanza necesitás.
                    </p>
                  </article>

                  {/* CONECTOR MÓVIL */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1.5 lg:hidden"
                  >
                    <div className="h-2 w-2 rounded-full bg-secondary" />
                    <div className="h-7 w-0 border-l-2 border-dashed border-primary/35" />
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
                  </div>

                  {/* PASO 2 */}
                  <article className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-2 lg:row-start-2 lg:w-[90%] lg:justify-self-end">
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
                      Coordinamos el origen, el destino, qué necesitás trasladar
                      y la fecha de tu mudanza.
                    </p>
                  </article>

                  {/* CONECTOR MÓVIL */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1.5 lg:hidden"
                  >
                    <div className="h-2 w-2 rounded-full bg-secondary" />
                    <div className="h-7 w-0 border-l-2 border-dashed border-primary/35" />
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
                  </div>

                  {/* PASO 3 */}
                  <article className="flex min-h-[160px] w-full flex-col justify-center rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-start-1 lg:row-start-3 lg:w-[90%]">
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
                </div>
              </div>

              {/* CONECTOR FINAL MÓVIL */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center pb-1 pt-1.5 lg:hidden"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-secondary/80" />
                <div className="h-5 w-0 border-l-2 border-dashed border-primary/30" />
              </div>

              {/* BOTÓN WHATSAPP */}
              <div className="mt-3 flex justify-center lg:mt-10">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221?text=Hola%2C%20quiero%20consultar%20por%20una%20mudanza.%20Necesito%20un%20presupuesto."
                  className={primaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain"
                  />
                  Consultar por mi mudanza
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* CTA FINAL - PEDÍ TU PRESUPUESTO */}
        {/* ================================================== */}
        <section className="w-full overflow-hidden bg-primary py-14 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
              {/* TEXTO */}
              <div className="flex flex-col items-center text-center text-white md:items-start md:text-left">
                <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                  MOVIBOX · CÓRDOBA
                </span>

                <h2 className="max-w-xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                  Tu próxima mudanza,
                  <span className="block">en buenas manos.</span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 md:text-base">
                  Mudanzas, fletes y guardamuebles en Córdoba. Contanos qué
                  necesitás y te indicamos el servicio adecuado.
                </p>

                {/* BOTÓN */}
                <div className="mt-6">
                  <WhatsAppConversionLink
                    href="https://wa.me/5493512586221?text=Hola%2C%20quiero%20consultar%20por%20mudanzas%2C%20fletes%20o%20guardamuebles%20en%20C%C3%B3rdoba.%20%C2%BFMe%20pasan%20un%20presupuesto%3F"
                    className={`${homeButtonClass} bg-secondary text-secondary-foreground hover:bg-secondary/90`}
                  >
                    Pedí un presupuesto
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </WhatsAppConversionLink>
                </div>
              </div>

              {/* IMAGEN */}
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[480px] overflow-hidden rounded-xl shadow-xl md:ml-auto">
                <Image
                  src="/images/personal/team.jpg"
                  alt="Vehículo de Movibox preparado para transportar muebles y pertenencias"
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
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-8 text-center md:mb-10">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Lo que dicen nuestros clientes
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Opiniones reales de clientes que confiaron en Movibox.
              </p>
            </div>

            <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <Link
                  key={`${review.name}-${index}`}
                  href={review.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver la reseña de ${review.name} en Google`}
                  className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-background p-5 shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg md:p-6">
                    <div className="mb-3 flex items-center gap-1">
                      {Array.from({ length: review.rating }).map(
                        (_, starIndex) => (
                          <Star
                            key={starIndex}
                            className="h-4 w-4 fill-secondary text-secondary"
                          />
                        ),
                      )}
                    </div>

                    <p className="flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                      “{review.text}”
                    </p>

                    <div className="mt-4 border-t border-slate-200 pt-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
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
            PRECIOS Y PRESUPUESTOS CLAROS
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Precios y presupuestos claros
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                El costo se define según el recorrido y las características de
                la mudanza. Consultá{" "}
                <Link
                  href="/precios-mudanzas"
                  className="font-bold underline underline-offset-4"
                >
                  los precios de mudanzas
                </Link>{" "}
                o si necesitás guardar muebles entre dos fechas, conocé el{" "}
                <Link
                  href="/guardamuebles"
                  className="font-bold underline underline-offset-4"
                >
                  guardamuebles de Movibox
                </Link>
                .
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
              <article className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
                <Clock3 className="mb-4 h-10 w-10 text-secondary" />
                <h3 className="text-xl font-bold text-primary">
                  Dentro de Córdoba Capital
                </h3>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-slate-600">
                  Consultá la tarifa por hora vigente y qué contempla el
                  servicio.
                </p>
                <div className="mt-auto w-full sm:w-auto">
                  <Link href="/precios-mudanzas" className={primaryButtonClass}>
                    Ver precios de mudanzas
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
                <MapPin className="mb-4 h-10 w-10 text-secondary" />
                <h3 className="text-xl font-bold text-primary">
                  Otras localidades
                </h3>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-slate-600">
                  El presupuesto se prepara según el recorrido y los detalles de
                  tu mudanza.
                </p>
                <div className="mt-auto w-full sm:w-auto">
                  <WhatsAppConversionLink
                    href="https://wa.me/5493512586221?text=Hola%2C%20quiero%20consultar%20un%20presupuesto%20para%20una%20mudanza%20fuera%20de%20C%C3%B3rdoba%20Capital.%20%C2%BFMe%20pasan%20un%20presupuesto%3F"
                    className={secondaryButtonClass}
                  >
                    <Image
                      src={wsp}
                      alt="WhatsApp"
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain"
                    />
                    Presupuesto por WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </WhatsAppConversionLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            PREGUNTAS FRECUENTES
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Preguntas frecuentes
              </h2>
            </div>

            <FAQ faqs={faqItems} />
          </div>
        </section>

        {/* =====================================================
            CTA FINAL
        ====================================================== */}
        <section className="w-full overflow-hidden bg-primary py-14 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mx-auto max-w-3xl text-center text-white">
              <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                MOVIBOX · CÓRDOBA
              </span>
              <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                ¿Listo para organizar tu mudanza?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
                Contanos origen, destino y qué necesitás trasladar. Te enviamos
                el presupuesto y coordinamos por WhatsApp.
              </p>
              <div className="mt-6 flex justify-center">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221?text=Hola%2C%20quiero%20solicitar%20un%20presupuesto%20para%20una%20mudanza%20en%20C%C3%B3rdoba.%20%C2%BFMe%20pueden%20cotizar%3F"
                  className={secondaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={24}
                    height={24}
                    className="h-5 w-5 object-contain"
                  />
                  Presupuesto por WhatsApp
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
