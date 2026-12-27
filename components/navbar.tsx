"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";


export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(
        currentScrollY < lastScrollY.current || currentScrollY < 50
      );
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  const baseLinkClass =
    "relative font-semibold text-sm uppercase tracking-[0.14em] transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-secondary after:transition-transform after:duration-200 after:content-['']";

  const linkClass = (href: string) =>
    pathname === href
      ? `${baseLinkClass} font-extrabold text-white after:scale-x-100`
      : `${baseLinkClass} text-white/85 hover:text-secondary hover:after:scale-x-100`;

  const linkClassMobile = (href: string) =>
    pathname === href
      ? "text-primary font-bold text-lg"
      : "text-foreground/80 font-semibold text-lg hover:text-primary transition-colors";

  return (
    <header
      data-gsap-navbar
      className={`fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-primary shadow-lg shadow-black/20 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "lg:-translate-y-full"
      }`}
    >
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link
            href="/"
            title="Ir al inicio"
            className="flex items-center"
          >
            <Image
              src="https://cdn.builder.io/api/v1/image/assets%2F8b62ca2d48894c09820e34e091dc7d21%2F8820e1eb1eec4260809fb46e01336d8d?format=webp&width=800&height=1200"
              alt="Movibox Mudanzas - Empresa de mudanzas y transporte en Córdoba"
              width={320}
              height={107}
              className="h-auto w-[min(52vw,200px)] object-contain lg:w-[220px]"
              quality={60}

            />
          </Link>

          {/* Navegación escritorio */}
          <nav
            className="hidden items-center space-x-6 lg:flex"
            role="navigation"
            aria-label="Navegación principal"
          >
            <Link href="/" className={linkClass("/")}>
              Inicio
            </Link>
            <Link href="/mudanzas" className={linkClass("/mudanzas")}>
              Mudanzas
            </Link>
            <Link href="/fletes" className={linkClass("/fletes")}>
              Flete
            </Link>
            <Link href="/guardamuebles" className={linkClass("/guardamuebles")}>
              Guardamuebles
            </Link>

            <Link href="/contacto" className={linkClass("/contacto")}>
              Contacto
            </Link>
          </nav>

          {/* Menú móvil */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="!h-12 !w-12 text-white hover:bg-white/10 hover:text-white"
                aria-label="Abrir menú"
              >
                <Menu className="!h-8 !w-8" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-white text-foreground"
              aria-label="Menú móvil"
            >
              <div className="flex flex-col gap-6 mt-10">
              
                <Link
                  href="/"
                  onClick={handleLinkClick}
                  className={linkClassMobile("/")}
                  aria-current={pathname === "/" ? "page" : undefined}
                >
                  Inicio
                </Link>
                <Link
                  href="/mudanzas"
                  onClick={handleLinkClick}
                  className={linkClassMobile("/mudanzas")}
                  aria-current={
                    pathname === "/mudanzas" ? "page" : undefined
                  }
                >
                  Mudanzas
                </Link>
                <Link
                  href="/fletes"
                  onClick={handleLinkClick}
                  className={linkClassMobile("/fletes")}
                  aria-current={pathname === "/fletes" ? "page" : undefined}
                >
                  Flete
                </Link>
                <Link
                  href="/guardamuebles"
                  onClick={handleLinkClick}
                  className={linkClassMobile("/guardamuebles")}
                  aria-current={
                    pathname === "/guardamuebles" ? "page" : undefined
                  }
                >
                  Guardamuebles
                </Link>
                <Link
                  href="/contacto"
                  onClick={handleLinkClick}
                  className={linkClassMobile("/contacto")}
                  aria-current={
                    pathname === "/contacto" ? "page" : undefined
                  }
                >
                  Contacto
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
