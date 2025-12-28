import React from "react";
import Reveal from "./Reveal";

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] text-gray-400 text-sm py-10">
      <Reveal>
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left: Logo */}
          <div className="text-center md:text-left">
            <h1 className="text-xl font-serif font-bold text-white tracking-wide">
              ALDUR
            </h1>
            <p className="text-xs tracking-widest text-gray-400 uppercase mt-1">
              Madencilik
            </p>
          </div>

          {/* Center: Nav Links */}
          <nav className="flex flex-wrap justify-center gap-5 text-sm">
            {[
              "Anasayfa",
              "Hakkımızda",
              "İşletmelerimiz",
              "Ürünlerimiz",
              "İletişim",
            ].map((item, idx) => (
              <a
                href="#"
                key={idx}
                className="hover:text-white transition duration-150"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right: Copyright */}
          <div className="text-center md:text-right text-xs text-gray-500 leading-relaxed">
            © 2025 Aldur Madencilik.
            <br className="md:hidden" />
            Tüm hakları saklıdır.
          </div>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
