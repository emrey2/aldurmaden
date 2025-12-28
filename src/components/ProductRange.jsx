import React from "react";
import { FiBox } from "react-icons/fi";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const products = [
  {
    title: "Parke ve Duvar Taşları",
    desc: "Siyah bazalt, kırmızı bazalt ve granit parke taşları, doğal kırım ve kesim ürünleri.",
  },
  {
    title: "Bloklar ve Plakalar",
    desc: "Çeşitli ölçülerde bazalt ve granit bloklar, kesilmiş plaka taşlar, bordürler, oluklar.",
  },
  {
    title: "Agregalar ve Mıcırlar",
    desc: "Bazalt balast taşları, mıcırlar ve inşaat sektörü için agrega ürünleri.",
  },
  {
    title: "Mikronize Tozlar",
    desc: "Endüstriyel kullanım için mikronize bazalt tozlar ve özel işlem görmüş malzemeler.",
  },
];

const ProductRange = () => {
  return (
    <section className="bg-[#f9f9f7] py-16 sm:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start gap-12">
        {/* Left Side */}
        <Reveal className="lg:w-1/2">
          <p className="uppercase text-sm tracking-widest text-gray-600 mb-2">
            Ürünlerimiz
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 leading-snug">
            Geniş Ürün
            <br />
            Yelpazemiz
          </h2>
          <p className="text-gray-700 text-sm sm:text-base mb-6 leading-relaxed">
            Aldur, kendi ocaklarından çıkardığı hammaddeleri yine kendi
            tesislerinde işleyerek; inşaat sektöründen peyzaj düzenlemesine,
            endüstriyel uygulamalardan dekoratif kullanımlara kadar geniş bir
            yelpazede ürün sunmaktadır.
          </p>
          <button className="bg-gray-900 text-white px-6 py-3 text-sm font-semibold hover:bg-gray-700 transition">
            E-Katalog İndir
          </button>
        </Reveal>

        {/* Right Side - Product Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:w-1/2 w-full"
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
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              className="bg-[#f2f2f2] border border-gray-300 p-5 rounded-md"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <FiBox className="text-xl text-gray-800 mb-2" />
              <h3 className="font-semibold mb-1">{product.title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {product.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductRange;
