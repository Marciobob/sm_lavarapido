"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaCar, FaSoap, FaShieldAlt, FaMagic,   FaCarSide,FaCog} from "react-icons/fa";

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

        <div className="text-center mt-8 mb-4">
          <a
            href="https://www.gestaozap.site/landpage_pdv/48"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 transition rounded-2xl text-lg font-bold shadow-xl"
          >
            AGENDAR AGORA
          </a>
        </div>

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
        <h2 className="text-4xl font-bold text-center mb-4">
          Nossos Serviços
        </h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Serviços completos de estética automotiva para manter seu veículo
          sempre limpo, protegido e valorizado.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              icon: <FaCar size={36} />,
              title: "Lavagem Externa Básica",
              desc: "Lavagem completa da parte externa com acabamento e pretinho nos pneus."
            },
            {
              icon: <FaSoap size={36} />,
              title: "Lavagem Externa Detalhada",
              desc: "Limpeza minuciosa da pintura, rodas, cantos e acabamentos."
            },
            {
              icon: <FaCarSide size={36} />,
              title: "Higienização Interna",
              desc: "Limpeza interna de bancos, carpetes, painéis e superfícies."
            },
            {
              icon: <FaCog size={36} />,
              title: "Limpeza de Rodas",
              desc: "Limpeza detalhada das rodas e caixas de roda removendo sujeiras acumuladas."
            },
            {
              icon: <FaShieldAlt size={36} />,
              title: "Proteção e Hidratação",
              desc: "Hidratação de plásticos internos e externos para aparência renovada."
            },
            {
              icon: <FaMagic size={36} />,
              title: "Proteção da Pintura",
              desc: "Aplicação de cera líquida para brilho intenso e proteção da pintura."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl shadow-lg hover:scale-105 transition"
            >
              <div className="text-red-500 mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.gestaozap.site/landpage_pdv/48"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 transition rounded-2xl text-lg font-bold shadow-xl"
          >
            AGENDAR AGORA
          </a>
        </div>
      </section>

      {/* MAPA */}
      <section className="px-6 bg-gray-950 text-center">
        <h2 className="text-4xl font-bold mb-12">Nossa Localização</h2>

        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            src="https://maps.google.com/maps?q=-23.73292194624364,-46.6643803109024&z=18&output=embed"
            width="100%"
            height="400"
            className="border-0"
            loading="lazy"
          ></iframe>
        </div>

      <div className="text-center mt-8">
        <a
          href="https://www.gestaozap.site/landpage_pdv/48"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mb-2 px-8 py-4 bg-gradient-to-r from-red-600 to-blue-600 hover:opacity-90 transition rounded-2xl text-lg font-bold shadow-xl"
        >
          AGENDAR AGORA
        </a>
      </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 text-center bg-gradient-to-br from-black via-gray-900 to-black">
        <h2 className="text-4xl font-bold mb-6">
          Agende agora e deixe seu carro como novo.
        </h2>

        {/* CONTATO */}
        <div className="mb-8 space-y-2 text-gray-300 text-lg">
          <p className="font-semibold text-white">
            📞 11 99020-0875
          </p>
          <p>
            Estr. Canal de Cocaia, 4132 - Chácara Gaivotas, São Paulo - SP, 04849-032, Brasil
          </p>
        </div>

        <a
          href="https://wa.me/5511990200875"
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
