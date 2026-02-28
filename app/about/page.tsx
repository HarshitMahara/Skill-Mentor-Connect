"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const missionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (missionRef.current) {
      gsap.fromTo(
        missionRef.current.querySelectorAll(".gsap-reveal"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }
  }, []);

  return (
    <PageTransition>
      <main className="min-h-screen bg-background relative selection:bg-accent selection:text-white pt-24">
        <Navbar />

        <section
          ref={missionRef}
          className="py-32 bg-white relative z-20 min-h-[70vh] flex items-center"
        >
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-block mb-8 px-4 py-1.5 rounded-full border border-primary/10 bg-surface text-sm font-semibold tracking-wide text-primary">
              OUR MISSION
            </div>
            <h1 className="gsap-reveal text-4xl md:text-6xl font-bold font-heading text-primary mb-12 leading-tight">
              We are not just a training and recruitment firm.
              <br />
              <span className="text-accent">
                We are your strategic partner.
              </span>
            </h1>
            <p className="gsap-reveal text-xl md:text-2xl text-primary/80 leading-relaxed font-light mb-8">
              Our mission is to elevate careers and organizations beyond
              boundaries. We provide the expertise and the platform to unlock
              your absolute full potential.
            </p>
            <p className="gsap-reveal text-lg text-primary/60 leading-relaxed max-w-2xl mx-auto">
              Founded in Ahmedabad, Gujarat in 2023, Skillmentor Connect has
              rapidly grown into a premier destination for talent acquisition,
              line manager training, HR consulting, and comprehensive
              performance management. We bridge the gap between human potential
              and organizational success.
            </p>
          </div>
        </section>

        <Footer />
      </main>
    </PageTransition>
  );
}
