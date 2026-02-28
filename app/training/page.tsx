"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import MagneticButton from "@/components/MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Training() {
  const trainingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (trainingRef.current) {
      gsap.fromTo(
        trainingRef.current.querySelectorAll(".gsap-reveal"),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: trainingRef.current,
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
          ref={trainingRef}
          className="pt-40 pb-32 bg-white relative z-20 min-h-[50vh] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              <div className="lg:w-1/3 lg:sticky lg:top-32 w-full text-center lg:text-left z-10 bg-white/90 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none py-4 lg:py-0 border-b border-primary/5 lg:border-none mb-8 lg:mb-0">
                <div className="inline-block mb-6 px-5 py-2 rounded-full border border-primary/10 bg-surface text-sm font-semibold tracking-wide text-primary shadow-sm">
                  OUR PROGRAMS
                </div>
                <h1 className="gsap-reveal text-4xl md:text-6xl font-black font-heading text-primary mb-6 leading-tight">
                  Training Programs
                </h1>
                <p className="gsap-reveal text-lg text-primary/70 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Enhance skills with our targeted professional training
                  programs. From foundational competencies to advanced
                  organizational leadership.
                </p>
                <div className="gsap-reveal flex justify-center lg:justify-start">
                  <a
                    href="/documents/SkillMentor_Connect_Brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MagneticButton>Download Brochure</MagneticButton>
                  </a>
                </div>
              </div>

              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Mastering the Art of Recruitment",
                  "Advanced Sourcing & Candidate Management",
                  "Strategic Interview Skills",
                  "Understanding Performance Management",
                  "Managing Poor Performance",
                  "How to have a difficult conversation",
                  "Defining Learning Journeys",
                  "Building Mentoring & Buddying Systems",
                  "Diversity and Inclusion",
                  "POSH Training",
                  "Specialized Training for College Students",
                  "Line Manager & HR Generalist Training",
                ].map((course, idx) => (
                  <div
                    key={idx}
                    className="gsap-reveal p-6 rounded-xl border border-primary/10 hover:border-accent/40 bg-surface/50 hover:bg-white transition-colors flex gap-4 items-start group relative overflow-hidden"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0 group-hover:scale-150 transition-transform"></div>
                    <h4 className="font-semibold text-primary/90">{course}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </PageTransition>
  );
}
