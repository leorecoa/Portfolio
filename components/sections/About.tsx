import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-4 overflow-hidden relative bg-[#eef1ec]">
      <div aria-hidden="true" className="absolute top-1/2 left-0 -translate-y-1/2 text-[15vw] font-black text-[#17452f]/[0.04] whitespace-nowrap pointer-events-none select-none uppercase tracking-tighter">
        DESENVOLVEDOR DE PRODUTOS COM IA - REACT - TYPESCRIPT - FASTAPI
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#17452f]/20 bg-[#17452f]/5 text-[#17452f] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#17452f] animate-pulse"></span>
              Perfil técnico
            </div>
            <h2 className="text-4xl md:text-7xl font-bold mb-8 md:mb-10 leading-[1] md:leading-[0.9] tracking-tighter">
              Produtos web com <br />
              <span className="text-[#17452f]">arquitetura clara</span>
            </h2>
            <div className="space-y-6 md:space-y-8 text-base md:text-lg text-[#5b665f] leading-relaxed font-light">
              <p className="border-l-2 border-[#17452f]/30 pl-4 md:pl-6 italic text-[#5b665f]">
                "Desenvolvedor de produtos com IA: sistemas em produção, construídos a partir da dor real de quem usa."
              </p>
              <p>
                Sou barbeiro e construo os produtos que a minha própria operação pediu: agenda, comissões e fidelidade para barbearias no Job & Comissões; documentos e contas a pagar com conferência humana no LeiaNota.
              </p>
              <p className="hidden md:block">
                Minha abordagem combina frontend responsivo, APIs bem organizadas, bancos relacionais e regras de acesso para transformar requisitos em aplicações orientadas a produto.
              </p>
            </div>

            <div className="mt-10 md:mt-12 flex flex-wrap gap-8 md:gap-12">
              <div>
                <p className="text-2xl md:text-3xl font-bold font-space text-[#17201b]">React</p>
                <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-[#5b665f] font-bold">Frontend</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold font-space text-[#17201b]">FastAPI</p>
                <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-[#5b665f] font-bold">Backend</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold font-space text-[#17201b]">Supabase</p>
                <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-[#5b665f] font-bold">Data Access</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative group mt-12 lg:mt-0"
          >
            <div className="relative aspect-[4/5] sm:aspect-square md:aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-[#d8ddd6] p-1 md:p-2 bg-[#fbfaf6] shadow-2xl transition-all duration-700">
              <div className="w-full h-full rounded-[1.8rem] md:rounded-[2rem] overflow-hidden relative bg-[#17201b]">
                <img
                  src="https://avatars.githubusercontent.com/u/203870432?v=4"
                  alt="Retrato de Leandro Jessé"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>

                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20">
                  <p className="text-white text-2xl md:text-3xl font-space font-bold tracking-tighter">Leandro Jessé</p>
                  <p className="text-[#17452f] uppercase tracking-[0.2em] text-[8px] md:text-[10px] font-bold mt-1">Desenvolvedor de produtos com IA</p>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 md:-top-12 md:-right-12 w-32 h-32 md:w-48 md:h-48 product-card rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center p-4 md:p-8 border border-[#17452f]/40 shadow-2xl z-20 "
            >
              <div className="text-center">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#17452f]/20 flex items-center justify-center mx-auto mb-2 md:mb-4 border border-[#17452f]/30">
                  <div className="w-2 h-2 rounded-full bg-[#17452f] animate-pulse "></div>
                </div>
                <p className="text-2xl md:text-4xl font-black font-space text-[#17201b] leading-none tracking-tighter">WEB</p>
                <p className="text-[7px] md:text-[10px] uppercase tracking-[0.1em] text-[#17452f]/80 font-black">Produtos</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
