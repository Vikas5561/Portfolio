import React, { useState, useEffect } from 'react';
import { HiMoon, HiSun } from 'react-icons/hi';
import { CgMenuRightAlt, CgClose } from 'react-icons/cg';

const Menu = ({ isOpen, toggleMenu, theme, toggleTheme }) => {
  return (
    <div className="text-lg tracking-wider leading-10 border shadow-xl border-slate-300 dark:border-slate-700 text-[#00040f] dark:text-slate-300 mt-5 max-w-[200px] p-3 rounded-lg bg-gradient-to-tl from-[#e1e1e1] to-[#fff] dark:from-[#00040F] dark:to-[#0B274C] absolute right-5 top-16 z-50">
      <ul className="pl-2">
        <li>
          <a href="#about" onClick={toggleMenu} className="hover:text-cyan-500">Home</a>
        </li>
        <li>
          <a href="#achievements" onClick={toggleMenu} className="hover:text-cyan-500">Leadership</a>
        </li>
        <li>
          <a href="#skills" onClick={toggleMenu} className="hover:text-cyan-500">Skills</a>
        </li>
        <li>
          <a href="#education" onClick={toggleMenu} className="hover:text-cyan-500">Education</a>
        </li>
        <li>
          <a href="#projects" onClick={toggleMenu} className="hover:text-cyan-500">Projects</a>
        </li>
        <li>
          <a href="#contact" onClick={toggleMenu} className="hover:text-cyan-500">Contact</a>
        </li>
        <li className="mt-2 border-t border-slate-300 dark:border-slate-700 pt-2">
          <button 
            className="text-lg font-semibold tracking-widest flex items-center gap-2 w-full text-left" 
            onClick={() => {
              toggleTheme();
              toggleMenu();
            }}
          >
            {theme === "dark" ? <><HiSun /> Light</> : <><HiMoon /> Dark</>}
          </button>
        </li>
      </ul>
    </div>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark"); // Default to dark mode as in original site

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <section className="NAVBAR p-5 mx-20 mt-5 font-['Poppins'] max-sm:p-2 max-sm:mx-5 relative">
      <div className="NAVBAR flex justify-end items-center capitalize">
        {/* Desktop Links */}
        <div className="NAVLINKS text-[20px] max-sm:hidden flex gap-12 text-[#00040f] dark:text-[#e1e1e1] items-center">
          <a href="#about" className="hover:text-cyan-500 transition-colors">Home</a>
          <a href="#achievements" className="hover:text-cyan-500 transition-colors">Leadership</a>
          <a href="#projects" className="hover:text-cyan-500 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-500 transition-colors">Contact</a>
          <button onClick={toggleTheme} className="focus:outline-none" aria-label="Toggle Theme">
            {theme === "dark" ? (
              <HiSun className="text-2xl hover:text-cyan-500 transition-colors" />
            ) : (
              <HiMoon className="text-2xl hover:text-cyan-500 transition-colors" />
            )}
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          className="hidden max-sm:block text-[#00040f] dark:text-[#e1e1e1] text-[32px] focus:outline-none"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <CgClose /> : <CgMenuRightAlt />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <Menu 
          isOpen={menuOpen} 
          toggleMenu={() => setMenuOpen(false)} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />
      )}
    </section>
  );
};

export default Navbar;
