"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function LandingAnimations({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Hero entrance timeline
      const heroTl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1 },
      });

      heroTl
        .from(".hero-label", { y: 30, autoAlpha: 0, duration: 0.6 })
        .from(".hero-title", { y: 60, autoAlpha: 0 }, "<0.15")
        .from(".hero-subtitle", { y: 40, autoAlpha: 0, duration: 0.8 }, "<0.2")
        .from(
          ".hero-actions",
          { y: 30, autoAlpha: 0, duration: 0.6 },
          "<0.15"
        )
        .from(
          ".hero-visual",
          { scale: 0.9, autoAlpha: 0, duration: 1.2, ease: "power2.out" },
          "<0.1"
        );

      // Feature cards — staggered reveal on scroll
      gsap.fromTo(
        ".feature-card",
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".features-section",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Features section title
      gsap.fromTo(
        ".features-title",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".features-section",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Steps section
      gsap.fromTo(
        ".step-item",
        { x: -60, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".steps-section",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".steps-title",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".steps-section",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // CTA section
      gsap.fromTo(
        ".cta-section-content",
        { scale: 0.95, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cta-section",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Floating amber particles in hero
      const particles = containerRef.current.querySelectorAll(".particle");
      particles.forEach((p, i) => {
        gsap.to(p, {
          y: `random(-80, 80)`,
          x: `random(-40, 40)`,
          duration: `random(3, 6)`,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.3,
        });
      });

      // Crucial: Refresh ScrollTrigger after all animations are set up
      // but once the next tick occurs to ensure layout has settled.
      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
