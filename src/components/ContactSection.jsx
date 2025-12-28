import React from "react";
import { FiPhone, FiMail, FiPrinter } from "react-icons/fi";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const ContactSection = () => {
  return (
    <section className="bg-[#1f1f1f] text-white py-16 sm:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12">
        {/* Left Side */}
        <Reveal className="lg:w-2/3">
          <p className="uppercase text-sm tracking-widest text-gray-400 mb-2">
            İletişim
          </p>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
            Bizimle İletişime Geçin
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mb-10 max-w-xl leading-relaxed">
            Ürünlerimiz ve hizmetlerimiz hakkında detaylı bilgi almak; fiyat
            teklifi talep etmek veya işbirliği fırsatlarını değerlendirmek için
            bizimle iletişime geçebilirsiniz.
          </p>

          {/* Contact Info Cards */}
          <motion.div
            className="grid sm:grid-cols-2 gap-6 text-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {[
              {
                icon: <FiPhone className="mr-2" />,
                label: "TELEFON",
                value: "+90 (232) 621 34 00",
              },
              {
                icon: <FiPhone className="mr-2" />,
                label: "PAZARLAMA",
                value: (
                  <>
                    +90 532 786 67 04 <br />
                    <span className="text-gray-400 text-xs">
                      Mehmet Altınkaynak
                    </span>
                  </>
                ),
              },
              {
                icon: <FiPrinter className="mr-2" />,
                label: "FAKS",
                value: "+90 (232) 621 34 40",
              },
              {
                icon: <FiMail className="mr-2" />,
                label: "E-POSTA",
                value: "info@aldur.com.tr",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-[#2a2a2a] p-5 rounded-md"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <p className="flex items-center mb-1 text-gray-400">
                  {item.icon} {item.label}
                </p>
                <p className="text-white font-medium">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* Right Side with Google Maps */}
        <Reveal className="lg:w-1/3">
          <motion.div
            className="border border-gray-700 p-6 rounded-md text-sm h-fit bg-[#2a2a2a]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-400 uppercase text-xs mb-2">
              Madencilik İşletmesi ve Üretim Tesisleri
            </p>

            <p className="text-white font-medium mb-6 leading-relaxed">
              Bozdevlit Tepe, Çaltıdere Köyü, <br />
              35800 Aliağa / İzmir <br />
              Türkiye
            </p>

            <div className="rounded-md overflow-hidden w-full h-64">
              <iframe
                title="Aldur Madencilik Harita"
                src="https://www.google.com/maps?q=Bozdevlit+Tepe,+%C3%87alt%C4%B1dere+K%C3%B6y%C3%BC,+Alia%C4%9Fa,+%C4%B0zmir,+T%C3%BCrkiye&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
