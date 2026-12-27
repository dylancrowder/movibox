import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollAnimation } from "@/components/scroll-animation";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";

import ContactoForm from "@/components/ContactoForm";
import FAQ from "@/components/FAQ";
import { Button } from "@/components/ui/button";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import wsp from "@/public/images/iconos/wsp.png";
import { Breadcrumb } from "@/components/Breadcrumb";
import { createBreadcrumbJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "¿Realizan mudanzas en toda Córdoba Capital y provincia?",
    answer:
      "Sí. Ofrecemos mudanzas en Córdoba Capital y la provincia. Para traslados de larga distancia, consultá el recorrido.",
  },
  {
    question: "¿Puedo alquilar un depósito temporal?",
    answer:
      "Sí. El guardamuebles ofrece espacios cerrados para cada cliente en un galpón sectorizado, con contratación mensual.",
  },
  {
    question: "¿Cómo sigo mi mudanza o flete?",
    answer:
      "Podés comunicarte por WhatsApp para coordinar el servicio y consultar sobre el traslado.",
  },
  {
    question: "¿Cuánto demora una mudanza en Córdoba?",
    answer:
      "El tiempo depende del volumen, la distancia y las condiciones de acceso. Compartí esos datos al pedir una cotización.",
  },
];

export const metadata: Metadata = {
  title: "Contacto y Presupuestos | Movibox",
  description:
    "Contactá a Movibox para cotizar mudanzas y guardamuebles en Córdoba Capital y provincia. Escribinos por WhatsApp o completá el formulario.",
  keywords: [
    "contacto movibox mudanzas",
    "presupuesto mudanzas cordoba",
    "mudanzas cordoba capital",
    "guardamuebles cordoba",
    "alquilar deposito cordoba",
    "presupuesto gratis mudanzas",
  ],
  alternates: { canonical: "https://www.movibox.com.ar/contacto" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Movibox Mudanzas",
    title: "Contacto Movibox Mudanzas | Presupuesto Mudanzas Córdoba",
    description:
      "Contactá a Movibox Mudanzas para solicitar presupuesto de mudanzas y guardamuebles en Córdoba. Respuesta inmediata por WhatsApp.",
    url: "https://www.movibox.com.ar/contacto",
    images: [
      {
        url: "https://cdn.builder.io/api/v1/image/assets%2F1d05692a989447279efcc4793855eda2%2Fa9eaffe9e866466ba711000ec1f0ae5e?format=webp&width=1200&height=630",
        width: 1200,
        height: 630,
        alt: "Contacto Movibox Mudanzas - Presupuesto mudanzas Córdoba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto Movibox Mudanzas | Mudanzas Córdoba",
    description:
      "Solicita tu presupuesto de mudanzas o guardamuebles. Respuesta inmediata por WhatsApp.",
    images: [
      "https://cdn.builder.io/api/v1/image/assets%2F1d05692a989447279efcc4793855eda2%2Fa9eaffe9e866466ba711000ec1f0ae5e?format=webp&width=1200&height=630",
    ],
  },
  robots: { index: true, follow: true },
};

const contactMethods = [
  {
    icon: Phone,
    title: "Teléfono directo",
    value: "+54 9 351 258-6221",
    description: "Llamanos para consultar por los servicios y la disponibilidad.",
    href: "tel:+5493512586221",
    action: "Llamar",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+54 9 351 258-6221",
    description: "Escribinos para consultar por una mudanza o un guardamuebles.",
    href: "https://wa.me/5493512586221",
    external: true,
    action: "Enviar WhatsApp",
  },
  {
    icon: Mail,
    title: "Email",
    value: "movibox.cba@gmail.com",
    description: "Envíanos los detalles para recibir una propuesta completa.",
    href: "mailto:movibox.cba@gmail.com",
    action: "Enviar Email",
  },
  {
    icon: MapPin,
    title: "Base de operaciones",
    value: "Camino Chacra de la Merced Km 1/2, Córdoba",
    description: "Coordinamos retiros en toda la ciudad y alrededores.",
    href: "#ubicacion",
    action: "Ver ubicación",
  },
];

export default function ContactoPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contacto - Movibox Mudanzas",
        description: "Página de contacto para solicitar presupuestos de mudanzas y transporte en Córdoba",
        url: "https://www.movibox.com.ar/contacto",
        mainEntity: {
          "@id": "https://www.movibox.com.ar/#movingcompany",
        },
      },
      createBreadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Contacto", path: "/contacto" },
      ]),
    ],
  };

  return (
    <main className="flex min-h-screen flex-col">
      {/* ✅ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <section className="relative flex min-h-[75svh] items-center overflow-hidden pt-24">
        <Image
          src="/images/personal/team.jpg"
          alt="Equipo de Movibox listo para ayudarte con tu mudanza en Córdoba"
          fill
          priority
          fetchPriority="high"
          className="object-cover object-center"
          sizes="100vw"
          quality={85}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[85%] bg-gradient-to-r from-black/70 via-black/40 to-transparent"
        />
        <div className="relative z-10 mx-auto w-[90%] max-w-7xl py-16 md:w-[80%] md:py-24">
          <div className="max-w-2xl space-y-5 text-left">
            <div className="drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              <Breadcrumb items={[]} currentPage="Contacto" inverted />
            </div>
            <h1 className="text-4xl font-black leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-6xl">
              Contacto Movibox Mudanzas
            </h1>
            <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
              Coordiná una consulta sobre mudanzas, fletes o guardamuebles en Córdoba.
              Dejanos tus datos y contanos qué servicio necesitás.
            </p>
            <div className="flex w-full max-w-md flex-col gap-3 pt-2">
              <Button size="lg" asChild variant="whatsapp" className="h-auto min-h-14 px-5 py-2.5 text-sm shadow-none hover:shadow-none">
                <WhatsAppConversionLink href="https://wa.me/5493512586221">
                  <Image src={wsp} alt="" width={24} height={24} className="brightness-0 invert" />
                  Consultar por WhatsApp
                </WhatsAppConversionLink>
              </Button>
              <Button
                size="lg"
                asChild
                variant="outline"
                className="h-auto min-h-14 border-2 border-white px-5 py-2.5 text-sm text-white shadow-none hover:bg-white hover:text-primary hover:shadow-none"
              >
                <a href="#formulario" className="flex items-center gap-3">
                  <Send className="!h-6 !w-6" aria-hidden="true" />
                  Enviá tu consulta
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Canales de contacto */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto w-[90%] max-w-7xl md:w-[80%]">
          <ScrollAnimation
            animation="fade-up"
            className="mx-auto mb-10 max-w-3xl space-y-4 text-center md:mb-12"
          >
            <span className="inline-block text-sm font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              Canales de contacto
            </span>
            <h2 className="text-balance text-3xl font-black leading-tight text-primary sm:text-5xl">
              Elegí la vía que prefieras
            </h2>
          <p className="text-lg leading-relaxed text-foreground/80">

              Hablá con nosotros por teléfono, WhatsApp o correo electrónico para consultar sobre los servicios.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const isExternal = Boolean(method.external);

              return (
                <ScrollAnimation key={method.title} animation="fade-up" delay={index * 120}>
                  <a
                    href={method.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex h-full flex-col justify-between rounded-lg bg-white p-6 text-left shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          {method.title}
                        </p>
                        <p className="text-sm font-semibold text-foreground">{method.value}</p>
                      </div>
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                      {method.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-primary/80">
                      {method.action} <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </ScrollAnimation>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formulario e información operativa */}
      <section id="formulario" className="scroll-mt-24 bg-white py-16 md:py-20">
        <div className="mx-auto w-[90%] max-w-7xl md:w-[80%]">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <ScrollAnimation animation="fade-up">
              <ContactoForm />
            </ScrollAnimation>

            <div className="space-y-8">
              <ScrollAnimation animation="fade-up" delay={120}>
                <div className="rounded-lg bg-background p-8 shadow-md">
                  <h3 className="text-2xl font-bold text-foreground">
                    Información operativa
                  </h3>
                  <div className="mt-6 space-y-5 text-sm text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <Clock className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-foreground">Horarios de atención</p>
                        <p>Consultá por teléfono o WhatsApp la disponibilidad de atención y de fechas.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-foreground">Cobertura</p>
                        <p>Córdoba Capital, Sierras Chicas y toda la provincia de Córdoba.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="fade-up" delay={260}>
                <div
                  id="ubicacion"
                  className="scroll-mt-24 overflow-hidden rounded-lg bg-white shadow-md"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground">Nuestra base en Córdoba</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Consultá la ubicación y coordiná una visita antes de acercarte.
                    </p>
                  </div>
                  <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                    <iframe
                      title="Ubicación de Movibox Mudanzas en Córdoba Capital"
                   src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d108977.01611261496!2d-64.1896443!3d-31.3994723!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432bdd7b0e45ee3%3A0x9ead673f81a48c44!2sMovibox%20mudanzas%20y%20guardamuebles!5e0!3m2!1ses!2sar!4v1787425038224!5m2!1ses!2sar"
                      className="absolute inset-0 h-full w-full"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>










                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto w-[90%] max-w-7xl md:w-[80%]">
          <ScrollAnimation animation="fade-up" className="mx-auto mb-10 max-w-3xl space-y-4 text-center md:mb-12">
            <span className="inline-block text-sm font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              Preguntas frecuentes
            </span>
            <h2 className="text-balance text-3xl font-black leading-tight text-primary sm:text-5xl">
              Resolvemos tus dudas antes de la mudanza
            </h2>
         <p className="text-lg leading-relaxed text-foreground/80">

              Respondemos las consultas más habituales sobre mudanzas y guardamuebles en Córdoba.
            </p>
          </ScrollAnimation>

          <ScrollAnimation animation="fade-up" delay={120}>
            <FAQ faqs={faqs} />
          </ScrollAnimation>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto w-[90%] max-w-4xl text-center md:w-[80%]">
          <ScrollAnimation animation="fade-up" className="space-y-8">
            <h2 className="text-3xl font-black leading-tight text-primary sm:text-5xl">
              ¿Listo para coordinar tu mudanza o flete?
            </h2>
        <p className="text-lg leading-relaxed text-foreground/80">

              Nuestro equipo especializado te asesora en cada etapa: embalaje, traslado, depósito y entrega final. Recibí un presupuesto rápido, claro y sin compromiso.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/mudanzas">Ver servicios de mudanzas</Link>
              </Button>
              <Button size="lg" asChild variant="whatsapp">
                <WhatsAppConversionLink href="https://wa.me/5493512586221">
                  <Image src={wsp} alt="WhatsApp" width={24} height={24} className="brightness-0 invert" />
                  Consultar por WhatsApp
                </WhatsAppConversionLink>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </main>
  );
}
