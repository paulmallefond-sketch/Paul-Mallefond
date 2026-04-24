import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-6">
      {/* Background Video/Image Alternative */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=2000" 
          alt="Vinyl records"
          className="w-full h-full object-cover opacity-40 scale-110"
        />
      </div>

      <div className="relative z-20 text-center max-w-5xl">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          className="uppercase tracking-[0.4em] text-[10px] mb-8 font-medium"
        >
          Founded in London — Serving the World
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-[10vw] font-serif leading-[0.9] tracking-tighter mb-12"
        >
          THE ART OF THE <br />
          <span className="italic text-brand-gold">PICTURE DISC</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <button className="px-12 py-4 bg-brand-gold text-brand-ink font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors duration-300">
            Start a Project
          </button>
          <button className="group flex items-center gap-4 text-xs uppercase tracking-widest font-semibold border-b border-white/20 pb-1 hover:border-brand-gold transition-colors">
            View Collection
            <motion.span 
              animate={{ x: [0, 5, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
            >→</motion.span>
          </button>
        </motion.div>
      </div>

      {/* Floating Disc Meta */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[-10vw] right-[-10vw] w-[40vw] h-[40vw] border border-white/5 rounded-full hidden lg:flex items-center justify-center p-20"
      >
        <div className="w-full h-full border border-white/10 rounded-full flex items-center justify-center">
          <div className="w-1/2 h-1/2 border border-brand-gold/20 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
