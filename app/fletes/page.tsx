import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  MapPin,
  PackageCheck,
  Star,
  Truck,
  UsersRound,
} from "lucide-react";
import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { VehicleImageCarousel } from "@/components/vehicle-image-carousel";
import wsp from "@/public/images/iconos/wsp.png";

const pageUrl = "https://www.movibox.com.ar/fletes";
const googleReviewsUrl = "https://share.google/HgF8uA5kwawwJXYdq";

const whatsappMessage =
  "Hola, quiero consultar por un flete en Córdoba. ¿Me pasan un presupuesto?";

export const metadata: Metadata = {
  title: "Fletes y Minifletes en Córdoba | Movibox",
  description:
    "Traslados en Córdoba para objetos puntuales, muebles y cargas de distintos tamaños. Consultá por un ayudante para carga y descarga.",
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "Fletes y Minifletes en Córdoba | Movibox",
    description:
      "Coordinamos traslados en Córdoba para cargas chicas o voluminosas. También podés sumar un ayudante para carga y descarga.",
    images: ["https://www.movibox.com.ar/images/header/flota.webp"],
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Movibox Mudanzas",
    title: "Fletes y Minifletes en Córdoba | Movibox",
    description:
      "Coordinamos traslados en Córdoba para cargas chicas o voluminosas. También podés sumar un ayudante para carga y descarga.",
    url: pageUrl,
    images: [
      {
        url: "https://www.movibox.com.ar/images/header/flota.webp",
        alt: "Servicio de fletes y minifletes de Movibox en Córdoba",
      },
    ],
  },
};

const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";
const primaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-sm font-bold text-white shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-secondary-600 hover:shadow-none active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const secondaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary-600 hover:shadow-none active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";
const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary bg-white px-6 text-sm font-bold text-primary shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      name: "Fletes y minifletes en Córdoba",
      description:
        "Traslados en Córdoba para objetos puntuales, muebles y cargas de distintos tamaños, con opción de sumar un ayudante.",
      url: pageUrl,
      primaryImageOfPage: "https://www.movibox.com.ar/images/header/flota.webp",
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#fletes`,
      name: "Fletes y minifletes en Córdoba",
      description:
        "Traslados en Córdoba Capital y Provincia de Córdoba para objetos puntuales, muebles y cargas de distintos tamaños, con opción de sumar un ayudante.",
      serviceType: "Fletes y minifletes",
      areaServed: [
        { "@type": "City", name: "Córdoba Capital" },
        { "@type": "State", name: "Provincia de Córdoba" },
      ],
      provider: { "@id": "https://www.movibox.com.ar/#movingcompany" },
      telephone: "+5493512586221",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.movibox.com.ar",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Flete",
          item: pageUrl,
        },
      ],
    },
  ],
};

const reviews = [
  {
    inicial: "L",
    name: "Ludmila Bustos",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "Excelente el servicio. Los chicos cargaron y embalaron todo con mucho cuidado.",
    rating: 5,
    googleUrl: "https://maps.app.goo.gl/PsUtQbGTV6SiYhsG9",
  },
  {
    inicial: "P",
    name: "Pedro César Costa",
    origin: "Cliente de Movibox · Reseña en Google",
    text: "Excelente, muy rápido y eficiente. Trataron todo con mucho cuidado.",
    rating: 5,
    googleUrl: "https://maps.app.goo.gl/FUxGnmCGp4zV8smr8",
  },
];

const loads = [
  {
    title: "Electrodomésticos",
    description: "Heladeras, lavarropas y cocinas.",
    image: "/images/header/flota.webp",
    alt: "Carga de electrodomésticos para su traslado",
  },
  {
    title: "Muebles",
    description: "Sillones, camas, mesas y placares.",
    image: "/images/webimages/hombre_subiendo_caja.webp",
    alt: "Carga de muebles y cajas para un traslado",
  },
  {
    title: "Compras",
    description: "Trasladamos productos adquiridos en comercios.",
    image: "/images/webimages/pexels-tima-miroshnichenko-6169181.webp",
    alt: "Preparación de una entrega de compras",
  },
  {
    title: "Mercadería",
    description: "Cajas, bultos y cargas comerciales.",
    image: "/images/webimages/hombre_subiendo_caja.webp",
    alt: "Carga de cajas para su traslado",
  },
];

