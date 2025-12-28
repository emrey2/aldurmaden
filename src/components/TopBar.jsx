import React from "react";
import { FiPhone, FiMail, FiFileText } from "react-icons/fi";
import Reveal from "./Reveal";

const TopBar = () => {
  return (
    <Reveal className="hidden md:block bg-[#1f1f1f] text-white text-sm">
      <div className="max-w-screen-xl mx-auto px-6 py-2 flex justify-between items-center">
        {/* Left Side */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FiPhone className="text-white text-xs" />
            <span>0 (232) 621 34 00</span>
          </div>
          <div className="flex items-center gap-2">
            <FiMail className="text-white text-xs" />
            <span>info@aldur.com.tr</span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* E-Katalog Button */}
          <button className="flex items-center gap-1 text-white hover:text-gray-300 cursor-pointer focus:outline-none transition-transform duration-150 hover:scale-[1.05]">
            <FiFileText className="text-white text-xs" />
            <span>E-Katalog</span>
          </button>

          {/* Divider */}
          <div className="border-l border-gray-500 h-4" />

          {/* Language Buttons with Separators */}
          <div className="flex items-center text-white gap-1">
            {["EN", "RO", "RU"].map((lang, index, arr) => (
              <React.Fragment key={lang}>
                <button className="hover:text-gray-300 cursor-pointer focus:outline-none px-1 transition-transform duration-150 hover:scale-[1.05]">
                  {lang}
                </button>
                {index < arr.length - 1 && (
                  <span className="text-gray-400">|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default TopBar;
