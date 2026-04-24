/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { motion } from "motion/react";
import { Disc } from "lucide-react";

export default function App() {
  return (
    <main className="bg-brand-ink selection:bg-brand-gold selection:text-brand-ink overflow-x-hidden">
      <Navbar />
      <Hero />
      
      <section className="py-24 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              PRECISION <span className="italic text-brand-gold">PRESSING</span> SINCE 1994
            </h2>
            <p className="text-white/60 font-light leading-relaxed">
              Picture Disc International represents the pinnacle of physical media. We don't just press vinyl; we create artifacts. Our proprietary manufacturing process ensures high-fidelity audio coupled with museum-grade visual striking.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-[10vw] font-serif leading-none opacity-5">01</span>
            <span className="uppercase text-[10px] tracking-[0.5em] font-bold text-brand-gold">The Standard</span>
          </div>
        </div>
      </section>

      <Features />

      {/* Gallery Placeholder */}
      <section className="py-32 bg-black">
        <div className="grid md:grid-cols-3 gap-1">
          {[1,2,3].map((id) => (
            <motion.div 
              key={id}
              whileHover={{ scale: 1.02 }}
              className="aspect-square bg-white/5 overflow-hidden"
            >
              <img 
                src={`https://images.unsplash.com/photo-${id === 1 ? '1542204112-163ec182d61d' : id === 2 ? '1576402187878-974f70c890a5' : '1539375665275-f9ad415bf9c2'}?auto=format&fit=crop&q=80&w=800`}
                alt="Product"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-24 px-6 border-t border-white/10 text-center">
        <Disc className="w-12 h-12 text-brand-gold mx-auto mb-12 animate-spin-slow" />
        <p className="text-[10px] uppercase tracking-[0.5em] opacity-30 mb-2">
          Picture Disc International Ltd.
        </p>
        <p className="text-[10px] uppercase tracking-[0.3em] opacity-20">
          All Rights Reserved &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}
