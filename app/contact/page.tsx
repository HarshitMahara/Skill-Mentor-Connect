"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import MagneticButton from "@/components/MagneticButton";
import { Phone, MapPin, Building2, Mail, CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" },
      );
    }
  }, []);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    // Retrieve environment variables
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateIdAdmin =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_ADMIN || "";
    const templateIdUser =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_USER || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!serviceId || (!templateIdAdmin && !templateIdUser) || !publicKey) {
      alert(
        "EmailJS is not fully configured yet. Please add your Template IDs to your .env file.",
      );
      return;
    }

    setIsSubmitting(true);

    // Prepare dual asynchronous requests
    const promises = [];
    if (templateIdAdmin) {
      promises.push(
        emailjs.sendForm(
          serviceId,
          templateIdAdmin,
          formRef.current,
          publicKey,
        ),
      );
    }
    if (templateIdUser) {
      promises.push(
        emailjs.sendForm(serviceId, templateIdUser, formRef.current, publicKey),
      );
    }

    Promise.all(promises).then(
      () => {
        setIsSubmitting(false);
        setIsSuccess(true);
        formRef.current?.reset();

        // Hide toast after 5 seconds
        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      },
      (error) => {
        console.error("FAILED...", error.text);
        setIsSubmitting(false);
        alert(
          "Something went wrong while sending your message. Please try again.",
        );
      },
    );
  };

  return (
    <PageTransition>
      <main className="min-h-screen bg-surface relative selection:bg-accent selection:text-white pt-24 overflow-hidden">
        <Navbar />

        {/* Success Toast Popup */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -50, x: "-50%" }}
              animate={{ opacity: 1, y: 20, x: "-50%" }}
              exit={{ opacity: 0, y: -50, x: "-50%" }}
              className="fixed top-24 left-1/2 z-[100] bg-white px-6 py-4 rounded-2xl shadow-2xl border border-primary/10 flex items-center gap-4"
            >
              <CheckCircle2 className="text-green-500" size={24} />
              <p className="font-semibold text-primary">
                Form submitted! We will contact you soon.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="py-32 relative z-20 min-h-[70vh]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Information */}
              <div>
                <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/10 bg-white text-sm font-semibold tracking-wide text-primary">
                  GET IN TOUCH
                </div>
                <h1 className="text-4xl md:text-5xl font-black font-heading text-primary mb-6">
                  Contact Us
                </h1>
                <p className="text-lg text-primary/70 mb-12 max-w-md">
                  Whether you&apos;re an organization looking to train your
                  managers, or an individual seeking career growth, we are here
                  to partner with you.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5 text-accent">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">Phone</h4>
                      <p className="text-primary/70">(870) 776-4564</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5 text-accent">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Headquarters
                      </h4>
                      <p className="text-primary/70">Ahmedabad, Gujarat</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5 text-accent">
                      <Building2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">
                        Established
                      </h4>
                      <p className="text-primary/70">2023</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div
                ref={containerRef}
                className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_20px_40px_-15px_rgba(11,19,43,0.05)] border border-primary/5"
              >
                <h3 className="text-2xl font-bold font-heading text-primary mb-8">
                  Send us a message
                </h3>
                <form
                  ref={formRef}
                  className="flex flex-col gap-6"
                  onSubmit={sendEmail}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-primary/80">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="first_name"
                        required
                        className="px-4 py-3 rounded-xl border border-primary/10 bg-surface/50 focus:bg-white focus:border-accent/50 focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-primary/80">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="last_name"
                        required
                        className="px-4 py-3 rounded-xl border border-primary/10 bg-surface/50 focus:bg-white focus:border-accent/50 focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-primary/80">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="px-4 py-3 rounded-xl border border-primary/10 bg-surface/50 focus:bg-white focus:border-accent/50 focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-primary/80">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      className="px-4 py-3 rounded-xl border border-primary/10 bg-surface/50 focus:bg-white focus:border-accent/50 focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                  <MagneticButton className="mt-4 self-start">
                    {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  </MagneticButton>
                </form>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </PageTransition>
  );
}
