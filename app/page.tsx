import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, ChevronDown, ArrowRight } from "lucide-react";
import { ScrollAnimation } from "@/components/scroll-animation";
import HeroButtons from "@/components/HeroButtons";
import Link from "next/link";
import img from "../public/images/header/flota.webp";
import { Button } from "@/components/ui/button";
import wsp from "@/public/images/iconos/whatsapp.webp";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";

export const metadata: Metadata = {
  title: "Mudanzas y guardamuebles en Córdoba | Movibox",
  description:
    "Conocé los servicios de mudanza y guardamuebles de Movibox en Córdoba Capital y provincia. Consultá por WhatsApp cuál se adapta a tu necesidad.",
  alternates: { canonical: "https://www.movibox.com.ar/" },
  openGraph: {
    type: "website",
    title: "Mudanzas y guardamuebles en Córdoba | Movibox",
    description:
      "Conocé los servicios de mudanza y guardamuebles de Movibox en Córdoba Capital y provincia.",
    url: "https://www.movibox.com.ar/",
    images: [
      {
        url: "https://www.movibox.com.ar/images/header/flota.webp",
        alt: "Mudanzas y Guardamuebles en Córdoba Capital - Movibox Mudanzas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudanzas y guardamuebles en Córdoba | Movibox",
    description:
      "Conocé los servicios de mudanza y guardamuebles de Movibox en Córdoba.",
    images: ["https://www.movibox.com.ar/images/header/flota.webp"],
  },
  robots: { index: true, follow: true },
};

// ANCHO GENERAL DE TODAS LAS SECCIONES
const containerWidth = "mx-auto w-[90%] md:w-[80%] max-w-7xl";

// SERVICIOS DE LAS TARJETAS
const servicios = [
  {
    titulo: "Mudanzas",
    descripcion: "Traslado de muebles y pertenencias para hogares y oficinas.",
    imagen: "/images/webimages/hombre_subiendo_caja.webp",
    href: "/mudanzas",
  },
  {
    titulo: "Fletes",
    descripcion: "Transporte de muebles, bultos y cargas puntuales.",
    imagen: "/images/fletes/fiorinoflete.webp",
    href: "/fletes",
  },
  {
    titulo: "Guardamuebles",
    descripcion:
      "Espacio para guardar tus muebles y cajas cuando lo necesites.",
    imagen: "/images/webimages/galpon.webp",
    href: "/guardamuebles",
  },
];


// DATOS ESTRUCTURADOS SEO
const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Mudanzas y Guardamuebles en Córdoba",
      description:
        "Servicios de mudanza y guardamuebles en Córdoba Capital y provincia.",
      url: "https://www.movibox.com.ar/",
      primaryImageOfPage: "https://www.movibox.com.ar/images/header/flota.webp",
      mainEntity: {
        "@id": "https://www.movibox.com.ar/#movingcompany",
      },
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
      ],
    },
  ],
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      {/* SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema),
        }}
      />

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <section className="relative flex min-h-[95svh] items-center overflow-hidden pt-24">
        <Image
          src={img}
          alt="Flota de Movibox para mudanzas y fletes en Córdoba"
          fill
          className="object-cover"
          priority
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          quality={60}
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className={`relative z-10 ${containerWidth} pb-24 pt-16`}>
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="space-y-6 md:max-w-2xl">
              <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
                Mudanzas y Guardamuebles en Córdoba Capital
              </h1>

              <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
                <HeroButtons />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 md:block">
          <ChevronDown className="h-10 w-10 animate-bounce text-white/60" />
        </div>
      </section>

      {/* ================================================== */}
      {/* NUESTROS SERVICIOS */}
      {/* ================================================== */}

      <section className="relative isolate w-full overflow-hidden">
        {/* FONDO DIVIDIDO */}
        <div className="absolute inset-0 -z-10 flex flex-col">
          {/* AZUL */}
          <div className="h-[180px] w-full shrink-0 bg- md:hidden bg-primary" />

          {/* GRIS */}
          <div className="flex-1 bg-[#F3F4F8] md:hidden" />

          {/* FONDO DESKTOP */}
          <div className="hidden h-full w-full bg-[linear-gradient(to_bottom,#245FC4_58%,#F3F4F8_58%)] md:block" />
        </div>

        {/* CONTENEDOR - MISMO ANCHO QUE HERO Y HEADER */}
        <div
          className={`${containerWidth} relative pb-12 pt-10 md:pb-16 md:pt-16`}
        >
          {/* TITULO */}
          <div className="mb-0 text-white md:mb-5">
            <h2 className="text-2xl font-bold leading-tight md:text-[32px]">
              Nuestros servicios
            </h2>

            <p className="mt-1 text-sm text-white/90">
              Transporte y espacio para lo que necesitás mover o guardar.
            </p>
          </div>

          {/* TARJETAS */}
          <div className="mt-6 grid w-full grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-4 md:mt-0">
            {servicios.map((servicio) => (
              <Link
                key={servicio.titulo}
                href={servicio.href}
                className="block w-full"
              >
                <article className="group relative h-[220px] w-full overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl md:h-[250px]">
                  {/* IMAGEN */}
                  <Image
                    src={servicio.imagen}
                    alt={servicio.titulo}
                    fill
                    sizes="(max-width: 640px) 90vw, 27vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* DEGRADADO */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-transparent" />

                  {/* TEXTO */}
                  <div className="relative z-10 p-4 text-white md:p-5">
                    <h3 className="text-xl font-bold leading-tight md:text-2xl">
                      {servicio.titulo}
                    </h3>

                    <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-white/95 md:text-sm">
                      {servicio.descripcion}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* BENEFICIOS */}
      {/* ================================================== */}

      {/* ================================================== */}
      {/* CUIDAMOS CADA DETALLE */}
      {/* ================================================== */}

      <section className="bg-[#F3F4F8] py-16 md:py-20">
        <div className={`${containerWidth}`}>
          {/* TITULO */}
          <div className="mb-10 text-center md:mb-12">
            <h2 className="font-serif text-2xl font-bold text-primary md:text-3xl">
              Cuidamos cada detalle.
            </h2>
          </div>

          {/* TARJETAS */}
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
            {/* TARJETA 1 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-16 w-28 items-center justify-center">
                <Image
                  src="/images/iconos/Paquete protegido con escudo y manos.png"
                  alt="Paquete protegido durante la mudanza"
                  width={112}
                  height={75}
                  className="object-contain"
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-primary">
                Trabajo cuidadoso
              </h3>

              <p className="mt-1 max-w-[250px] text-xs leading-relaxed text-slate-600">
                Manipulamos cada objeto con atención, desde la carga hasta la
                descarga.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 2 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-16 w-28 items-center justify-center">
                <Image
                  src="/images/iconos/Escudo protector con paquete isométrico.png"
                  alt="Escudo protegiendo un paquete"
                  width={112}
                  height={75}
                  className="object-contain"
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-primary">
                Protección en cada detalle
              </h3>

              <p className="mt-1 max-w-[250px] text-xs leading-relaxed text-slate-600">
                Utilizamos mantas, fajas y elementos de protección para cuidar
                tus muebles durante el traslado.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 3 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-16 w-28 items-center justify-center">
                <Image
                  src="/images/iconos/Ícono de depósito con candado naranja.png"
                  alt="Depósito con candado"
                  width={112}
                  height={75}
                  className="object-contain"
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-primary">
                Servicio de guardamuebles
              </h3>

              <p className="mt-1 max-w-[250px] text-xs leading-relaxed text-slate-600">
                Espacios privados, sectorizados para guardar tus pertenencias
                durante el tiempo que necesites.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 4 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-16 w-28 items-center justify-center">
                <Image
                  src="/images/iconos/movibox-icono-camion-transparente.png"
                  alt="Camión de mudanzas Movibox"
                  width={112}
                  height={75}
                  className="object-contain"
                />
              </div>

              <h3 className="font-serif text-lg font-bold text-primary">
                Transporte seguro
              </h3>

              <p className="mt-1 max-w-[250px] text-xs leading-relaxed text-slate-600">
                Acomodamos y sujetamos tus pertenencias para que viajen
                protegidas durante todo el recorrido.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* BLOG SEO */}
      {/* ================================================== */}

      <section className="bg-white py-20 md:py-24">
        <div className={containerWidth}>
          <ScrollAnimation
            animation="fade-up"
            className="mb-12 space-y-6 text-center md:mb-20"
          >
            <span className="inline-block rounded-full bg-secondary-100 px-3 py-1.5 text-sm font-bold uppercase tracking-widest text-secondary-700">
              Blog & Consejos
            </span>

            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              Consejos útiles para mudanzas y guardamuebles en Córdoba
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
              Compartimos guías prácticas, recomendaciones y experiencias reales
              para ayudarte a planificar tu mudanza, reducir costos y proteger
              tus pertenencias.
            </p>
          </ScrollAnimation>

          <div className="grid gap-5 md:grid-cols-3 md:gap-8">
            {[
              {
                title: "Cómo organizar una mudanza sin estrés en Córdoba",
                description:
                  "Guía paso a paso para planificar tiempos, embalaje y traslado de forma segura.",
                href: "/blog/como-organizar-una-mudanza-sin-estres",
                image: "/images/webimages/hombre_subiendo_caja.webp",
              },
              {
                title: "Cuándo conviene usar un guardamuebles",
                description:
                  "Casos reales donde el almacenamiento temporal ahorra dinero y problemas.",
                href: "/blog/cuando-usar-guardamuebles",
                image: "/images/webimages/galpon.webp",
              },
              {
                title: "Errores comunes al contratar una mudanza",
                description:
                  "Evitá sobrecostos, daños y demoras con estos consejos clave.",
                href: "/blog/errores-comunes-al-contratar-una-mudanza",
                image:
                  "/images/webimages/pexels-tima-miroshnichenko-6169181.webp",
              },
            ].map((post, index) => (
              <ScrollAnimation
                key={post.title}
                animation="fade-up"
                delay={index * 120}
              >
                <article className="flex h-full flex-col overflow-hidden rounded-lg bg-[#F3F4F8] shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-52 w-full">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 90vw, 27vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="mb-3 text-lg font-semibold text-primary">
                      {post.title}
                    </h3>

                    <p className="mb-6 text-sm leading-relaxed text-neutral-600">
                      {post.description}
                    </p>

                    <Link
                      href={post.href}
                      className="mt-auto inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary underline-offset-2 transition-colors duration-200 hover:text-secondary-600 hover:underline active:text-secondary-700"
                    >
                      Leer artículo
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </ScrollAnimation>
            ))}
          </div>

          <ScrollAnimation animation="fade-up">
            <div className="mt-12 flex justify-center md:mt-16">
              <Button asChild variant="primary" size="lg">
                <Link href="/blog">Ver todos los artículos</Link>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* ================================================== */}
      {/* CTA FINAL */}
      {/* ================================================== */}

      <section className="bg-[#F3F4F8] py-20 md:py-24">
        <div className={containerWidth}>
          <ScrollAnimation
            animation="fade-up"
            className="mx-auto max-w-3xl space-y-8 text-center"
          >
            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              ¿Listo para coordinar tu mudanza o flete?
            </h2>

            <p className="text-base leading-relaxed text-neutral-600 md:text-lg">
              Nuestro equipo especializado te asesora en cada etapa: embalaje,
              traslado, depósito y entrega final. Recibí un presupuesto rápido,
              claro y sin compromiso.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild variant="whatsapp" size="lg">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221"
                  className="flex items-center gap-3"
                >
                  <Image
                    src={wsp}
                    alt="WhatsApp"
                    width={24}
                    height={24}
                    priority
                  />
                  Consultar por WhatsApp
                </WhatsAppConversionLink>
              </Button>

              <Button asChild variant="outline" size="lg">
                <Link
                  href="/contacto#ubicacion"
                  className="flex items-center gap-2"
                >
                  <MapPin className="h-5 w-5" />
                  Ver ubicación
                </Link>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </main>
  );
}
