import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import wsp from "@/public/images/iconos/whatsapp.webp";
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
    <div className="mx-0 mt-8 flex w-full max-w-xs flex-col items-start gap-4 sm:max-w-none sm:flex-row sm:justify-start">
      {/* WhatsApp - Verde */}
      <Button
        asChild
        variant="whatsapp"
        size="lg"
        className="h-auto min-h-12 w-full whitespace-normal rounded-md px-5 py-3 text-center text-sm font-bold sm:w-auto"
      >
        <WhatsAppConversionLink
          href={whatsappUrl}
          className="flex items-center gap-2"
        >
          <Image
            src={wsp}
            alt="WhatsApp"
            width={20}
            height={20}
            priority
          />
          {whatsappLabel}
          <ArrowRight className="h-4 w-4 shrink-0" />
        </WhatsAppConversionLink>
      </Button>

      {/* Llamar - Secondary (visible on dark overlay) */}
      <Button
        asChild
        variant="secondary"
        size="lg"
        className="h-auto min-h-12 w-full whitespace-normal rounded-md px-5 py-3 text-center text-sm font-bold sm:w-auto"
      >
        <Link href="tel:+5493512586221" className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          Llamar ahora
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      </Button>
    </div>
  );
}
