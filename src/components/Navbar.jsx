import React, { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="fixed top-0 w-full z-100 bg-gray-900 text-white transition-all duration-500 px-6 md:px-20 h-20 flex justify-between items-center border-b border-white/10"
    >
      {/* Logo on the left */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="p-2 bg-[#1565C0] rounded-xl group-hover:rotate-12 transition-transform">
          <Shield size={24} className="text-white" />
        </div>
        <span className="font-montserrat font-extrabold text-2xl tracking-tighter text-white">Bank.</span>
      </div>

      {/* Navigation links in the center (hidden on mobile) */}
      <nav className="hidden md:flex gap-10 font-medium absolute left-1/2 transform -translate-x-1/2">
        {['Home', 'Services', 'About', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="relative hover:text-[#1565C0] transition-colors group">
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1565C0] transition-all group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Action buttons on the right (hidden on mobile) */}
      <div className="hidden md:flex items-center gap-4">
        <button className="text-white hover:text-[#1565C0] px-6 py-3 rounded-2xl font-medium transition-all duration-300" aria-label="Sign in to your account">
          Login
        </button>
        <button className="bg-[#1565C0] text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-1 active:scale-95 focus:outline-2 focus:outline-blue-500" aria-label="Sign up for a new account">
          Sign Up
        </button>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden p-2 text-white hover:text-[#1565C0] transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle mobile menu">
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-slate-950 z-50 flex flex-col items-center justify-center gap-10 transition-all duration-500 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'} md:hidden`}>
        {/* Close Button */}
        <button className="absolute top-6 right-6 text-white hover:text-[#1565C0] transition-colors" onClick={() => setIsOpen(false)} aria-label="Close mobile menu">
          <X size={32} />
        </button>
        {['Home', 'Services', 'About', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-[#1565C0] transition-colors">
            {item}
          </a>
        ))}
        <div className="flex flex-col gap-4 mt-8">
          <button className="text-white hover:text-[#1565C0] px-8 py-3 rounded-2xl font-medium transition-all duration-300 border border-white/20 hover:border-[#1565C0]" onClick={() => setIsOpen(false)}>
            Login
          </button>
          <button className="bg-[#1565C0] text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors" onClick={() => setIsOpen(false)}>
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;