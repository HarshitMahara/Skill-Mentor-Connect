"use client";
import Link from "next/link";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleNetwork from "@/components/ParticleNetwork";
import MagneticButton from "@/components/MagneticButton";
import ServiceCard from "@/components/ServiceCard";
import { Briefcase, Building, GraduationCap, Users } from "lucide-react";

import { isInitialLoaderRunning } from "@/components/Loader";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const trainingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Text entrance
    const runHeroAnimation = () => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            delay: 0.2,
          },
        );
      }
    };

    if (isInitialLoaderRunning) {
      // If loader is active, hold the text animation until the exact moment the loader begins fading out
      setTimeout(runHeroAnimation, 2400);
    } else {
      runHeroAnimation();
    }

    // GSAP Scroll Reveals
    const refs = [missionRef, servicesRef, trainingRef];
    refs.forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current.querySelectorAll(".gsap-reveal"),
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }
    });
  }, []);

  return (
    <main className="min-h-screen bg-background relative selection:bg-accent selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      >
        <ParticleNetwork />

        <div className="z-10 text-center px-6 max-w-5xl mx-auto" ref={textRef}>
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/10 bg-white/50 backdrop-blur-sm text-sm font-semibold tracking-wide text-primary">
            THE PREMIER TALENT PARTNER
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading text-primary leading-[1.05] tracking-tight mb-8">
            Elevate Careers &<br />
            <span className="text-accent underline decoration-4 underline-offset-8">
              Organizations.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-primary/70 mb-12 max-w-2xl mx-auto font-medium">
            A comprehensive platform connecting individuals and organizations
            with the right opportunities, training, and strategic consulting.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="https://www.linkedin.com/company/skillmentor-connect/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton>Discover Opportunities</MagneticButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section
        id="about"
        ref={missionRef}
        className="py-32 bg-white relative z-20"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="gsap-reveal text-3xl md:text-5xl font-bold font-heading text-primary mb-12 leading-tight">
            We are not just a training and recruitment firm.
            <br />
            <span className="text-accent">We are your strategic partner.</span>
          </h2>
          <p className="gsap-reveal text-xl md:text-2xl text-primary/80 leading-relaxed font-light">
            Our mission is to elevate careers and organizations beyond
            boundaries. We provide the expertise and the platform to unlock your
            absolute full potential.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        ref={servicesRef}
        className="py-32 bg-surface relative z-20"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row gap-12 items-center justify-between">
            <div className="md:w-1/2">
              <h2 className="gsap-reveal text-4xl md:text-5xl font-black font-heading text-primary mb-6">
                Our Services
              </h2>
              <p className="gsap-reveal text-lg text-primary/70 mb-8 leading-relaxed">
                Expertly tailored solutions to navigate today&apos;s complex
                professional landscape. We provide comprehensive Recruitment
                Services, strategic HR Consulting, and personalized Career
                Growth programs designed to elevate your organizational and
                individual potential.
              </p>
              <div className="gsap-reveal flex gap-6">
                <Link href="/services">
                  <MagneticButton>Explore All Services</MagneticButton>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4 gsap-reveal">
              <div className="p-6 bg-white rounded-2xl border border-primary/5 flex flex-col items-center text-center gap-3">
                <Briefcase className="text-accent" size={32} />
                <h4 className="font-semibold text-primary">Recruitment</h4>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-primary/5 flex flex-col items-center text-center gap-3">
                <Building className="text-accent" size={32} />
                <h4 className="font-semibold text-primary">HR Consulting</h4>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-primary/5 flex flex-col items-center text-center gap-3 col-span-2">
                <Users className="text-accent" size={32} />
                <h4 className="font-semibold text-primary">Career Growth</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section
        id="training"
        ref={trainingRef}
        className="py-32 bg-white relative z-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3 lg:sticky lg:top-32 w-full text-center lg:text-left z-10 bg-white/90 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none py-4 lg:py-0 border-b border-primary/5 lg:border-none mb-8 lg:mb-0">
              <h2 className="gsap-reveal text-4xl md:text-5xl font-black font-heading text-primary mb-6">
                Training Programs
              </h2>
              <p className="gsap-reveal text-lg text-primary/70 mb-8">
                Enhance skills with our targeted professional training programs.
                From foundational competencies to advanced leadership.
              </p>
              <div className="gsap-reveal">
                <Link href="/training">
                  <MagneticButton>View Full Curriculum</MagneticButton>
                </Link>
              </div>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 gap-4 w-full">
              {[
                "Mastering the Art of Recruitment",
                "Advanced Sourcing & Candidate Management",
                "Strategic Interview Skills",
              ].map((course, idx) => (
                <div
                  key={idx}
                  className="gsap-reveal p-6 rounded-xl border border-primary/10 hover:border-accent/40 bg-surface/50 hover:bg-white transition-colors flex gap-4 items-center group relative overflow-hidden"
                >
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 group-hover:scale-150 transition-transform"></div>
                  <h4 className="font-semibold text-primary/90 text-lg">
                    {course}
                  </h4>
                </div>
              ))}
              <div className="gsap-reveal mt-4 p-6 rounded-xl border border-dashed border-primary/20 flex justify-center items-center bg-surface/30">
                <p className="text-primary/60 font-medium">
                  + 9 more specialized programs available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
