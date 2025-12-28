import React, { useState } from "react";
import { FiMenu, FiX, FiPhone, FiMail, FiFileText } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const navVariants = {
  hidden: { y: -50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const overlayVariants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { type: "spring", stiffness: 80 } },
  exit: { x: "100%", transition: { duration: 0.3 } },
};

const MainNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Header */}
      <motion.header
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm"
      >
        <div className="max-w-screen-xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <div>
            <h1 className="text-2xl font-serif font-bold tracking-wide">
              ALDUR
            </h1>
            <p className="text-xs tracking-widest text-gray-600">MADENCİLİK</p>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {[
              "Anasayfa",
              "Hakkımızda",
              "İşletmelerimiz",
              "Ürünlerimiz",
              "İletişim",
            ].map((item) => (
              <motion.button
                whileHover={{ scale: 1.05 }}
                key={item}
                className="text-sm hover:text-gray-600 cursor-pointer focus:outline-none transition"
              >
                {item}
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden fixed top-0 left-0 w-full h-screen bg-white z-40 p-6 flex flex-col justify-start"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Logo + Close */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-2xl font-serif font-bold tracking-wide">
                  ALDUR
                </h1>
                <p className="text-xs tracking-widest text-gray-600">
                  MADENCİLİK
                </p>
              </div>
              <button
                onClick={toggleMenu}
                className="text-2xl focus:outline-none"
                aria-label="Close menu"
              >
                <FiX />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col space-y-4 border-t border-gray-200 pt-4 mb-6">
              {[
                "Anasayfa",
                "Hakkımızda",
                "İşletmelerimiz",
                "Ürünlerimiz",
                "İletişim",
              ].map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.03 }}
                  className="text-base text-left text-black hover:text-gray-600 focus:outline-none transition"
                >
                  {item}
                </motion.button>
              ))}
            </nav>

            {/* Contact Info */}
            <div className="space-y-4 text-sm text-gray-700 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2">
                <FiPhone className="text-base" />
                <span>0 (232) 621 34 00</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="text-base" />
                <span>info@aldur.com.tr</span>
              </div>
              <div className="flex items-center gap-2">
                <FiFileText className="text-base" />
                <button className="hover:underline focus:outline-none">
                  E-Katalog
                </button>
              </div>
            </div>

            {/* Language Buttons */}
            <div className="flex space-x-4 mt-6 border-t border-gray-200 pt-4">
              {["EN", "RO", "RU"].map((lang) => (
                <motion.button
                  key={lang}
                  whileHover={{ scale: 1.05 }}
                  className="text-sm text-gray-700 hover:text-black transition focus:outline-none"
                >
                  {lang}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MainNav;
