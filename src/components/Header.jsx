import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50">
      {/* Background glass + gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-90" />
      <div className="relative backdrop-blur-xl bg-white/10 border-b border-white/20">

        <nav className="max-w-7xl mx-auto px-6 lg:px-16 py-4 flex items-center justify-between text-base">

          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="/logo.png"
              alt="Kaf8 Logo"
              className="h-[60px] w-[60px] rounded-xl object-cover shadow-lg"
            />
            <span className="hidden sm:block text-white font-semibold tracking-wide text-lg">
              kaf8
            </span>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-10 font-medium text-white">
            {[
              { label: "À propos", href: "#apropos" },
              { label: "Télécharger", href: "#telecharger" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <li key={item.label} className="relative group">
                <a href={item.href} className="transition">
                  {item.label}
                </a>
                {/* underline animée */}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-yellow-300 transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/20 bg-white/10 backdrop-blur-xl">
            <ul className="flex flex-col px-6 py-6 gap-5 text-white">
              {[
                { label: "À propos", href: "#apropos" },
                { label: "Télécharger l'application", href: "#telecharger" },
                { label: "Nous contacter", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block py-2 hover:text-yellow-300 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
