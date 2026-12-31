"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import { STORAGE_MONTHLY_PLANS, formatARS } from "@/lib/commercial-data";

const boxDetailsByVolume: Record<
  number,
  {
    src: string;
    alt: string;
    capacityText: string;
  }
> = {
  5: {
    src: "/images/guardamuebles/box-5m3.webp",
    alt: "Box de guardamuebles de 5 m³ de Movibox",
    capacityText:
      "Ideal para guardar cajas, una mudanza chica o cosas que necesitás liberar por un tiempo.",
  },
  10: {
    src: "/images/guardamuebles/box-10m3.webp",
    alt: "Box de guardamuebles de 10 m³ de Movibox",
    capacityText:
      "Ideal para departamento de estudiantes o de persona sola, con muebles y cajas.",
  },
  15: {
    src: "/images/guardamuebles/box-15m3.webp",
    alt: "Box de guardamuebles de 15 m³ de Movibox",
    capacityText:
      "Ideal para casa grande o familiar, con más lugar para muebles, electrodomésticos y cajas.",
  },
};

export function SpaceCalculator() {
  const plans = STORAGE_MONTHLY_PLANS;
  const defaultFiveIndex = plans.findIndex((plan) => plan.volumeM3 === 5);
  const [activeIndex, setActiveIndex] = useState(
    defaultFiveIndex >= 0 ? defaultFiveIndex : 0,
  );

  if (!plans.length) return null;

  const current = plans[activeIndex];
  const detail = boxDetailsByVolume[current.volumeM3] ?? {
    src: "/images/guardamuebles/box-10m3.webp",
    alt: `Box de guardamuebles de ${current.volumeM3} m³ de Movibox`,
    capacityText: current.description,
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? plans.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === plans.length - 1 ? 0 : prev + 1));
  };

  const whatsappHref = `https://wa.me/5493512586221?text=${encodeURIComponent(
    `Hola, quiero pedir presupuesto para el guardamuebles de ${current.volumeM3} m³ (${formatARS(current.monthlyPriceARS)}/mes).`,
  )}`;

  const renderSizeSelector = (className = "") => (
    <div
      role="group"
      aria-label="Seleccionar tamaño de guardamuebles"
      className={`flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 ${className}`}
    >
      {plans.map((plan, index) => {
        const isSelected = index === activeIndex;
        return (
          <button
            key={plan.volumeM3}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={isSelected}
            className={`inline-flex h-11 min-w-[5.25rem] cursor-pointer items-center justify-center rounded-lg border px-4 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              isSelected
                ? "border-white bg-white text-[#0B1F44]"
                : "border-white/55 bg-[#1552BE] text-white hover:border-white hover:bg-[#1247A5]"
            }`}
          >
            {plan.volumeM3} m³
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="calcula-tu-espacio"
      aria-label="Calculá tu espacio de guardamuebles"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-[#1D63DC] py-14 text-white md:py-20"
    >
      {/* Flechas laterales en escritorio */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Ver volumen anterior"
        className="absolute top-1/2 left-4 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1F44] transition hover:scale-105 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:inline-flex xl:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Ver volumen siguiente"
        className="absolute top-1/2 right-4 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1F44] transition hover:scale-105 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:inline-flex xl:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mx-auto w-[92%] max-w-6xl md:w-[80%]">
        {/* Título y subtítulo */}
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            Calculá tu espacio
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-white/95 sm:text-base">
            Dejá tus pertenencias en buenas manos. Nosotros nos encargamos de
            cuidarlas.
          </p>
        </div>

        {/* Contenido principal: Box a la izquierda + Card a la derecha */}
        <div className="mt-7 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Ilustración + selectores debajo en móvil y escritorio */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative flex h-80 w-full max-w-lg items-center justify-center sm:h-96 lg:h-[430px]">
              <img
                src={detail.src}
                alt={detail.alt}
                className="h-full w-auto max-w-full scale-105 object-contain drop-shadow-2xl transition-all duration-300 sm:scale-110"
              />
            </div>

            {renderSizeSelector("mt-5 flex lg:hidden")}
            {renderSizeSelector("mt-5 hidden lg:flex")}
          </div>

          {/* Wrapper relativo en móvil para posicionar las flechas a la altura de la línea separadora */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ver volumen anterior"
              className="absolute top-[52%] -left-3.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1F44] transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary sm:-left-4 sm:h-10 sm:w-10 lg:hidden"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Ver volumen siguiente"
              className="absolute top-[52%] -right-3.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1F44] transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary sm:-right-4 sm:h-10 sm:w-10 lg:hidden"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            {/* Card de altura estable */}
            <div className="flex min-h-[380px] w-full flex-col justify-between rounded-2xl border border-white/60 bg-[#0A225A] p-6 text-left shadow-2xl sm:min-h-[400px] sm:p-8 lg:p-9">
              <div>
                <h3 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                  {current.volumeM3} m³
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                      PRECIO MENSUAL
                    </p>
                    <p className="mt-1 text-2xl font-black text-[#FF6A13] sm:text-3xl">
                      {formatARS(current.monthlyPriceARS)}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                      MEDIDAS DEL BOX
                    </p>
                    <p className="mt-1 text-lg font-bold text-white sm:text-xl">
                      {current.dimensions}
                    </p>
                    <p className="mt-0.5 text-xs text-white/75">
                      Largo × Ancho × Alto
                    </p>
                  </div>
                </div>

                <div className="my-6 h-px w-full bg-white/20" />

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                    IDEAL PARA
                  </p>
                  <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-white/95 sm:text-base">
                    {detail.capacityText}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col items-center gap-2.5">
                <WhatsAppConversionLink
                  href={whatsappHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-bold text-white transition-colors hover:bg-secondary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50 sm:w-auto"
                >
                  <img
                    src="/images/iconos/wsp.png"
                    alt=""
                    className="h-5 w-5 brightness-0 invert"
                  />
                  Consultar disponibilidad
                </WhatsAppConversionLink>
                <span className="text-center text-xs text-white/75">
                  Consultá disponibilidad y coordiná en minutos por WhatsApp.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
