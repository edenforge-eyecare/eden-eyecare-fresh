"use client";
import React, { ReactNode, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  children: ReactNode;
};

const doctorImages = [
  "/patient_1.jpg",
  "/patient_2.jpg",
  "/patient_3.jpg",
  "/patient_4.jpg",
  "/patient_5.jpg",
];

export default function PersistentAuthLayout({ children }: Props) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % doctorImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">

      {/* Left Side - Animated Doctor Carousel (Persistent) */}
      <div className="w-full lg:w-1/2 relative bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 overflow-hidden lg:border-r-2 border-gray-200">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundSize: '200% 200%',
          }}
        />

        {/* Carousel - Doctor images with smooth transitions */}
        <div className="relative z-10 h-48 sm:h-64 lg:h-full w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{
                duration: 0.7,
                ease: "easeInOut"
              }}
              className="h-full w-full"
            >
              {/* Floating animation wrapper - separate from carousel transitions */}
              <motion.div
                className="h-full w-full relative"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Image
                  src={doctorImages[currentImageIndex]}
                  alt="Happy patient during eye examination"
                  fill
                  priority={currentImageIndex <= 2}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  quality={85}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {doctorImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-white w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Decorative floating circles */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Right Side - Fixed Container with Internal Scroll */}
      <div className="w-full lg:w-1/2 bg-white relative lg:h-screen flex flex-col">
        {/* Top Right Branding - Fixed Header */}
        <div className="sticky top-0 left-0 right-0 z-50 bg-white pt-6 pr-6 flex justify-end">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold text-gray-900">Eye Care</h1>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto lg:overflow-y-auto">
          <div className="flex items-center justify-center min-h-full">
            <motion.div
              className="w-full max-w-lg px-8 pb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </div>
        </div>

        {/* Bottom Copyright - Fixed Footer */}
        <div className="sticky bottom-0 left-0 right-0 z-10 bg-white pb-4 pointer-events-none">
          <p className="text-center text-xs text-gray-500">
            © 2025 Eye Care. All rights reserved
          </p>
        </div>
      </div>

      {/* Reduced motion support */}
      <style jsx global>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
