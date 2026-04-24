import { motion } from "motion/react";
import { Disc, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Manufacturing", href: "#" },
    { name: "Picture Discs", href: "#" },
    { name: "Mastering", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3"
      >
        <Disc className="w-8 h-8 text-brand-gold animate-spin-slow" />
        <span className="font-serif text-xl tracking-tighter uppercase font-bold text-white">
          PDI<span className="text-brand-gold font-light lowercase">.int</span>
        </span>
      </motion.div>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-12">
        {navItems.map((item, i) => (
          <motion.a
            key={item.name}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: i * 0.1 }}
            href={item.href}
            className="nav-link"
          >
            {item.name}
          </motion.a>
        ))}
      </div>

      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-0 bg-brand-ink flex flex-col items-center justify-center gap-8 z-40"
        >
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              onClick={() => setIsOpen(false)}
              className="text-4xl font-serif italic"
            >
              {item.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
