import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Send, Github, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  const githubUrl = "https://github.com/leorecoa";
  const linkedinUrl = "https://www.linkedin.com/in/leandro-jesse-dev/";

  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden">

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            Vamos construir uma <br />
            <span className="text-[#17452f]">aplicação clara?</span>
          </h2>
          <p className="text-xl text-[#5b665f] mb-12 max-w-2xl mx-auto">
            Aberto para conversar sobre produtos web, APIs, interfaces responsivas, Supabase, FastAPI e projetos com regras de negócio bem definidas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 mb-16">
            <Button variant="primary" href="mailto:leorecoa2@gmail.com">
              Enviar e-mail <Send aria-hidden="true" size={18} />
            </Button>
            <Button variant="secondary" href={githubUrl} target="_blank">
              Perfil no GitHub
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 product-card rounded-full text-[#5b665f] hover:text-[#17452f] hover:border-[#17452f]/50 transition-all hover:scale-110 active:scale-95"
              aria-label="GitHub"
            >
              <Github aria-hidden="true" size={24} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 product-card rounded-full text-[#5b665f] hover:text-[#17452f] hover:border-[#17452f]/50 transition-all hover:scale-110 active:scale-95"
              aria-label="LinkedIn"
            >
              <Linkedin aria-hidden="true" size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="mt-32 pt-12 border-t border-[#d8ddd6] flex flex-col md:flex-row items-center justify-between gap-6 opacity-60 text-sm">
        <p>(c) 2026 Leandro Jesse. Criado com React, TypeScript e Tailwind CSS.</p>
        <div className="flex gap-8">
          <a href="#home" className="hover:text-[#17452f] transition-colors">Voltar ao topo</a>
          <a href="/privacy.html" className="hover:text-[#17452f] transition-colors">Privacidade</a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
