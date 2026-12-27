"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const revealSelector =
  "h2,h3,p,article,figure,img,ul,ol,form,blockquote,button,a,iframe,table,dl";

function getRevealTargets(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>(revealSelector)).filter(
    (element) =>
      !element.closest("[data-gsap-managed], [data-gsap-sequence]") &&
      !element.parentElement?.closest(revealSelector)
  );
}

function animateStepSequence(main: HTMLElement) {
  const sequence = main.querySelector<HTMLElement>("[data-gsap-sequence]");
  if (!sequence) return;

  const heading = sequence.querySelector<HTMLElement>(
    "[data-gsap-sequence-heading]"
  );
  if (heading) {
    gsap.fromTo(
      heading,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true,
        },
      }
    );
  }

  const steps = gsap.utils.toArray<HTMLElement>("[data-gsap-step]", sequence);
  steps.forEach((step, index) => {
    const createTrigger = () => ({
      trigger: step,
      start: "top 82%",
      once: true,
    });

    gsap.fromTo(
      step,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: createTrigger(),
      }
    );

    const dots = gsap.utils.toArray<SVGElement>(
      `[data-gsap-step-dot="${index + 1}"]`,
      sequence
    );
    if (dots.length > 0) {
      gsap.fromTo(
        dots,
        { autoAlpha: 0.35, scale: 0.65, transformOrigin: "center center" },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.45,
          delay: 0.12,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: createTrigger(),
        }
      );
    }

    const path = sequence.querySelector<SVGPathElement>(
      `[data-gsap-route-segment="${index + 1}"]`
    );
    if (path) {
      gsap.fromTo(
        path,
        { strokeDashoffset: 18, opacity: 0.25 },
        {
          strokeDashoffset: 0,
          opacity: 0.55,
          duration: 0.9,
          ease: "power1.inOut",
          clearProps: "strokeDashoffset,opacity",
          scrollTrigger: createTrigger(),
        }
      );
    }

    const connector = sequence.querySelector<HTMLElement>(
      `[data-gsap-step-connector="${index + 1}"]`
    );
    if (connector) {
      const line = connector.querySelector<HTMLElement>(
        "[data-gsap-connector-line]"
      );
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: createTrigger(),
          }
        );
      }
    }
  });

  const cta = sequence.querySelector<HTMLElement>(
    "[data-gsap-sequence-cta]"
  );
  if (cta) {
    gsap.fromTo(
      cta,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: cta,
          start: "top 88%",
          once: true,
        },
      }
    );
  }
}

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const navbarTargets = gsap.utils
          .toArray<HTMLElement>(
            "[data-gsap-navbar] img, [data-gsap-navbar] nav a, [data-gsap-navbar] button"
          )
          .filter((element) => element.getClientRects().length > 0);

        gsap.from(navbarTargets, {
          y: -10,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });

        const floatingCta = document.querySelector<HTMLElement>(
          "[data-gsap-floating-cta]"
        );
        if (
          floatingCta &&
          floatingCta.getClientRects().length > 0 &&
          Number(window.getComputedStyle(floatingCta).opacity) > 0
        ) {
          gsap.from(floatingCta, {
            y: 10,
            scale: 0.95,
            autoAlpha: 0,
            duration: 0.5,
            delay: 0.2,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          });
        }
      });

      return () => media.revert();
    }, document.body);

    return () => context.revert();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const main = document.querySelector<HTMLElement>("main");
        if (main) {
          gsap.from(main, {
            autoAlpha: 0,
            duration: 0.35,
            ease: "power1.out",
            clearProps: "opacity,visibility",
          });

          const title = main.querySelector<HTMLElement>("h1");
          const hero = title?.closest<HTMLElement>("section, header") ?? null;

          if (title) {
            const intro =
              title.parentElement?.querySelector<HTMLElement>("p") ?? null;
            const cta =
              hero?.querySelector<HTMLElement>("[data-gsap-hero-cta]") ?? null;
            const heroTargets = [title, intro, cta].filter(
              (target): target is HTMLElement => target !== null
            );

            gsap.from(heroTargets, {
              y: 22,
              autoAlpha: 0,
              duration: 0.75,
              stagger: 0.12,
              delay: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            });

            const heroImage = hero?.querySelector<HTMLElement>("img");
            if (heroImage) {
              gsap.from(heroImage, {
                scale: 1.035,
                duration: 1.2,
                ease: "power2.out",
                clearProps: "transform",
              });
            }
          }

          const mainTargets = getRevealTargets(main).filter(
            (element) => !hero?.contains(element)
          );
          animateStepSequence(main);
          const footer = document.querySelector<HTMLElement>("footer");
          const footerTargets = footer ? getRevealTargets(footer) : [];
          const revealTargets = [...mainTargets, ...footerTargets];

          if (revealTargets.length > 0) {
            gsap.set(revealTargets, { autoAlpha: 0, y: 18 });

            ScrollTrigger.batch(revealTargets, {
              start: "top 90%",
              once: true,
              interval: 0.1,
              batchMax: 5,
              onEnter: (batch) => {
                gsap.to(batch, {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.6,
                  stagger: 0.08,
                  ease: "power2.out",
                  clearProps: "transform,opacity,visibility",
                  overwrite: "auto",
                });
              },
            });
          }
        }
      });

      return () => media.revert();
    }, document.body);

    return () => context.revert();
  }, [pathname]);

  return null;
}