const pasos = [
  {
    step: "1",
    title: "Nos contás qué necesitás",
    description: "Compartinos qué necesitás trasladar.",
    icon: PackageCheck,
  },
  {
    step: "2",
    title: "Evaluamos y cotizamos",
    description:
      "Consideramos origen, destino, tipo de carga y si necesitás ayudantes para pasarte un presupuesto.",
    icon: MapPin,
  },
  {
    step: "3",
    title: "Coordinamos el traslado",
    description: "Coordinamos el servicio y realizamos el traslado acordado.",
    icon: Truck,
  },
];

const faqs = [
  {
    question: "¿Cuánto cuesta contratar un flete?",
    answer:
      "El costo depende de la modalidad y las características del trabajo. Escribinos con los detalles para pedir un presupuesto.",
  },
  {
    question: "¿Cómo se cotiza el precio por hora?",
    answer:
      "En los trabajos por hora, el tiempo del servicio determina el costo. Contanos qué necesitás para consultar.",
  },
  {
    question: "¿Cómo se cotiza por traslado?",
    answer: (
      <>
        Cotizamos según el origen, el destino y el volumen de la carga. Para mudanzas completas, conocé nuestro{" "}
        <Link href="/mudanzas" className="font-bold underline underline-offset-4">
          servicio de mudanzas
        </Link>
        . Si necesitás guardar muebles temporalmente, consultá por{" "}
        <Link href="/guardamuebles" className="font-bold underline underline-offset-4">
          guardamuebles
        </Link>
        .
      </>
    ),
  },
  {
    question: "¿Puedo contratar ayudantes?",
    answer:
      "Sí, podés solicitar ayudantes para cargar y descargar, según las necesidades de cada trabajo.",
  },
  {
    question: "¿Qué tipo de objetos transportan?",
    answer:
      "Trasladamos heladeras, lavarropas, cocinas, muebles, compras de comercios, cajas, bultos y cargas comerciales.",
  },
  {
    question: "¿Realizan fletes dentro de Córdoba Capital?",
    answer:
      "Sí, realizamos fletes en Córdoba Capital. Consultanos por tu recorrido.",
  },
  {
    question: "¿Puedo solicitar un flete para una compra?",
    answer:
      "Sí, trasladamos compras de muebles y electrodomésticos desde comercios.",
  },
  {
    question: "¿Cómo puedo consultar disponibilidad?",
    answer:
      "Escribinos por WhatsApp con el origen, destino y lo que necesitás trasladar.",
  },
];

