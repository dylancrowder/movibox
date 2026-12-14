import React from "react";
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
  Truck,
} from "lucide-react";

import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { ImageCarousel } from "@/components/image-carousel";
import { SpaceCalculator } from "@/components/SpaceCalculator";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { STORAGE_MONTHLY_PLANS } from "@/lib/commercial-data";
import image_header from "@/public/galpon.webp";
import headerchacra from "@/public/images/header/headerchacra.webp";
import wsp from "@/public/images/iconos/whatsapp.webp";
import box from "@/public/images/guardamuebles/box.jpg";
import box2 from "@/public/images/guardamuebles/box2.jpeg";

export const metadata: Metadata = {
  title: "Alquiler de guardamuebles en Córdoba | Movibox",
  description:
    "Alquiler mensual de guardamuebles en Córdoba, en espacios separados para cada cliente. Opciones de 5, 10 y 15 m³ para muebles y pertenencias.",
  alternates: {
    canonical: "https://www.movibox.com.ar/guardamuebles",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Movibox Mudanzas",
    url: "https://www.movibox.com.ar/guardamuebles",
    title: "Alquiler de guardamuebles en Córdoba | Movibox",
    description:
      "Espacios separados para cada cliente, con acceso restringido y controlado y contratación mensual en Córdoba.",
    images: [
      {
        url: "https://www.movibox.com.ar/images/guardamuebles/box2.jpeg",
        alt: "Espacio de guardamuebles de Movibox en Córdoba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alquiler de guardamuebles en Córdoba | Movibox",
    description:
      "Espacios separados para cada cliente, con contratación mensual en Córdoba.",
    images: ["https://www.movibox.com.ar/images/guardamuebles/box2.jpeg"],
  },
};

const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";
const secondaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 text-sm font-bold text-secondary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";
const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary bg-white px-5 text-sm font-bold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";

const casosUso = [
  {
    icon: Hammer,
    title: "Guardar muebles por refacción",
    description:
      "Durante una refacción, podés consultar por un espacio mensual para guardar muebles y liberar ambientes de trabajo.",
  },
  {
    icon: Clock3,
    title: "Almacenamiento temporal",
    description:
      "Si las fechas de salida y entrada a una vivienda no coinciden, consultá disponibilidad para guardar tus pertenencias por mes.",
  },
  {
    icon: PackageCheck,
    title: "Almacenamiento de largo plazo",
    description:
      "Para guardar muebles durante más de un mes, consultá las condiciones de renovación y el volumen que necesitás.",
  },
  {
    icon: Home,
    title: "Cambio de vivienda",
    description:
      "Si todavía no podés ingresar a tu nueva vivienda, un espacio de guardamuebles puede servirte durante la transición.",
  },
  {
    icon: Sofa,
    title: "Muebles y pertenencias",
    description:
      "Consultá por el volumen disponible para guardar muebles, electrodomésticos, herramientas y cajas.",
  },
  {
    icon: Truck,
    title: "Almacenamiento durante una mudanza",
    description:
      "Si necesitás guardar tus cosas mientras coordinás un traslado, consultá los espacios y la contratación mensual.",
  },
];

const faqItems = [
  {
    question: "¿Cómo se organizan los espacios?",
    answer:
      "Cada cliente cuenta con un espacio separado. El lugar tiene acceso restringido y controlado, donde solamente el cliente puede ingresar.",
  },
  {
    question: "¿Cómo queda registrado lo que dejo guardado?",
    answer:
      "Las cosas que dejás en nuestro depósito quedan registradas en un contrato donde declarás las pertenencias que vas a guardar.",
  },
  {
    question: "¿Qué se puede guardar?",
    answer:
      "Se pueden consultar espacios para guardar muebles, electrodomésticos, herramientas, cajas y otras pertenencias, siempre declaradas en el contrato.",
  },
  {
    question: "¿Cuánto cuesta el guardamuebles?",
    answer:
      "Los precios mensuales publicados corresponden a espacios de 5, 10 y 15 m³. Escribinos para confirmar disponibilidad y las condiciones de contratación.",
  },
  {
    question: "¿Cómo es la contratación?",
    answer:
      "La contratación es mensual y se formaliza mediante un contrato con declaración de pertenencias. Para cotizar, contanos qué necesitás guardar y durante cuánto tiempo.",
  },
  {
    question: "¿Sirve para guardar muebles entre dos alquileres?",
    answer:
      "Sí. Es una solución práctica si tenés que dejar tu casa antes de entrar a la nueva, mientras esperás un nuevo contrato o coordinás una mudanza.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.movibox.com.ar/guardamuebles#webpage",
      name: "Alquiler de guardamuebles en Córdoba Capital",
      description:
        "Alquiler mensual de guardamuebles en Córdoba Capital y Provincia de Córdoba, en espacios separados para cada cliente.",
      url: "https://www.movibox.com.ar/guardamuebles",
      primaryImageOfPage:
        "https://www.movibox.com.ar/images/guardamuebles/box2.jpeg",
    },
    {
      "@type": "Service",
      "@id": "https://www.movibox.com.ar/guardamuebles#service",
      name: "Alquiler mensual de guardamuebles",
      serviceType: "Almacenamiento temporal de muebles y pertenencias",
      description:
        "Espacios separados para cada cliente con acceso restringido y controlado en Córdoba.",
      provider: {
        "@id": "https://www.movibox.com.ar/#movingcompany",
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
          name: "Guardamuebles en Córdoba",
          item: "https://www.movibox.com.ar/guardamuebles",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

const combinedWhatsAppMessage =
  "Hola, necesito contratar juntos mudanza y guardamuebles en Córdoba. ¿Me pasan un presupuesto?";

export default function GuardamueblesPage() {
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
            src={image_header}
            alt="Espacios de guardamuebles de Movibox en Córdoba"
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
                  Guardamuebles en Córdoba
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
                  Espacios de 5, 10 y 15 m³ con contratación mensual.
                </p>

                <div className="flex w-full justify-center pt-4 md:justify-start md:pt-2">
                  <HeroButtons
                    whatsappMessage="Hola, quiero consultar por un guardamuebles en Córdoba. ¿Me pasan un presupuesto?"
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

        {/* =====================================================
            CALCULÁ TU ESPACIO (INTERACTIVO)
        ====================================================== */}
        <SpaceCalculator />

        {/* =====================================================
            TRANSICIÓN DE VIVIENDA / CONTRATO (RETIRO, GUARDADO Y DEVOLUCIÓN)
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-12 text-center md:mb-14">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                ¿Tenés que dejar tu casa antes de entrar a la nueva?
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Si esperás un nuevo contrato o tenés desfasadas las fechas de
                mudanza, retiramos tus pertenencias, las guardamos en un espacio
                separado por mes y te las llevamos cuando estés listo.
              </p>
            </div>

            <div className="mx-auto max-w-5xl lg:space-y-8">
              {/* Paso 01 - Izquierda */}
              <div className="flex flex-col lg:flex-row lg:items-center">
                <article className="w-full rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:w-[44%]">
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
                    Pasamos a buscar tus muebles, cajas y pertenencias cuando
                    entregás la vivienda actual, según disponibilidad.
                  </p>
                </article>

                {/* Conector móvil sutil 01 -> 02 */}
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center py-1.5 lg:hidden"
                >
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                  <div className="h-7 w-0 border-l-2 border-dashed border-primary/35" />
                  <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
                </div>

                {/* Conector punteado 01 -> 02 (desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative hidden lg:block lg:w-[56%] lg:self-stretch"
                >
                  <div className="absolute top-1/2 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary" />
                  <div className="absolute top-1/2 left-0 right-[39%] -bottom-8 rounded-tr-2xl border-t-2 border-r-2 border-dashed border-primary/50" />
                </div>
              </div>

              {/* Paso 02 - Derecha */}
              <div className="flex flex-col lg:flex-row lg:justify-end">
                <article className="w-full rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:w-[44%]">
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
                    Quedan guardadas en un espacio separado con contratación
                    mensual y registro bajo contrato, mientras esperás tu nueva
                    entrada.
                  </p>
                </article>
              </div>

              {/* Conector móvil sutil 02 -> 03 */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center py-1.5 lg:hidden"
              >
                <div className="h-2 w-2 rounded-full bg-secondary" />
                <div className="h-7 w-0 border-l-2 border-dashed border-primary/35" />
                <div className="h-1.5 w-1.5 rounded-full bg-primary/45" />
              </div>

              {/* Paso 03 - Izquierda + Conector 02 -> 03 */}
              <div className="flex flex-col lg:flex-row lg:items-center">
                <article className="w-full rounded-xl border border-primary/15 bg-[#EEF4FF] p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:w-[44%]">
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
                    Cuando tengas fecha o contrato listo, avisános y coordinamos
                    el traslado de vuelta a tu nuevo domicilio.
                  </p>
                </article>

                {/* Conector punteado 02 -> 03 (desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative hidden lg:block lg:w-[56%] lg:self-stretch"
                >
                  <div className="absolute -top-8 right-[39%] h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary" />
                  <div className="absolute -top-8 left-0 right-[39%] bottom-1/2 rounded-br-2xl border-r-2 border-b-2 border-dashed border-primary/50" />
                </div>
              </div>

              {/* Conector móvil sutil 03 -> botón inferior */}
              <div
                aria-hidden="true"
                className="flex flex-col items-center pt-1.5 pb-1 lg:hidden"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-secondary/80" />
                <div className="h-5 w-0 border-l-2 border-dashed border-primary/30" />
              </div>

              {/* Botón abajo de todo en la sección */}
              <div className="mt-3 flex justify-center lg:mt-10">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221?text=Hola%2C%20necesito%20dejar%20mi%20casa%20antes%20de%20entrar%20a%20la%20nueva%20y%20quiero%20consultar%20por%20retiro%2C%20espacio%20separado%20y%20devoluci%C3%B3n."
                  className={secondaryButtonClass}
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain"
                  />
                  Consultar por este servicio
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            NUESTROS BOX
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-4 text-left lg:col-span-5">
                <h2 className="text-3xl font-black leading-tight text-primary sm:text-4xl">
                  Nuestros box
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                  Cada cliente tiene un espacio separado para guardar sus
                  pertenencias. El lugar cuenta con acceso restringido y
                  controlado, donde solamente el cliente puede ingresar, y las
                  cosas que dejás quedan registradas en un contrato donde
                  declarás lo que vas a guardar.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl shadow-md lg:col-span-7">
                <ImageCarousel
                  images={[
                    {
                      src: box2.src,
                      alt: "Espacio separado de guardamuebles para muebles y pertenencias en Córdoba",
                    },
                    {
                      src: box.src,
                      alt: "Espacios separados con acceso restringido y controlado en Movibox",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            DÓNDE ESTAMOS UBICADOS
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Foto a la izquierda */}
              <div className="overflow-hidden rounded-xl shadow-md lg:col-span-7">
                <div className="relative aspect-[4/3] h-full min-h-[300px] w-full">
                  <Image
                    src={headerchacra}
                    alt="Ubicación del depósito de guardamuebles de Movibox en Córdoba Capital"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </div>
              </div>

              {/* Columna derecha ocupando el mismo alto: título arriba + mapa extendido abajo */}
              <div className="flex flex-col justify-between gap-5 text-left lg:col-span-5">
                <div>
                  <h2 className="text-3xl font-black leading-tight text-primary sm:text-4xl">
                    Dónde estamos ubicados
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-slate-600 sm:text-base">
                    Córdoba Capital
                  </p>
                </div>

                <div className="min-h-[240px] flex-1 overflow-hidden rounded-xl shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d108977.01611261496!2d-64.1896443!3d-31.3994723!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432bdd7b0e45ee3%3A0x9ead673f81a48c44!2sMovibox%20mudanzas%20y%20guardamuebles!5e0!3m2!1ses!2sar!4v1787425038224!5m2!1ses!2sar"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full"
                    title="Ubicación de Movibox Mudanzas y Guardamuebles en Córdoba"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CASOS DE USO ESPECÍFICOS
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Casos donde guardar muebles es la mejor opción
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Conocé cómo el guardamuebles de Movibox resuelve distintas
                situaciones.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {casosUso.map((item) => (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-lg bg-background p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <item.icon className="mb-4 h-10 w-10 text-secondary" />
                  <h3 className="text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            PREGUNTAS FRECUENTES
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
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
            CTA FINAL - MUDANZAS RELACIONADAS
        ====================================================== */}
        <section className="w-full overflow-hidden bg-primary py-14 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mx-auto max-w-3xl text-center text-white">
              <span className="mb-3 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                MOVIBOX · CÓRDOBA
              </span>
              <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                ¿Mudanza y guardamuebles juntos?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
                Coordinamos el traslado y el almacenamiento temporal en Córdoba
                para que tu mudanza tenga una solución completa.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/mudanzas" className={secondaryButtonClass}>
                  Ver mudanzas
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <WhatsAppConversionLink
                  href={`https://wa.me/5493512586221?text=${encodeURIComponent(combinedWhatsAppMessage)}`}
                  className={outlineButtonClass}
                >
                  Consultar combo por WhatsApp
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
