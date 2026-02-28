"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Building2, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-primary text-white/80 py-20 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8text-center md:text-left">
        <div className="flex flex-col gap-6 -mt-2 items-center md:items-start text-center md:text-left">
          <Link href="/" className="inline-block mb-6 group">
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors">
              <div className="relative w-[70px] h-[70px] bg-white rounded-lg flex items-center justify-center p-1.5 flex-shrink-0">
                <Image
                  src="/images/skillmentor_connect_logo.jpeg"
                  alt="Skillmentor Connect Logo"
                  fill
                  className="object-contain"
                  sizes="70px"
                />
              </div>
            </div>
          </Link>
          <p className="text-sm leading-relaxed max-w-sm mt-3">
            Elevating careers and organizations beyond boundaries. Your
            strategic partner in training, consulting, and recruitment.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-heading font-bold text-white mb-6 tracking-wide">
            Contact Us
          </h4>
          <ul className="flex flex-col gap-4 text-sm items-center md:items-start">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-accent" />
              <span>(870) 776-4564</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-accent" />
              <span>Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-center gap-3">
              <Building2 size={18} className="text-accent" />
              <span>Founded 2023</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-heading font-bold text-white mb-6 tracking-wide">
            Our Services
          </h4>
          <ul className="flex flex-col gap-3 text-sm items-center md:items-start">
            <li>
              <Link
                href="/services"
                className="hover:text-accent transition-colors"
              >
                Recruitment Services
              </Link>
            </li>
            <li>
              <Link
                href="/training"
                className="hover:text-accent transition-colors"
              >
                Training Programs
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-accent transition-colors"
              >
                HR Consulting
              </Link>
            </li>
            <li>
              <Link
                href="/training"
                className="hover:text-accent transition-colors"
              >
                Career Growth
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-heading font-bold text-white mb-6 tracking-wide">
            Connect
          </h4>
          <p className="text-sm mb-6 max-w-xs">
            Stay updated with our latest professional training and matching
            methodologies.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/company/skillmentor-connect/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
            >
              <Linkedin size={18} className="text-white" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-xs text-center flex flex-col justify-center items-center gap-4 text-white/50">
        <p>
          &copy; {new Date().getFullYear()} Skillmentor Connect. All rights
          reserved.
        </p>
        <p>Professional Training and Coaching</p>
      </div>
    </footer>
  );
}
