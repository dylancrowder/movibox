import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Hammer,
  Home,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  Phone,
  Ruler,
  ShieldCheck,
  Sofa,
  Truck,
  Warehouse,
} from "lucide-react";

import FAQ from "@/components/FAQ";
import HeroButtons from "@/components/HeroButtons";
import { ImageCarousel } from "@/components/image-carousel";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { STORAGE_MONTHLY_PLANS, formatARS } from "@/lib/commercial-data";
import image_header from "@/public/galpon.webp";
import wsp from "@/public/images/iconos/whatsapp.webp";
import box from "@/public/images/guardamuebles/box.jpg";
import box2 from "@/public/images/guardamuebles/box2.jpeg";

export const metadata: Metadata = {
  title: "Alquiler de guardamuebles en Córdoba | Movibox",
  description:
    "Alquiler mensual de guardamuebles en Córdoba, en espacios cerrados dentro de un galpón sectorizado. Opciones de 5, 10 y 15 m³ para muebles y pertenencias.",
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
      "Espacios cerrados en un galpón sectorizado, con contratación mensual para guardar muebles y pertenencias en Córdoba.",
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
      "Espacios cerrados en un galpón sectorizado, con contratación mensual en Córdoba.",
    images: ["https://www.movibox.com.ar/images/guardamuebles/box2.jpeg"],
  },
};

const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";
const primaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";
const secondaryButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 text-sm font-bold text-secondary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";
const outlineButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary bg-white px-5 text-sm font-bold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Monitoreo del establecimiento",
    description: "El establecimiento cuenta con monitoreo y control.",
  },
  {
    icon: CircleDollarSign,
    title: "Opciones por volumen",
    description:
      "Consultá los espacios de 5, 10 y 15 m³ y el precio mensual de cada uno.",
  },
  {
    icon: Warehouse,
    title: "Espacio separado",
    description:
      "Cada cliente dispone de un espacio cerrado dentro de un galpón sectorizado.",
  },
  {
    icon: Truck,
    title: "Útil durante una mudanza",
    description:
      "Una alternativa para guardar muebles mientras coordinás el traslado o resolvés el cambio de vivienda.",
  },
  {
    icon: Building2,
    title: "En Córdoba",
    description: "Consultá la ubicación y coordiná una visita al establecimiento.",
  },
  {
    icon: BadgeCheck,
    title: "Contratación mensual",
    description:
      "El servicio se contrata por mes. Consultá disponibilidad y condiciones vigentes.",
  },
];

