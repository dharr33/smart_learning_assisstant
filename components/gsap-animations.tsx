"use client"

import type React from "react"

import { useEffect, useRef } from "react"

interface GSAPAnimationsProps {
  containerRef: React.RefObject<HTMLDivElement>
}

export function GSAPAnimations({ containerRef }: GSAPAnimationsProps) {
  const gsapRef = useRef<any>(null)
  const ScrollTriggerRef = useRef<any>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        // Check if we're in browser environment
        if (typeof window === "undefined") {
          console.log("GSAP: Server-side rendering detected, skipping animations")
          return
        }

        // Dynamically import GSAP with timeout
        const gsapPromise = import("gsap")
        const scrollTriggerPromise = import("gsap/ScrollTrigger")

        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error("GSAP loading timeout")), 5000)
        })

        const [gsapModule, ScrollTriggerModule] = (await Promise.race([
          Promise.all([gsapPromise, scrollTriggerPromise]),
          timeoutPromise,
        ])) as [any, any]

        gsapRef.current = gsapModule.gsap
        ScrollTriggerRef.current = ScrollTriggerModule.ScrollTrigger

        const gsap = gsapRef.current
        const ScrollTrigger = ScrollTriggerRef.current

        if (!gsap || !ScrollTrigger) {
          throw new Error("GSAP modules not loaded properly")
        }

        gsap.registerPlugin(ScrollTrigger)

        // Header animations
        const headerTl = gsap.timeline()
        headerTl
          .from(".gsap-logo", {
            scale: 0,
            rotation: -180,
            duration: 1,
            ease: "back.out(1.7)",
          })
          .from(
            ".gsap-sparkle",
            {
              scale: 0,
              rotation: 360,
              duration: 0.8,
              ease: "elastic.out(1, 0.3)",
            },
            "-=0.5",
          )
          .from(
            ".gsap-title",
            {
              y: 50,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6",
          )
          .from(
            ".gsap-subtitle",
            {
              y: 30,
              opacity: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.4",
          )
          .from(
            ".gsap-tagline",
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.3",
          )

        // Badges animation
        gsap.from(".gsap-badges > *", {
          scale: 0,
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 1.2,
        })

        // Status animation
        gsap.from(".gsap-status", {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          delay: 1.5,
        })

        // Navigation animation
        gsap.from(".gsap-nav", {
          y: -100,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.5,
        })

        // Voice panel animation
        gsap.from(".gsap-voice-panel", {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.8,
        })

        // Controls stagger animation
        gsap.from(".gsap-controls > *", {
          scale: 0.8,
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 1.1,
        })

        // Particle animations
        gsap.to(".gsap-particle", {
          y: "random(-20, 20)",
          x: "random(-20, 20)",
          rotation: "random(0, 360)",
          duration: "random(3, 6)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: {
            amount: 2,
            from: "random",
          },
        })

        // Hero section scroll animations
        ScrollTrigger.create({
          trigger: ".gsap-hero",
          start: "top 80%",
          end: "bottom 20%",
          animation: gsap.from(".gsap-hero > *", {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
          }),
        })

        // Features grid animation
        ScrollTrigger.create({
          trigger: ".gsap-features",
          start: "top 80%",
          animation: gsap.from(".gsap-features > *", {
            y: 80,
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
          }),
        })

        // Commands section animation
        ScrollTrigger.create({
          trigger: ".gsap-commands",
          start: "top 80%",
          animation: gsap.from(".gsap-commands", {
            y: 100,
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: "power3.out",
          }),
        })

        // Page content animations
        ScrollTrigger.create({
          trigger: ".gsap-page-content",
          start: "top 80%",
          animation: gsap.from(".gsap-page-content > *", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          }),
        })

        // Hover animations for interactive elements
        const interactiveElements = document.querySelectorAll(".feature-card-enhanced")
        interactiveElements.forEach((element) => {
          const hoverTl = gsap.timeline({ paused: true })
          hoverTl
            .to(element, {
              y: -10,
              scale: 1.02,
              duration: 0.3,
              ease: "power2.out",
            })
            .to(
              element.querySelector(".w-16"),
              {
                rotation: 5,
                scale: 1.1,
                duration: 0.3,
                ease: "back.out(1.7)",
              },
              0,
            )

          element.addEventListener("mouseenter", () => hoverTl.play())
          element.addEventListener("mouseleave", () => hoverTl.reverse())
        })

        // Voice button pulse animation
        const voiceButton = document.querySelector(".voice-control-main")
        if (voiceButton) {
          gsap.to(voiceButton, {
            scale: 1.05,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
        }

        // Smooth scroll behavior
        gsap.to(window, {
          scrollTo: { y: 0, autoKill: false },
          duration: 0,
        })

        // Parallax effect for background elements
        gsap.to(".gsap-particle", {
          yPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: "body",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        })

        // Text reveal animations
        const textElements = document.querySelectorAll("h1, h2, h3, p")
        textElements.forEach((element) => {
          ScrollTrigger.create({
            trigger: element,
            start: "top 90%",
            animation: gsap.from(element, {
              y: 30,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
            }),
          })
        })

        // Command display animation
        const commandDisplay = document.querySelector(".gsap-command")
        if (commandDisplay) {
          gsap.from(commandDisplay, {
            scale: 0.8,
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
          })
        }

        // Refresh ScrollTrigger on resize
        const handleResize = () => {
          ScrollTrigger.refresh()
        }
        window.addEventListener("resize", handleResize)

        return () => {
          window.removeEventListener("resize", handleResize)
          ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        }
      } catch (error) {
        console.warn("GSAP loading failed, using CSS fallbacks:", error.message)

        // Add CSS fallback classes
        document.documentElement.classList.add("no-gsap")

        // Simple CSS-based animations as fallback
        const elements = document.querySelectorAll(".gsap-logo, .gsap-title, .gsap-subtitle")
        elements.forEach((el, index) => {
          if (el instanceof HTMLElement) {
            el.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s both`
          }
        })
      }
    }

    // Add a small delay to ensure DOM is ready
    const timer = setTimeout(loadGSAP, 100)

    return () => {
      clearTimeout(timer)
      if (ScrollTriggerRef.current) {
        ScrollTriggerRef.current.getAll().forEach((trigger: any) => trigger.kill())
      }
    }
  }, [])

  return null
}
