"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";
import Image from "next/image";

const whatsappMessages: Record<string, string> = {
  "/":
    "Hola, necesito presupuesto para mudanza en Córdoba",

  "/servicios":
    "Hola, quiero conocer más sobre sus servicios de mudanzas, fletes y guardamuebles",

  "/mudanzas":
    "Hola 👋, quería consultar por una mudanza. ¿Me cuentan cómo trabajan y me pasan un presupuesto?",

  "/fletes":
    "Hola, quería consultar por un flete. ¿Me pasan un presupuesto?",

  "/guardamuebles":
    "Hola, estoy buscando un guardamuebles en Córdoba. ¿Tienen disponibilidad? Me gustaría recibir información y ayuda para cotizar.",
};

export function WhatsAppButton() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = Math.min(window.innerHeight * 0.75, 520);
      setPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const message =
    whatsappMessages[pathname] ??
    "Hola, necesito presupuesto para mudanza o flete en Córdoba";

  const encodedMessage = encodeURIComponent(message);

  const handleClick = () => {
    window.open(`https://wa.me/5493512586221?text=${encodedMessage}`, "_blank");
  };

  const visibilityClasses = pastHero
    ? "opacity-100 translate-y-0 pointer-events-auto md:opacity-100 md:translate-y-0 md:pointer-events-auto"
    : "opacity-0 translate-y-4 pointer-events-none md:opacity-100 md:translate-y-0 md:pointer-events-auto";

  const buttonClasses = `fixed bottom-6 right-6 z-50 h-[72px] w-[72px] rounded-full bg-whatsapp p-0 shadow-none transition-all duration-300 hover:scale-105 hover:bg-whatsapp-600 hover:shadow-none active:scale-95 ${visibilityClasses}`;

  if (pathname === "/fletes" || pathname === "/mudanzas") {
    const title =
      pathname === "/fletes"
        ? "Solicitar presupuesto de flete por WhatsApp"
        : "Solicitar presupuesto de mudanza por WhatsApp";

    return (
      <Button
        asChild
        variant="whatsapp"
        size="icon"
        className={buttonClasses}
        data-gsap-floating-cta
      >
        <WhatsAppConversionLink
          href={`https://wa.me/5493512586221?text=${encodedMessage}`}
          title={title}
        >
          <Image
            src="/images/iconos/wsp.png"
            alt={title}
            width={40}
            height={40}
            className="brightness-0 invert"
          />
        </WhatsAppConversionLink>
      </Button>
    );
  }

  return (
    <Button
      onClick={handleClick}
      variant="whatsapp"
      size="icon"
      className={buttonClasses}
      data-gsap-floating-cta
      title="Contacto por WhatsApp – Mudanzas y fletes en Córdoba"
      aria-label="Contactar por WhatsApp para mudanzas y fletes en Córdoba"
    >
      <Image
        src="/images/iconos/wsp.png"
        alt=""
        width={40}
        height={40}
        className="brightness-0 invert"
      />
    </Button>
  );
}