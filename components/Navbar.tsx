"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const background = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.95)"],
  );

  const boxShadow = useTransform(
    scrollY,
    [0, 50],
    ["none", "0 4px 30px rgba(11, 19, 43, 0.05)"],
  );

  useEffect(() => {
    return scrollY.on("change", (latest) => setIsScrolled(latest > 50));
  }, [scrollY]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "Training", path: "/training" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.header
      style={{ background, boxShadow }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${isMenuOpen ? "bg-white" : "backdrop-blur-md"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 md:h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-[50px] h-[50px] md:w-[60px] md:h-[60px] overflow-hidden rounded-lg group-hover:opacity-90 transition-opacity mix-blend-multiply flex-shrink-0">
            <Image
              src="/images/skillmentor_connect_logo.jpeg"
              alt="Skillmentor Connect Logo"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 50px, 60px"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-primary leading-none tracking-tight text-lg md:text-xl transform scale-y-[1.1]">
              SKILLMENTOR
            </span>
            <span className="font-heading font-semibold text-accent leading-none tracking-[0.2em] text-[10px] md:text-xs">
              CONNECT
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;

            return (
              <Link
                key={link.name}
                href={link.path}
                className="relative text-sm font-semibold tracking-wide"
              >
                <span
                  className={`transition-colors duration-300 ${isActive ? "text-accent" : "text-primary/80 hover:text-accent"}`}
                >
                  {link.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary p-2 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col px-6 py-4 pb-8 space-y-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`text-lg font-semibold py-3 border-b border-gray-50 flex items-center justify-between ${
                      isActive ? "text-accent" : "text-primary/80"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
