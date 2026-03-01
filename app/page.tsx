"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaCar, FaSoap, FaShieldAlt, FaMagic } from "react-icons/fa";

export default function SMLandingPage() {

  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-black via-gray-900 to-black">
        
        <motion.img
          src="/logo.png"
          alt="SM Lava Rápido"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-64"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          Estética Automotiva Profissional no Grajaú
        </motion.h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
          Cuidamos do seu veículo com produtos profissionais e acabamento impecável.
        </p>

        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          className="bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 transition px-10 py-4 rounded-2xl text-lg font-bold flex items-center gap-3 shadow-xl"
        >
          <FaWhatsapp size={22} />
          AGENDAR PELO WHATSAPP
        </a>
      </section>


      {/* SERVIÇOS */}
      <section className="py-24 px-6 bg-gray-950">
        <h2 className="text-4xl font-bold text-center mb-16">Nossos Serviços</h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {[
            {
              icon: <FaSoap size={36} />,
              title: "Lavagem Simples",
              desc: "Lavagem externa com acabamento e limpeza interna básica."
            },
            {
              icon: <FaCar size={36} />,
              title: "Lavagem Detalhada",
              desc: "Limpeza completa interna e externa com atenção aos detalhes."
            },
            {
              icon: <FaShieldAlt size={36} />,
              title: "Enceramento e Proteção de Pintura",
              desc: "Proteção contra sol, chuva e sujeira com brilho intenso."
            },
            {
              icon: <FaMagic size={36} />,
              title: "Revitalização de Plásticos",
              desc: "Renovação de para-choques, painéis e partes plásticas externas."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl shadow-lg hover:scale-[1.03] transition"
            >
              <div className="text-red-500 mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MAPA */}
      <section className="px-6 bg-gray-950 text-center">
        <h2 className="text-4xl font-bold mb-12">Nossa Localização</h2>

        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7303.834865600337!2d-46.683898463247374!3d-23.75032359443697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce48acab97b96b%3A0x4e4090276976064b!2sR.%20Dr.%20Nuno%20Guerner%20de%20Almeida%20-%20Parque%20Cocaia%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004850-230!5e0!3m2!1spt-BR!2sbr!4v1772316798204!5m2!1spt-BR!2sbr"
            className="border-0"
            width="100%" height="400" loading="lazy" >
            </iframe>
        </div>
      </section>


      {/* CTA FINAL */}
      <section className="py-24 text-center bg-gradient-to-br from-black via-gray-900 to-black">
        <h2 className="text-4xl font-bold mb-6">
          Agende agora e deixe seu carro como novo.
        </h2>

        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          className="bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 transition px-12 py-5 rounded-2xl text-xl font-bold shadow-xl inline-flex items-center gap-3"
        >
          <FaWhatsapp size={24} />
          FALAR NO WHATSAPP
        </a>
      </section>


      {/* BOTÃO FLUTUANTE */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-xl"
      >
        <FaWhatsapp size={28} />
      </a>

    </main>
  );
}
