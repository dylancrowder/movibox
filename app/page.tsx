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
const homeButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50";
const googleReviewsUrl =
  "https://www.google.com/search?q=Movibox+mudanzas+y+guardamuebles";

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
                Mudanzas y guardamuebles en Córdoba
              </h1>

              <div className="w-full px-3 sm:px-0">
                <HeroButtons />
              </div>
            </div>
          </div>
        </div>

        <Link
          href="#servicios"
          aria-label="Bajar a nuestros servicios"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronDown className="h-10 w-10 animate-bounce text-white/80" />
        </Link>
      </section>

      {/* ================================================== */}
      {/* NUESTROS SERVICIOS */}
      {/* ================================================== */}

      <section id="servicios" className="relative isolate w-full overflow-hidden scroll-mt-20">
        {/* FONDO DIVIDIDO */}
        <div className="absolute inset-0 -z-10 flex flex-col">
          {/* AZUL */}
          <div className="h-[180px] w-full shrink-0 bg-primary md:hidden" />

          {/* GRIS */}
          <div className="flex-1 bg-background md:hidden" />

          {/* FONDO DESKTOP */}
          <div className="hidden h-full w-full bg-[linear-gradient(to_bottom,hsl(var(--primary))_58%,hsl(var(--background))_58%)] md:block" />
        </div>

        {/* CONTENEDOR - MISMO ANCHO QUE HERO Y HEADER */}
        <div
          className={`${containerWidth} relative pb-12 pt-10 md:pb-16 md:pt-16`}
        >
          {/* TITULO */}
          <div className="mb-0 text-white md:mb-5">
            <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Nuestros servicios
            </h2>

            <p className="mt-1 text-sm font-medium text-white/90 sm:text-base">
              Elegí el servicio que necesitás: mudanzas, fletes o guardamuebles.
            </p>
          </div>

          {/* TARJETAS */}
          <div className="mt-6 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-4 md:mt-0">
            {servicios.map((servicio) => (
              <Link
                key={servicio.titulo}
                href={servicio.href}
                className="block w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white md:p-5">
                    <h3 className="text-2xl font-bold leading-tight md:text-3xl">
                      {servicio.titulo}
                    </h3>

                    <p className="mt-1 max-w-[280px] text-sm font-medium italic leading-relaxed text-white/95 md:text-base">
                      {servicio.descripcion}
                    </p>

                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-white/90">
                      Ver servicio <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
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

      <section className="bg-background py-16 md:py-20">
        <div className={`${containerWidth}`}>
          {/* TITULO */}
          <div className="mb-10 text-center md:mb-12">
            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              Cuidamos cada detalle.
            </h2>
          </div>

          {/* TARJETAS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* TARJETA 1 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-24 w-full items-center justify-center">
                <Image
                  src="/images/iconos/Paquete protegido con escudo y manos.png"
                  alt="Paquete protegido durante la mudanza"
                  width={160}
                  height={108}
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg font-bold text-primary">
                Trabajo cuidadoso
              </h3>

              <p className="mt-1 max-w-[250px] text-sm leading-relaxed text-slate-600">
                Manipulamos cada objeto con atención, desde la carga hasta la
                descarga.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 2 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-24 w-full items-center justify-center">
                <Image
                  src="/images/iconos/Escudo protector con paquete isométrico.png"
                  alt="Escudo protegiendo un paquete"
                  width={160}
                  height={108}
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg font-bold text-primary">
                Protección en cada detalle
              </h3>

              <p className="mt-1 max-w-[250px] text-sm leading-relaxed text-slate-600">
                Utilizamos mantas, fajas y elementos de protección para cuidar
                tus muebles durante el traslado.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 3 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-24 w-full items-center justify-center">
                <Image
                  src="/images/iconos/Ícono de depósito con candado naranja.png"
                  alt="Depósito con candado"
                  width={160}
                  height={108}
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg font-bold text-primary">
                Servicio de guardamuebles
              </h3>

              <p className="mt-1 max-w-[250px] text-sm leading-relaxed text-slate-600">
                Espacios privados, sectorizados para guardar tus pertenencias
                durante el tiempo que necesites.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>

            {/* TARJETA 4 */}
            <article className="flex min-h-[200px] flex-col items-center justify-center rounded-lg bg-white px-6 py-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-24 w-full items-center justify-center">
                <Image
                  src="/images/iconos/movibox-icono-camion-transparente.png"
                  alt="Camión de mudanzas Movibox"
                  width={160}
                  height={108}
                  className="object-contain"
                />
              </div>

              <h3 className="text-lg font-bold text-primary">
                Transporte seguro
              </h3>

              <p className="mt-1 max-w-[250px] text-sm leading-relaxed text-slate-600">
                Acomodamos y sujetamos tus pertenencias para que viajen
                protegidas durante todo el recorrido.
              </p>

              <div className="mt-5 h-[3px] w-9 rounded-full bg-secondary" />
            </article>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* OPINIONES DE CLIENTES */}
      {/* ================================================== */}

      <section className="w-full bg-background py-16 md:py-20">
        <div className={`${containerWidth}`}>
          {/* TITULO */}
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          {/* RESEÑAS */}
          <div className="grid w-full auto-rows-fr grid-cols-1 gap-5 md:grid-cols-3">
            {/* RESEÑA 1 */}
            <Link
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-white p-5 shadow-md transition-shadow group-hover:shadow-lg md:p-6">
              <span className="mb-2 text-3xl font-black leading-none text-secondary">
                “
              </span>

              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                ¡Excelente el servicio!!! Nos encantó, los chicos cargaron y
                embalaron todo con mucho cuidado. El camión un lujo, están muy
                bien preparados y se nota que tienen muchísima experiencia.
                <br />
                Muchas gracias por todo 🙌🏻
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-xs font-bold text-primary">
                    L
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-primary">
                      Ludmila Bustos
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-500">
                      Cliente de Movibox
                      <span className="mx-2">·</span>
                      Reseña en Google
                    </p>
                  </div>
                </div>
              </div>
              </article>
            </Link>

            {/* RESEÑA 2 */}
            <Link
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-white p-5 shadow-md transition-shadow group-hover:shadow-lg md:p-6">
              <span className="mb-2 text-3xl font-black leading-none text-secondary">
                “
              </span>

              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                ¡Excelente, muy rápido, eficiente, el camión mucho espacio y los
                chicos trataron todo con mucho cuidado. Muy recomendable!!!
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
                    P
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-primary">
                      Pedro César Costa
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-500">
                      Cliente de Movibox
                      <span className="mx-2">·</span>
                      Reseña en Google
                    </p>
                  </div>
                </div>
              </div>
              </article>
            </Link>

            <Link
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              <article className="flex h-full min-h-[190px] w-full flex-col rounded-lg bg-white p-5 shadow-md transition-shadow group-hover:shadow-lg md:p-6">
              <span className="mb-2 text-3xl font-black leading-none text-secondary">
                “
              </span>

              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                Excelente atención y mucho cuidado con nuestras cosas. Todo salió
                muy bien y la mudanza fue más fácil de lo que esperábamos.
              </p>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
                    M
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-primary">
                      María González
                    </h3>

                    <p className="mt-0.5 text-[10px] text-slate-500">
                      Reseña provisional
                    </p>
                  </div>
                </div>
              </div>
              </article>
            </Link>
          </div>

          {/* BOTON GOOGLE */}
          <div className="mt-8 flex justify-center md:mt-9">
            <Link
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${homeButtonClass} border border-primary bg-white text-primary hover:bg-primary hover:text-white`}
            >
              Ver todas nuestras reseñas en Google
              <ArrowRight className="h-4 w-4" />
            </Link>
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
                Mudanzas, fletes y guardamuebles. Contanos qué necesitás y te
                pasamos un presupuesto.
              </p>

              {/* BOTÓN */}
              <div className="mt-6">
                <WhatsAppConversionLink
                  href="https://wa.me/5493512586221"
                  className={`${homeButtonClass} bg-secondary text-secondary-foreground hover:bg-secondary/90`}
                >
                  Pedí tu presupuesto
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </WhatsAppConversionLink>
              </div>
            </div>

            {/* IMAGEN */}
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[480px] overflow-hidden rounded-xl shadow-xl md:ml-auto">
              <Image
                src="/images/fletes/fiorinoflete.webp"
                alt="Vehículo de Movibox preparado para transportar muebles y pertenencias"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* BLOG SEO */}
      {/* ================================================== */}

      {/* ================================================== */}
      {/* CONSEJOS PARA MUDARTE */}
      {/* ================================================== */}

      <section className="w-full bg-background py-16 md:py-20">
        <div className={`${containerWidth}`}>
          {/* TITULO */}
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              Consejos para mudarte
            </h2>
          </div>

          {/* TARJETAS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Cómo organizar tu mudanza",
                description:
                  "Qué preparar antes del traslado y cómo ordenar tus cajas para encontrarlas al llegar.",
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
            ].map((post) => (
              <article
                key={post.title}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGEN */}
                <div className="relative h-28 w-full shrink-0 overflow-hidden md:h-24 lg:h-28">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 40vw, 27vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* CONTENIDO */}
                <div className="flex flex-1 flex-col p-4 md:p-4">
                  <h3 className="text-lg font-bold leading-snug text-primary">
                    {post.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 md:text-sm">
                    {post.description}
                  </p>

                  {/* BOTON */}
                  <div className="mt-auto pt-4">
                    <Link
                      href={post.href}
                      className={`${homeButtonClass} border border-primary bg-white text-primary hover:bg-primary hover:text-white`}
                    >
                      Leer artículo
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
