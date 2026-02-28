"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import ServiceCard from "@/components/ServiceCard";
import { Briefcase, Building, Users } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Services() {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (servicesRef.current) {
      gsap.fromTo(
        servicesRef.current.querySelectorAll(".gsap-reveal"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: servicesRef.current,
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
          ref={servicesRef}
          className="pt-40 pb-32 bg-surface relative z-20 min-h-[50vh] flex flex-col justify-center"
        >
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          ></div>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
            <div className="mb-20 max-w-3xl text-center md:text-left">
              <div className="inline-block mb-6 px-5 py-2 rounded-full border border-primary/10 bg-white/80 backdrop-blur text-sm font-semibold tracking-wide text-primary shadow-sm">
                WHAT WE DO
              </div>
              <h1 className="gsap-reveal text-5xl md:text-7xl font-black font-heading text-primary mb-6 leading-tight">
                Our Services
              </h1>
              <p className="gsap-reveal text-xl text-primary/70 leading-relaxed">
                Expertly tailored solutions to navigate today&apos;s complex
                professional landscape. We cater to Banking, NBFC, FMCG,
                Consulting, and beyond.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gsap-reveal">
              <ServiceCard
                title="Recruitment Services"
                description="Match with the ideal job through expert recruitment services. We handle the end-to-end talent acquisition lifecycle."
                Icon={Briefcase}
                delay={0}
              />
              <ServiceCard
                title="HR Consulting"
                description="Improve organizational effectiveness and navigate complex transformations with dedicated, strategic HR consulting."
                Icon={Building}
                delay={0.1}
              />
              <ServiceCard
                title="Career Growth"
                description="Get empowered with tailored career growth opportunities crafted specifically for your long-term professional trajectory."
                Icon={Users}
                delay={0.2}
              />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </PageTransition>
  );
}
