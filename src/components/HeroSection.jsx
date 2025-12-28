import React from "react";
import { FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import quarryImage from "../assets/hero-quarry.webp";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen text-white overflow-hidden">
      {/* Background Image */}
      <img
        src={quarryImage}
        alt="Quarry Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 h-full flex flex-col justify-center">
        <div>
          <Reveal>
            <p className="uppercase tracking-widest text-sm mb-4">
              1993’TEN BERİ
            </p>
          </Reveal>

          <Reveal>
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight mb-6">
              İşimiz Gücümüz
              <br />
              Sert Taşlar
            </h1>
          </Reveal>

          <Reveal>
            <p className="max-w-xl text-lg text-gray-300 mb-8">
              Bazalt, Porfir ve Granit üretiminde Türkiye'nin öncü madencilik
              şirketi. Doğal taşları yüksek kalite standartlarında işliyor,
              dünyaya ihraç ediyoruz.
            </p>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white text-black px-6 py-3 font-medium transition-transform duration-200"
              >
                İşletmelerimizi Keşfedin
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="border border-white text-white px-6 py-3 font-medium transition-transform duration-200"
              >
                İletişime Geçin
              </motion.button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* KEŞFET + Chevron */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white z-10">
        <span className="text-xs mb-1 tracking-wide">KEŞFET</span>
        <FiChevronDown className="text-xl animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
