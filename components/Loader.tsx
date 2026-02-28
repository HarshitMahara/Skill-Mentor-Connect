"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RotatingRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        {/* Reduced radius from 2.5 to 1.8 */}
        <torusGeometry args={[1.8, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#0B132B"
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        {/* Reduced radius from 2 to 1.5 */}
        <torusGeometry args={[1.5, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#9E3B15"
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>
    </group>
  );
}

export let isInitialLoaderRunning = false;

export default function Loader() {
  const pathname = usePathname();
  // Only show the loader on the home page upon hard refresh (initial mount)
  const [showLoader, setShowLoader] = useState(() => {
    if (pathname === "/") {
      isInitialLoaderRunning = true;
      return true;
    }
    isInitialLoaderRunning = false;
    return false;
  });

  useEffect(() => {
    if (showLoader) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        setShowLoader(false);
        isInitialLoaderRunning = false;
      }, 2500); // 2.5 seconds loading sequence

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [showLoader]);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
          transition={{ duration: 1, ease: "easeInOut" }} // Much smoother, gentle exit
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white overflow-hidden pointer-events-auto"
        >
          {/* Subtle 3D rotating rings in the background */}
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <RotatingRings />
            </Canvas>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            {/* Logo with 3D perspective flip entry */}
            <motion.div
              initial={{ rotateY: -180, opacity: 0, scale: 0.8 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="relative w-[200px] h-[200px] md:w-[280px] md:h-[280px] mb-6 flex items-center justify-center"
            >
              <Image
                src="/images/skillmentor_connect_logo.jpeg"
                alt="Skillmentor Connect Logo"
                fill
                className="object-contain mix-blend-multiply"
                sizes="(max-width: 768px) 200px, 280px"
                priority
              />
            </motion.div>

            {/* Company Name */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center text-center"
            >
              <span className="font-heading font-black text-primary text-5xl md:text-6xl tracking-tight mb-3">
                SKILLMENTOR
              </span>
              <span className="font-heading font-bold text-accent text-lg md:text-xl tracking-[0.4em]">
                CONNECT
              </span>
            </motion.div>

            {/* Minimalist Loading Bar */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 240, opacity: 1 }} // Wider loading bar to match the bigger logo
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="h-[3px] bg-primary/10 mt-16 rounded-full relative overflow-hidden"
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-0 bottom-0 w-1/2 bg-accent rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
