import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock3, Phone } from "lucide-react";
import { WhatsAppConversionLink } from "@/components/WhatsAppConversionLink";

interface HeroButtonsProps {
  whatsappMessage?: string;
  whatsappLabel?: string;
}

export default function HeroButtons({
  whatsappMessage = "Hola 👋, quería consultar por una mudanza. ¿Me cuentan cómo trabajan y me pasan un presupuesto?",
  whatsappLabel = "Presupuesto por WhatsApp",
}: HeroButtonsProps) {
  const whatsappUrl = `https://wa.me/5493512586221?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div
      data-gsap-hero-cta
      className="mx-0 mt-6 flex w-full max-w-xs flex-col items-start gap-2 lg:w-fit lg:max-w-none"
    >
      <p className="mb-1 flex items-center gap-2 text-base font-medium text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
        <Clock3 className="!h-7 !w-7 shrink-0" aria-hidden="true" />
        <span>
          Respuesta en menos de <strong>5 minutos</strong>
        </span>
      </p>
      <div className="flex w-full flex-col gap-2 lg:w-fit lg:flex-row lg:gap-4">
        <Button
          asChild
          variant="whatsapp"
          size="lg"
          className="h-auto min-h-14 w-full whitespace-normal px-5 py-2.5 text-left text-sm font-bold shadow-none hover:shadow-none lg:w-auto lg:whitespace-nowrap"
        >
          <WhatsAppConversionLink
            href={whatsappUrl}
            className="flex w-full items-center justify-center gap-2 lg:w-auto"
          >
            <Image
              src="/images/iconos/wsp.png"
              alt=""
              width={24}
              height={24}
              className="brightness-0 invert"
            />
            {whatsappLabel}
          </WhatsAppConversionLink>
        </Button>

        <Button
          asChild
          variant="outline"
          size="lg"
          className="h-auto min-h-14 w-full whitespace-normal border-2 border-white px-5 py-2.5 text-left text-sm font-bold text-white shadow-none hover:bg-white hover:text-primary hover:shadow-none lg:w-auto lg:whitespace-nowrap lg:translate-y-2"
        >
          <Link href="tel:+5493512586221" className="flex w-full items-center justify-center gap-2 lg:w-auto">
            <Phone className="!h-6 !w-6" />
            Llamar ahora
          </Link>
        </Button>
      </div>
    </div>
  );
}