const pasos = [
  {
    step: "1",
    title: "Nos contactás por WhatsApp",
    description:
      "Mandá un mensaje y contanos qué querés guardar y por cuánto tiempo.",
    icon: MessageCircle,
  },
  {
    step: "2",
    title: "Elegís el volumen",
    description:
      "Consultá los espacios de 5, 10 o 15 m³ y las condiciones mensuales vigentes.",
    icon: Package,
  },
  {
    step: "3",
    title: "Coordinamos el ingreso",
    description:
      "Coordiná el ingreso de tus pertenencias y consultá las condiciones de acceso al espacio.",
    icon: Warehouse,
  },
];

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
      "El galpón está sectorizado y cada cliente cuenta con un espacio cerrado. El establecimiento tiene monitoreo y control.",
  },
  {
    question: "¿Qué se puede guardar?",
    answer:
      "Se pueden consultar espacios para guardar muebles, electrodomésticos, herramientas, cajas y otras pertenencias.",
  },
  {
    question: "¿Cuánto cuesta el guardamuebles?",
    answer:
      "Los precios mensuales publicados corresponden a espacios de 5, 10 y 15 m³. Escribinos para confirmar disponibilidad y las condiciones de contratación.",
  },
  {
    question: "¿Cómo es la contratación?",
    answer:
      "La contratación es mensual. Para cotizar, contanos qué necesitás guardar y durante cuánto tiempo.",
  },
  {
    question: "¿Sirve para guardar muebles entre dos alquileres?",
    answer:
      "Sí. El guardamuebles puede servir como almacenamiento temporal entre viviendas o durante una mudanza.",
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
        "Alquiler mensual de guardamuebles en Córdoba Capital y Provincia de Córdoba, en espacios cerrados dentro de un galpón sectorizado.",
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
        "Espacios cerrados para cada cliente en un galpón sectorizado en Córdoba.",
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

const googleReviewsUrl = "https://share.google/HgF8uA5kwawwJXYdq";
const combinedWhatsAppMessage = "Hola, necesito contratar juntos mudanza y guardamuebles en Córdoba. ¿Me pasan un presupuesto?";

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
            alt="Galpón de Movibox para guardar muebles en Córdoba"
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
                  Alquiler de guardamuebles
                </h1>

                <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
                  Espacios cerrados de 5, 10 y 15 m³ dentro de un galpón
                  sectorizado en Córdoba Capital, con contratación mensual.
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
            href="#espacios"
            aria-label="Bajar a los espacios disponibles"
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 md:bottom-8"
          >
            <ChevronDown className="h-10 w-10 animate-bounce text-white/80" />
          </Link>
        </section>

        {/* =====================================================
            ESPACIOS DE 5, 10 Y 15 M³
        ====================================================== */}
        <section
          id="espacios"
          className="scroll-mt-20 bg-background py-16 md:py-20"
        >
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Guardamuebles de 5 m³, 10 m³ y 15 m³
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Elegí entre espacios de 5, 10 y 15 m³. Los precios indicados
                son mensuales; escribinos para consultar disponibilidad y
                condiciones.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {STORAGE_MONTHLY_PLANS.map((space, index) => {
                const SpaceIcon = [Package, Warehouse, Truck][index] ?? Package;
                return (
                  <article
                    key={space.volumeM3}
                    className="flex h-full flex-col justify-between rounded-lg bg-white p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                          <SpaceIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-primary">
                            {space.volumeM3} m³
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {space.description}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                        {space.badge}
                      </span>

                      <div className="rounded-lg bg-background p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          Medidas del box
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-sm font-bold text-primary">
                          <Ruler className="h-4 w-4 text-secondary" />
                          {space.dimensions}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Largo × Ancho × Alto
                        </p>
                      </div>

                      <div className="rounded-lg bg-background p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          Precio mensual
                        </p>
                        <p className="mt-1 text-2xl font-black text-secondary">
                          {formatARS(space.monthlyPriceARS)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">Por mes</p>
                      </div>

                      <div>
                        <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                          Elementos que caben
                        </p>
                        <ul className="space-y-2 text-sm text-slate-700">
                          {space.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-0.5 font-bold text-secondary">
                                ✓
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6">
                      <WhatsAppConversionLink
                        href={`https://wa.me/5493512586221?text=${encodeURIComponent(`Hola, quiero consultar por un espacio de ${space.volumeM3} m³.`)}`}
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
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            LO QUE NOS DIFERENCIA
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Lo que nos diferencia
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="flex h-full flex-col rounded-lg bg-background p-6 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <benefit.icon className="mb-4 h-10 w-10 text-secondary" />
                  <h3 className="text-lg font-bold text-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                  <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            CÓMO FUNCIONA - 3 PASOS
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                3 pasos para guardar tus cosas
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Sin complicaciones. Coordiná el espacio que necesitás por mes.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {pasos.map((item) => (
                <article
                  key={item.step}
                  className="flex h-full flex-col items-center rounded-lg bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
            GALPÓN - CONFIANZA
        ====================================================== */}
        <section className="bg-white py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-6 text-left">
                <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                  Un espacio cerrado para tus muebles y pertenencias
                </h2>

                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  El galpón está sectorizado y cada cliente dispone de un
                  espacio cerrado. Podés consultar por almacenamiento de
                  muebles, electrodomésticos, herramientas, cajas y otras
                  pertenencias.
                </p>

                <ul className="space-y-3 text-sm text-slate-700">
                  {[
                    "Espacios cerrados para cada cliente",
                    "Galpón sectorizado",
                    "Monitoreo y control del establecimiento",
                    "Contratación mensual",
                    "Consultá cómo coordinar una visita",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-lg shadow-md">
                <ImageCarousel
                  images={[
                    {
                      src: box2.src,
                      alt: "Espacio de guardamuebles para muebles y pertenencias en Córdoba",
                    },
                    {
                      src: box.src,
                      alt: "Interior del galpón sectorizado de guardamuebles de Movibox",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            UBICACIÓN - MAPA
        ====================================================== */}
        <section className="bg-background py-16 md:py-20">
          <div className={`${containerWidth}`}>
            <div className="mb-10 text-center md:mb-12">
              <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
                Dónde estamos ubicados
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Visitá nuestro galpón en Córdoba Capital. Podés consultar
                disponibilidad o coordinar una visita.
              </p>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div className="rounded-lg bg-white p-6 text-left shadow-md md:p-8">
                <h3 className="mb-6 text-2xl font-bold text-primary">
                  Información de contacto
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-primary">Dirección</p>
                      <a
                        href="https://maps.app.goo.gl/yBe3szNXrV9ugbWNA"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sm text-slate-600 hover:text-primary hover:underline"
                      >
                        Camino Chacra de la Merced Km 1/2, Córdoba, Argentina
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-primary">Teléfono</p>
                      <a
                        href="tel:+54-351-258-6221"
                        className="mt-0.5 block text-sm font-medium text-slate-600 hover:text-primary"
                      >
                        +54-351-258-6221
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-primary">WhatsApp</p>
                      <WhatsAppConversionLink
                        href="https://wa.me/5493512586221"
                        className="mt-0.5 block text-sm font-medium text-slate-600 hover:text-primary"
                      >
                        +54 9 351 258-6221
                      </WhatsAppConversionLink>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <Clock3 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-primary">Horario</p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        Consultá disponibilidad por WhatsApp
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7">
                  <WhatsAppConversionLink
                    href="https://wa.me/5493512586221?text=Hola%20quiero%20visitar%20el%20galp%C3%B3n%20de%20Movibox%20en%20C%C3%B3rdoba.%20%C2%BFMe%20indican%20cu%C3%A1ndo%20puedo%20ir%3F"
                    className={`${secondaryButtonClass} w-full`}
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

              <div className="overflow-hidden rounded-lg shadow-md">
                <div className="h-96">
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
                Coordinamos el traslado y el almacenamiento temporal en Córdoba para que tu mudanza tenga una solución completa.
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
                  <Image src={wsp} alt="" width={24} height={24} className="h-5 w-5 object-contain" />
                  Consultar mudanza + guardamuebles
                </WhatsAppConversionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
