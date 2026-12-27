"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

interface ScrollAnimationProps {
  children: React.ReactNode
  className?: string
  animation?: "fade-up" | "fade-in" | "slide-in-right" | "slide-in-left" | "zoom-in"
  delay?: number
  threshold?: number
}

export function ScrollAnimation({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  threshold = 0.1,
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const from = {
          "fade-up": { autoAlpha: 0, y: 24 },
          "fade-in": { autoAlpha: 0 },
          "slide-in-right": { autoAlpha: 0, x: 24 },
          "slide-in-left": { autoAlpha: 0, x: -24 },
          "zoom-in": { autoAlpha: 0, scale: 0.95 },
        }[animation]

        gsap.fromTo(
          element,
          from,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.7,
            delay: delay / 1000,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: element,
              start: `top ${Math.round((1 - threshold) * 100)}%`,
              once: true,
            },
          }
        )
      })

      return () => media.revert()
    }, element)

    return () => context.revert()
  }, [animation, delay, threshold])

  return (
    <div ref={ref} data-gsap-managed className={className}>
      {children}
    </div>
  )
}