export default function FletesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex min-h-screen flex-col overflow-x-hidden bg-background">
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative flex min-h-[95svh] items-center overflow-hidden bg-primary pt-24">
          <Image
            src="/images/header/flota.webp"
            alt="Vehículo de Movibox preparado para realizar fletes"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            quality={60}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[85%] bg-gradient-to-r from-black/70 via-black/40 to-transparent"
          />

          <div className={`${containerWidth} relative z-10 pb-24 pt-16`}>
            <div className="flex flex-col items-start text-left md:items-start md:text-left">
              <div className="space-y-5 md:max-w-2xl">
                <h1 className="text-4xl font-black leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-6xl">
                  Fletes y minifletes en Córdoba
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
                  Trasladamos muebles, electrodomésticos, compras y mercadería.
                  Con chofer incluido y ayudantes según lo que necesites
                  trasladar.
                </p>

                <div className="w-full pt-1">
                  <HeroButtons
                    whatsappMessage={whatsappMessage}
                    whatsappLabel="Presupuesto por WhatsApp"
                  />
                </div>
              </div>
            </div>
          </div>

          <Link
            href="#cargas"
            aria-label="Bajar a los tipos de carga"
            className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronDown className="h-10 w-10 animate-bounce text-white/80" />
          </Link>
        </section>

        {/* =====================================================
            TIPOS DE CARGA
        ====================================================== */}
        <section
          id="cargas"
          className="scroll-mt-20 bg-background py-16 md:py-20"
        >
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Una opción para cada tipo de carga
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {loads.map((item) => (
                <article
                  key={item.title}
                  className="flex h-full flex-col overflow-hidden rounded-lg bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      unoptimized={item.image.startsWith("https://")}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 40vw, 27vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <div className="h-[3px] w-9 rounded-full bg-secondary" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CÓMO COTIZAMOS TU FLETE
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                ¿Cómo cotizamos tu flete?
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Cotizamos tu flete según las características de cada trabajo.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
              <article className="flex flex-col items-center rounded-lg bg-background p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
                <Clock3 className="mb-4 h-10 w-10 text-secondary" />
                <h3 className="text-xl font-bold text-primary">Por hora</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Ideal para trabajos donde el tiempo de servicio determina el
                  costo.
                </p>
                <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
              </article>

              <article className="flex flex-col items-center rounded-lg bg-background p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
                <MapPin className="mb-4 h-10 w-10 text-secondary" />
                <h3 className="text-xl font-bold text-primary">Por traslado</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Cotizamos según el origen, el destino y el volumen de la carga. Para mudanzas completas, conocé nuestro{" "}
                  <Link href="/mudanzas" className="font-bold underline underline-offset-4">servicio de mudanzas</Link>. Si necesitás guardar muebles temporalmente, consultá por{" "}
                  <Link href="/guardamuebles" className="font-bold underline underline-offset-4">guardamuebles</Link>.
                </p>
                <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
              </article>
            </div>

            <div className="mx-auto mt-5 max-w-4xl">
              <article className="flex flex-col items-center rounded-lg bg-background p-6 text-center shadow-md md:p-8">
                <UsersRound className="mb-3 h-10 w-10 text-secondary" />
                <h3 className="text-xl font-bold text-primary">
                  Ayudantes según lo que necesites
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Podés contratar el traslado con chofer o solicitar ayudantes
                  para cargar y descargar, dependiendo de las necesidades de cada
                  trabajo.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            NUESTRO VEHÍCULO
        ====================================================== */}
        <section id="vehiculo" className="scroll-mt-20 bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Nuestro vehículo
              </h2>
            </div>

            <div className="mx-auto max-w-3xl">
              <article className="overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                <VehicleImageCarousel />

                <div className="p-6 md:p-8">
                  <ul className="mb-6 space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Vehículos para trasladar distintos tipos de carga</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Carga protegida durante el viaje</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-secondary">✓</span>
                      <span>Chofer incluido; ayudante opcional</span>
                    </li>
                  </ul>

                  <WhatsAppConversionLink
                    href={`https://wa.me/5493512586221?text=${encodeURIComponent(whatsappMessage)}`}
                    className={`${primaryButtonClass} w-full`}
                  >
                    <Image
                      src={wsp}
                      alt="WhatsApp"
                      width={24}
                      height={24}
                      className="h-5 w-5 object-contain brightness-0 invert"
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
            COORDINÁ TU TRASLADO EN TRES PASOS
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Coordiná tu traslado en tres pasos
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {pasos.map((item) => (
                <article
                  key={item.step}
                  className="flex h-full flex-col items-center rounded-lg bg-background p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-base font-black text-secondary-foreground">
                    {item.step}
                  </div>
                  <item.icon className="mb-3 h-6 w-6 text-primary" />
                  <h3 className="text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            RESEÑAS DE CLIENTES
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-8 text-center md:mb-10">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Lo que dicen nuestros clientes
              </h2>
            </div>

            <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2">
              {reviews.map((review, index) => (
                <Link
                  key={`${review.name}-${index}`}
                  href={review.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver la reseña de ${review.name} en Google`}
                  className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-white p-5 shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg md:p-6">
                    <div className="mb-3 flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="h-4 w-4 fill-secondary text-secondary"
                        />
                      ))}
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
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver todas las reseñas de Movibox en Google"
                className={outlineButtonClass}
              >
                Ver todas nuestras reseñas en Google
                <ArrowRight className="h-4 w-4" />
              </a>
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

            <FAQ faqs={faqs} />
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
                ¿Necesitás coordinar un flete?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
                Contanos origen, destino y qué necesitás trasladar. Te pasamos
                un presupuesto y coordinamos por WhatsApp.
              </p>
              <div className="mt-6 flex justify-center">
                <WhatsAppConversionLink
                  href={`https://wa.me/5493512586221?text=${encodeURIComponent(whatsappMessage)}`}
                  className={secondaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={24}
                    height={24}
                    className="h-5 w-5 object-contain brightness-0 invert"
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
