import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold text-black">FINEDGE INC.</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-medium text-gray-800">
          <a href="#hero" className="hover:text-black transition">Home</a>
          <a href="#products" className="hover:text-black transition">Products</a>
          <a href="#strength" className="hover:text-black transition">Our Strength</a>
          <a href="#why" className="hover:text-black transition">Why Choose Us</a>
          <Button className="px-5 py-2 bg-black text-white hover:bg-gray-800 transition">Get Quote</Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-md"
        >
          <a href="#hero" className="block px-6 py-3 border-b hover:bg-gray-50" onClick={toggleMenu}>Home</a>
          <a href="#products" className="block px-6 py-3 border-b hover:bg-gray-50" onClick={toggleMenu}>Products</a>
          <a href="#strength" className="block px-6 py-3 border-b hover:bg-gray-50" onClick={toggleMenu}>Our Strength</a>
          <a href="#why" className="block px-6 py-3 border-b hover:bg-gray-50" onClick={toggleMenu}>Why Choose Us</a>
          <Button className="m-4 w-[calc(100%-32px)] py-2 bg-black text-white hover:bg-gray-800 transition">Get Quote</Button>
        </motion.div>
      )}
    </nav>
  );
}