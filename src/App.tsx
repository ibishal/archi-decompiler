import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const PROJECTS = [
  {
    id: 1,
    title: "The Glass Pavilion",
    subtitle: "RESIDENTIAL / 2025",
    description: "A study in transparency and structural minimalism. The pavilion blurs the boundary between interior and exterior spaces, utilizing ultra-clear glass and a seemingly weightless steel roof.",
    paths: [
      "M 10 80 L 90 80",
      "M 20 80 L 20 30 L 80 30 L 80 80",
      "M 15 30 L 85 30",
      "M 35 80 L 35 40 L 65 40 L 65 80",
      "M 50 40 L 50 80",
      "M 20 40 L 35 40",
      "M 65 40 L 80 40",
      "M 25 30 L 25 20 L 75 20 L 75 30",
      "M 40 20 L 40 10 L 60 10 L 60 20"
    ]
  },
  {
    id: 2,
    title: "Brutal Concrete",
    subtitle: "COMMERCIAL / 2024",
    description: "Embracing the raw texture of cast-in-place concrete. This gallery space uses monumental geometric forms to manipulate natural light, creating dramatic shadows that shift throughout the day.",
    paths: [
      "M 50 20 L 90 40 L 50 60 L 10 40 Z", // Top plane
      "M 10 40 L 10 70 L 50 90 L 50 60", // Left plane
      "M 90 40 L 90 70 L 50 90", // Right plane
      "M 30 50 L 30 80", // Inner vertical
      "M 70 50 L 70 80", // Inner vertical
      "M 20 45 L 40 55 L 40 85 L 20 75 Z", // Cutout left
      "M 60 55 L 80 45 L 80 75 L 60 85 Z"  // Cutout right
    ]
  },
  {
    id: 3,
    title: "Timber Canopy",
    subtitle: "PUBLIC / 2026",
    description: "A sustainable approach to civic architecture. The sweeping glulam timber roof provides shelter while integrating seamlessly with the surrounding parkland, supported by a delicate steel lattice.",
    paths: [
      "M 10 50 Q 50 10 90 50", // Top arch
      "M 10 60 Q 50 20 90 60", // Bottom arch
      "M 10 50 L 10 90", // Left pillar
      "M 90 50 L 90 90", // Right pillar
      "M 30 38 L 30 90", // Inner pillar 1
      "M 50 30 L 50 90", // Inner pillar 2
      "M 70 38 L 70 90", // Inner pillar 3
      "M 10 70 L 90 70", // Horizontal tie
      "M 10 80 L 90 80", // Horizontal tie
      "M 30 38 L 50 70", // Cross brace
      "M 70 38 L 50 70"  // Cross brace
    ]
  }
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col md:flex-row w-full bg-[#f5f5f0] text-stone-900 font-sans relative">
      {/* Fixed Header */}
      <header className="fixed top-8 left-8 md:top-12 md:left-12 z-50 pointer-events-none">
        <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-stone-900">Archi.Studio</h1>
      </header>

      {/* Left Pane - Scrollable Text */}
      <div className="w-full md:w-5/12 flex flex-col">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            className="min-h-screen flex flex-col justify-center p-8 pt-24 md:p-16 md:pt-32 lg:p-24 lg:pt-40 border-b border-stone-300 md:border-none"
            onViewportEnter={() => setActiveIndex(index)}
            viewport={{ amount: 0.5 }}
          >
            {/* Mobile Visual (Hidden on Desktop) */}
            <div className="md:hidden w-full aspect-square bg-[#E4E3E0] relative flex items-center justify-center mb-8 p-8">
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full stroke-[#141414] fill-none drop-shadow-sm p-8"
                strokeWidth="0.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {project.paths.map((path, i) => (
                  <motion.path
                    key={i}
                    d={path}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 2.5, ease: "easeInOut", delay: i * 0.15 }}
                  />
                ))}
              </motion.svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <p className="text-xs font-semibold tracking-widest text-stone-500 mb-6">
                {project.subtitle}
              </p>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-8 text-stone-800">
                {project.title}
              </h2>
              <p className="text-stone-600 leading-relaxed max-w-md text-sm md:text-base">
                {project.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Right Pane - Fixed Visuals (Desktop Only) */}
      <div className="hidden md:flex w-7/12 bg-[#E4E3E0] sticky top-0 h-screen items-center justify-center p-12">
        <div className="relative w-full max-w-lg aspect-square">
          <AnimatePresence mode="wait">
            <motion.svg
              key={activeIndex}
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full stroke-[#141414] fill-none drop-shadow-sm"
              strokeWidth="0.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {PROJECTS[activeIndex].paths.map((path, i) => (
                <motion.path
                  key={i}
                  d={path}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2.5, ease: "easeInOut", delay: i * 0.15 }}
                />
              ))}
            </motion.svg>
          </AnimatePresence>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-8 right-8 text-[10px] font-mono tracking-widest text-stone-500 uppercase">
          Scale 1:100
        </div>
        <div className="absolute bottom-8 right-8 text-[10px] font-mono tracking-widest text-stone-500 uppercase">
          Fig. 0{activeIndex + 1}
        </div>
      </div>
    </div>
  );
}
