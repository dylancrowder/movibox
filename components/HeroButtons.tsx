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
  whatsappLabel = "Solicitar presupuesto por WhatsApp",
}: HeroButtonsProps) {
  const whatsappUrl = `https://wa.me/5493512586221?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
      {/* WhatsApp - Verde */}
      <Button
        asChild
        variant="whatsapp"
        size="lg"
        className="h-12 rounded-md px-5 text-sm font-bold"
      >
        <WhatsAppConversionLink
          href={whatsappUrl}
          className="flex h-full items-center gap-2"
        >
          <Image
            src={wsp}
            alt="WhatsApp"
            width={24}
            height={24}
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
        className="h-12 rounded-md px-5 text-sm font-bold"
      >
        <Link href="tel:+5493512586221" className="flex h-full items-center gap-2">
          <Phone className="h-4 w-4" />
          Llamar ahora
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      </Button>
    </div>
  );
}
