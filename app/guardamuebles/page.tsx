import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  Hammer,
  Home,
  PackageCheck,
  Sofa,
} from "lucide-react";

import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { ImageCarousel } from "@/components/image-carousel";
import { SpaceCalculator } from "@/components/SpaceCalculator";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { STORAGE_MONTHLY_PLANS } from "@/lib/commercial-data";

import image_header from "@/public/galpon.webp";
import headerchacra from "@/public/images/header/headerchacra.webp";
import wsp from "@/public/images/iconos/wsp.png";
import box from "@/public/images/guardamuebles/box.jpg";
import box2 from "@/public/images/guardamuebles/box2.jpeg";

const siteUrl = "https://www.movibox.com.ar";
const pageUrl = `${siteUrl}/guardamuebles`;
const ogImage = `${siteUrl}/images/header/headerchacra.webp`;
const orgId = `${siteUrl}/#movingcompany`;
const webpageId = `${pageUrl}#webpage`;
const serviceId = `${pageUrl}#service`;
const breadcrumbId = `${pageUrl}#breadcrumb`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Guardamuebles en Córdoba | Alquiler mensual | Movibox",
  description:
    "Guardamuebles en Córdoba con espacios individuales de 5, 10 y 15 m³. Alquiler mensual para guardar muebles y pertenencias. Consultá disponibilidad.",
  alternates: {
    canonical: pageUrl,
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
    url: pageUrl,
    title: "Guardamuebles en Córdoba | Alquiler mensual | Movibox",
    description:
      "Encontrá el espacio que necesitás para guardar tus muebles y pertenencias. Opciones de 5, 10 y 15 m³ con contratación mensual.",
    images: [
      {
        url: ogImage,
        width: 1536,
        height: 1024,
        alt: "Instalaciones de guardamuebles de Movibox en Córdoba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guardamuebles en Córdoba | Movibox",
    description:
      "Espacios individuales de 5, 10 y 15 m³ con contratación mensual.",
    images: [ogImage],
  },
};

const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";

const primaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-sm font-bold text-white shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-secondary-600 hover:shadow-none active:translate-y-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";

const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary bg-white px-6 text-sm font-bold text-primary shadow-none transition-all duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:stroke-[1.8] hover:-translate-y-px hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-secondary/35 focus-visible:ring-offset-2";

const casosUso = [
  {
    icon: Hammer,
    title: "Durante una refacción",
    description:
      "Liberá ambientes y guardá tus muebles mientras trabajás en la renovación de tu casa.",
  },
  {
    icon: Home,
    title: "Entre dos viviendas",
    description:
      "Si tenés que dejar tu casa antes de ingresar a la nueva, podés guardar tus pertenencias durante ese período.",
  },
  {
    icon: Sofa,
    title: "Cuando te falta espacio",
    description:
      "Guardá muebles, electrodomésticos, cajas y otras pertenencias que hoy ocupan lugar en tu casa.",
  },
  {
    icon: Clock3,
    title: "Por períodos prolongados",
    description:
      "Si necesitás liberar espacio durante varios meses, consultá por las opciones de contratación mensual.",
  },
];

const faqItems = [
  {
    question: "¿Qué tamaños de espacios tienen?",
    answer:
      "Contamos con opciones de 5, 10 y 15 m³. Podés consultar el calculador de espacios para conocer las dimensiones y elegir la alternativa que mejor se adapte a tus pertenencias.",
  },
  {
    question: "¿Cómo se organizan los espacios?",
    answer:
      "Cada cliente cuenta con un espacio separado para guardar sus pertenencias. El acceso es restringido y controlado, y solamente el cliente puede ingresar a su espacio.",
  },
  {
    question: "¿Cómo queda registrado lo que dejo guardado?",
    answer:
      "Las pertenencias que ingresan al depósito quedan declaradas en un contrato. De esta manera, se registra qué cosas estás dejando almacenadas.",
  },
  {
    question: "¿Qué puedo guardar?",
    answer:
      "Podés consultar por el almacenamiento de muebles, electrodomésticos, herramientas, cajas y otras pertenencias. Los elementos deben quedar declarados en el contrato.",
  },
  {
    question: "¿Cuánto cuesta el guardamuebles?",
    answer:
      "El alquiler es mensual y el precio depende del volumen del espacio que necesites: 5, 10 o 15 m³. Consultanos para confirmar disponibilidad y condiciones de contratación.",
  },
  {
    question: "¿Puedo guardar mis cosas entre dos alquileres?",
    answer:
      "Sí. Podés utilizar el guardamuebles si tenés que entregar tu vivienda actual antes de poder ingresar a la nueva. Consultanos para coordinar el almacenamiento.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": webpageId,
      name: "Guardamuebles en Córdoba",
      description:
        "Alquiler mensual de guardamuebles en Córdoba Capital y Provincia de Córdoba, con espacios separados para cada cliente.",
      url: pageUrl,
      inLanguage: "es-AR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": orgId },
      mainEntity: { "@id": serviceId },
      breadcrumb: { "@id": breadcrumbId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImage,
        width: 1536,
        height: 1024,
      },
    },
    {
      "@type": "Service",
      "@id": serviceId,
      name: "Alquiler mensual de guardamuebles",
      serviceType: "Almacenamiento de muebles y pertenencias",
      description:
        "Espacios individuales de guardamuebles con contratación mensual en Córdoba.",
      url: pageUrl,
      provider: {
        "@id": orgId,
      },
      areaServed: [
        { "@type": "City", name: "Córdoba Capital" },
        { "@type": "State", name: "Provincia de Córdoba" },
      ],
      offers: STORAGE_MONTHLY_PLANS.map((plan) => ({
        "@type": "Offer",
        name: `Guardamuebles ${plan.volumeM3} m³ por mes`,
        price: plan.monthlyPriceARS,
        priceCurrency: "ARS",
        itemOffered: {
          "@type": "Service",
          name: `Espacio de guardamuebles de ${plan.volumeM3} m³`,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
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
          name: "Guardamuebles en Córdoba",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": webpageId },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function GuardamueblesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex min-h-screen flex-col overflow-x-hidden bg-background">
        {/* HERO */}
        <section className="relative flex min-h-[95svh] items-center overflow-hidden bg-primary pt-24">
          <Image
            src={image_header}
            alt="Instalaciones de guardamuebles de Movibox en Córdoba"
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
                <h1 className="text-4xl font-black leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-6xl">
                  Guardamuebles en Córdoba
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
                  Guardá tus muebles y pertenencias en un espacio propio. Elegí
                  entre opciones de 5, 10 y 15 m³ con contratación mensual.
                </p>

                <div className="flex w-full justify-center pt-4 md:justify-start md:pt-2">
                  <HeroButtons
                    whatsappMessage="Hola, quiero consultar por un guardamuebles en Córdoba. ¿Me pasan información y disponibilidad?"
                    whatsappLabel="Consultar disponibilidad"
                  />
                </div>
              </div>
            </div>
          </div>

          <Link
            href="#calcula-tu-espacio"
            aria-label="Bajar a calcular tu espacio"
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 md:bottom-8"
          >
            <ChevronDown className="h-10 w-10 animate-bounce text-white/80" />
          </Link>
        </section>

        {/* CALCULADOR DE ESPACIO */}
        <SpaceCalculator />

        {/* SERVICIO DE RETIRO, ALMACENAMIENTO Y DEVOLUCIÓN */}
       
<section className="bg-background py-16 md:py-20">
  <div className={containerWidth}>
    {/* TÍTULO */}
    <div className="mb-12 text-center md:mb-14">
      <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
        ¿Tenés que dejar tu casa antes de entrar a la nueva?
      </h2>

      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
        Si las fechas de tu mudanza no coinciden, podés retirar tus
        pertenencias, guardarlas en un espacio separado y coordinar la
        devolución cuando estés listo.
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
                RETIRO
              </span>
            </div>

            <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
              Retiramos tus cosas
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Coordinamos la búsqueda de tus muebles, cajas y pertenencias,
              según disponibilidad y presupuesto.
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
                ALMACENAMIENTO
              </span>
            </div>

            <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
              Guardamos tus cosas
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Tus pertenencias quedan en un espacio separado, con
              contratación mensual y registro mediante contrato.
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
                DEVOLUCIÓN
              </span>
            </div>

            <h3 className="mt-4 text-xl font-black text-primary sm:text-2xl">
              Te las devolvemos
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Cuando tengas tu nueva vivienda lista, coordinamos la
              devolución de tus pertenencias a tu domicilio.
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

      {/* BOTÓN */}
      <div className="mt-3 flex justify-center lg:mt-10">
        <WhatsAppConversionLink
          href="https://wa.me/5493512586221?text=Hola%2C%20necesito%20dejar%20mi%20casa%20antes%20de%20entrar%20a%20la%20nueva%20y%20quiero%20consultar%20por%20retiro%2C%20guardado%20y%20devoluci%C3%B3n."
          className={primaryButtonClass}
        >
          <Image
            src={wsp}
            alt="WhatsApp"
            width={22}
            height={22}
            className="h-5 w-5 object-contain brightness-0 invert"
          />

          Consultar por este servicio

          <ArrowRight className="h-4 w-4 shrink-0" />
        </WhatsAppConversionLink>
      </div>

    </div>
  </div>
</section>


        {/* NUESTROS BOX */}
        <section className="bg-white py-16 md:py-20">
          <div className={containerWidth}>
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-4 text-left lg:col-span-5">
                <h2 className="text-3xl font-black leading-tight text-primary sm:text-4xl">
                  Un espacio propio para tus pertenencias
                </h2>

                <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                  Cada cliente cuenta con un espacio separado para guardar sus
                  cosas. El acceso es restringido y controlado, y las
                  pertenencias quedan declaradas en un contrato.
                </p>

                <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                  Elegí el volumen que necesitás y consultanos para encontrar la
                  opción adecuada para tus muebles y pertenencias.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl shadow-md lg:col-span-7">
                <ImageCarousel
                  images={[
                    {
                      src: box2.src,
                      alt: "Espacio de guardamuebles de Movibox",
                    },
                    {
                      src: box.src,
                      alt: "Instalaciones de guardamuebles de Movibox en Córdoba",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section className="bg-background py-16 md:py-20">
          <div className={containerWidth}>
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-4xl">
                Conocé nuestras instalaciones
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
                Estamos en Córdoba Capital
              </p>
            </div>

            <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
              <div className="overflow-hidden rounded-xl shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={headerchacra}
                    alt="Instalaciones de Movibox en Córdoba Capital"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="min-h-[300px] overflow-hidden rounded-xl shadow-md lg:min-h-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d108977.01611261496!2d-64.1896443!3d-31.3994723!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432bdd7b0e45ee3%3A0x9ead673f81a48c44!2sMovibox%20mudanzas%20y%20guardamuebles!5e0!3m2!1ses!2sar!4v1787425038224!5m2!1ses!2sar"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full"
                  title="Ubicación de Movibox Guardamuebles en Córdoba"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SITUACIONES DE USO */}
        <section className="bg-white py-16 md:py-20">
          <div className={containerWidth}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                ¿Cuándo necesitás un guardamuebles?
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Una alternativa práctica cuando necesitás liberar espacio o
                guardar tus pertenencias por un tiempo.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {casosUso.map((item) => (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-lg bg-background p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <item.icon className="mb-4 h-9 w-9 text-secondary" />

                  <h3 className="text-lg font-bold text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="h-[3px] w-9 rounded-full bg-secondary" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="bg-background py-16 md:py-20">
          <div className={containerWidth}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Preguntas frecuentes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Te contamos lo que necesitás saber antes de contratar tu
                espacio.
              </p>
            </div>

            <FAQ faqs={faqItems} />
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="w-full overflow-hidden bg-primary py-14 md:py-20">
          <div className={containerWidth}>
            <div className="mx-auto max-w-3xl text-center text-white">
              <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                MOVIBOX · GUARDAMUEBLES EN CÓRDOBA
              </span>

              <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                Encontrá el espacio que necesitás
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
                Contanos qué necesitás guardar y te ayudamos a elegir el box
                adecuado para tus muebles y pertenencias.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221?text=Hola%2C%20quiero%20consultar%20por%20un%20guardamuebles%20en%20C%C3%B3rdoba.%20Necesito%20informaci%C3%B3n%20sobre%20precios%20y%20disponibilidad."
                  className={primaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain brightness-0 invert"
                  />
                  Consultar por WhatsApp
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>

                <Link href="/mudanzas" className={outlineButtonClass}>
                  Conocer servicio de mudanzas
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
