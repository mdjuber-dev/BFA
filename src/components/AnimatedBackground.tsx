import React from 'react';
import { motion } from 'motion/react';

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base Gradient Shift - More Vibrant */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.15) 0px, transparent 50%), radial-gradient(at 50% 0%, rgba(139, 92, 246, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(59, 130, 246, 0.15) 0px, transparent 50%)',
            'radial-gradient(at 50% 50%, rgba(139, 92, 246, 0.15) 0px, transparent 50%), radial-gradient(at 100% 50%, rgba(59, 130, 246, 0.15) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(139, 92, 246, 0.15) 0px, transparent 50%)',
            'radial-gradient(at 100% 100%, rgba(59, 130, 246, 0.15) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(59, 130, 246, 0.15) 0px, transparent 50%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0"
      />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay pointer-events-none" />

      {/* Glowing Blobs - More Dynamic & Layered */}
      <motion.div
        animate={{
          x: [-100, 200, -100],
          y: [-50, 150, -50],
          scale: [1, 1.4, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-10%] left-[-5%] w-[1000px] h-[1000px] bg-primary-500/30 rounded-full blur-[180px]"
      />

      <motion.div
        animate={{
          x: [100, -250, 100],
          y: [50, -150, 50],
          scale: [1.4, 1, 1.4],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-[-15%] right-[-5%] w-[1200px] h-[1200px] bg-indigo-500/25 rounded-full blur-[200px]"
      />

      <motion.div
        animate={{
          x: [200, -100, 200],
          y: [100, 200, 100],
          opacity: [0.08, 0.15, 0.08],
          scale: [1.2, 1.5, 1.2],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute top-1/3 left-1/3 w-[900px] h-[900px] bg-violet-500/20 rounded-full blur-[220px]"
      />

      {/* Secondary Accent Blobs */}
      <motion.div
        animate={{
          x: [-300, 300, -300],
          y: [300, -300, 300],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1500px] h-[1500px] bg-blue-400/10 rounded-full blur-[250px]"
      />

      {/* Shine / Shimmer Effect - More Dynamic */}
      <motion.div
        animate={{
          x: ['-200%', '300%'],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 4,
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none"
      />

      {/* Floating Particles - More Dynamic */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
              opacity: 0
            }}
            animate={{
              y: ['-10%', '110%'],
              opacity: [0, 0.4, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 15,
            }}
            className="absolute w-1.5 h-1.5 bg-primary-400/30 rounded-full blur-[2px]"
          />
        ))}
      </div>
    </div>
  );
}
