import React from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import rockTexture from "../assets/basalt-texture.webp";

const AboutSection = () => {
  return (
    <section className="bg-[#f9f9f7] py-16 sm:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <Reveal className="w-full md:w-1/2">
          <motion.img
            src={rockTexture}
            alt="Rock Texture"
            className="w-full h-auto object-cover rounded-md"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          />
        </Reveal>

        {/* Text Content */}
        <Reveal className="w-full md:w-1/2">
          <p className="uppercase text-sm tracking-widest text-gray-600 mb-2">
            Hakkımızda
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 leading-snug">
            Köklü Geçmişimiz,
            <br />
            Güçlü Geleceğimiz
          </h2>

          <div className="text-gray-700 text-sm sm:text-base space-y-4 mb-10 leading-relaxed">
            <p>
              Aldur Madencilik San. Tic. Ltd. Şti.,{" "}
              <strong>1993 yılından beri</strong> madencilik ve doğal taşlar
              sektöründe faaliyet göstermektedir.
            </p>
            <p>
              İzmir, Aliağa’da bulunan siyah bazalt ocağında üretime başlayan
              Aldur, süreç içinde üretim, kalite ve yeni ürün arayışlarında
              kendisini geliştirerek bugün Türkiye ve yurt dışı pazarlarında
              haklı bir itibar kazanmıştır.
            </p>
            <p>
              İlerleyen süreçte İzmir Bergama’da granit ve Manisa Muradiye’de
              kırmızı bazalt (porfir) ocaklarını da işletmeye açmıştır.
            </p>
            <p>
              Aldur, kendi ocaklarından çıkardığı hammaddeleri yine kendi
              tesislerinde işleyerek; bloklar, doğal sütunlar, kesilmiş plaka
              taşları, parke taşları ve agregalar gibi geniş yelpazede uç
              ürünler üretmektedir.
            </p>
          </div>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap gap-8 border-t border-gray-300 pt-6"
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
            {[
              { label: "Yıllık Tecrübe", value: "30+" },
              { label: "Maden Sahası", value: "3" },
              { label: "Ülkeye İhracat", value: "50+" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="min-w-[100px]"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutSection;
