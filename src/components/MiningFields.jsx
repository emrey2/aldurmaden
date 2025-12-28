import React from "react";
import { FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

import blackBasalt from "../assets/aliaga-quarry.webp";
import redBasalt from "../assets/muradiye-quarry.webp";
import graniteMine from "../assets/bergama-quarry.webp";

const mines = [
  {
    image: blackBasalt,
    location: "İzmir, Aliağa",
    title: "Siyah Bazalt Ocağı",
    desc: "Bazalt Kırma, Bazalt Granül İşleme, Bazalt ve Granit Blok Kesme tesislerimizle entegre üretim yapılmaktadır.",
    bullets: [
      "Bazalt Parke Taşları",
      "Bazalt Balast Taşları",
      "Mikronize Bazalt Tozları",
    ],
  },
  {
    image: redBasalt,
    location: "Manisa, Muradiye",
    title: "Kırmızı Bazalt (Porfir) Ocağı",
    desc: "Kalitesiyle ve rengiyle Türkiye’de tek olan ocağımızdan kesme tesisimiz için bloklar çıkarılmaktadır.",
    bullets: ["Doğal Kırım Parke Taşları", "Duvar Taşları", "Blok Üretimi"],
  },
  {
    image: graniteMine,
    location: "İzmir, Bergama",
    title: "Granit Ocağı",
    desc: "Granit blok kesme ve işleme tesislerimizde yüksek kaliteli granit ürünleri üretilmektedir.",
    bullets: ["Granit Bloklar", "Kesilmiş Plakalar", "Özel Kesim Ürünler"],
  },
];

const MiningFields = () => {
  return (
    <section className="bg-[#f1f0ee] py-16 sm:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="text-center mb-12">
            <p className="uppercase text-sm tracking-widest text-gray-600 mb-2">
              İşletmelerimiz
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Maden Sahalarımız
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Türkiye'nin farklı bölgelerinde bulunan üç ayrı maden sahamızda,
              doğal taşları en yüksek kalite standartlarında işliyoruz.
            </p>
          </div>
        </Reveal>

        {/* Card Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {mines.map((mine, index) => (
            <motion.div
              key={index}
              className="bg-white border border-gray-200 shadow-sm rounded-md overflow-hidden flex flex-col"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <motion.img
                src={mine.image}
                alt={mine.title}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <FiMapPin className="mr-1" />
                  <span>{mine.location}</span>
                </div>

                <h3 className="text-lg font-semibold mb-3">{mine.title}</h3>

                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {mine.desc}
                </p>

                <ul className="text-sm text-gray-700 space-y-2 mb-6">
                  {mine.bullets.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-black text-base mr-2 leading-5">
                        ●
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <button className="text-sm text-gray-900 font-medium inline-flex items-center hover:underline hover:text-black transition">
                    Detaylı Bilgi <span className="ml-1">→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MiningFields;
