import React, { useState } from 'react';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useMousePosition } from '../../hooks/useMousePosition';

const SHOWCASE = [
  {
    id: 'job',
    name: 'Job & Comissões',
    tagline: 'Agenda, comissões e fidelidade por selos com Google Wallet para barbearias.',
    image: '/assets/job-painel-comissoes.svg',
    imageAlt: 'Painel de comissões do Job & Comissões com dados de demonstração',
    caption: 'Captura com dados de demonstração',
    href: 'https://www.jobecomissoes.com.br',
    domain: 'jobecomissoes.com.br',
    points: ['Agendamento público', 'Comissões e fechamento', 'Selos na Google Wallet'],
  },
  {
    id: 'leianota',
    name: 'LeiaNota',
    tagline: 'Documentos e contas a pagar com conferência humana e fontes.',
    image: 'https://raw.githubusercontent.com/leorecoa/LeiaNota/main/docs/assets/contas-a-pagar-desktop.png',
    imageAlt: 'Tela de contas a pagar do LeiaNota com dados fictícios',
    caption: 'Captura com dados fictícios',
    href: 'https://leianota.onrender.com',
    domain: 'leianota.onrender.com',
    points: ['Leitura de notas e boletos', 'Aprovação da equipe', 'Bloqueio de duplicidade'],
  },
] as const;

const Hero: React.FC = () => {
  const { mouseX, mouseY } = useMousePosition();
  const [activeId, setActiveId] = useState<(typeof SHOWCASE)[number]['id']>('job');
  const active = SHOWCASE.find(item => item.id === activeId) ?? SHOWCASE[0];

  const contentX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const contentY = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-4, 4]);

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-28 md:px-6 md:pt-36" style={{ perspective: '1200px' }}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <motion.div style={{ x: contentX, y: contentY }} className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
            <span className="inline-flex items-center gap-3 rounded-full border border-[#c9d2c9] bg-[#fbfaf6] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#17452f]">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1d5c3f] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#17452f]" />
              </span>
              Desenvolvedor de produtos com IA
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="mb-6 font-black leading-[0.9] tracking-tighter text-[#17201b] text-[15vw] sm:text-[10vw] lg:text-[5.4rem]">
            LEANDRO <br />
            <span className="text-[#17452f]">JESSÉ</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="mb-8 max-w-xl text-base font-light leading-relaxed text-[#5b665f] md:text-lg">
            Sou barbeiro e construo produtos com IA em produção, a partir da dor real de quem usa: Job &amp; Comissões, para barbearias, e LeiaNota, para documentos e contas a pagar.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col gap-4 sm:flex-row">
            <Button variant="primary" href="#projects">
              Explorar projetos <ArrowRight aria-hidden="true" size={14} strokeWidth={3} />
            </Button>
            <Button variant="secondary" href="https://github.com/leorecoa" target="_blank">
              <Github aria-hidden="true" size={14} /> GitHub
            </Button>
          </motion.div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-[#d8ddd6] border-y border-[#d8ddd6] py-4">
            {[
              ['2', 'produtos em produção'],
              ['CI verde', 'antes de cada merge'],
              ['Tela real', 'QA no aparelho'],
            ].map(([value, label]) => (
              <div key={label} className="px-3 first:pl-0">
                <dt className="sr-only">{label}</dt>
                <dd className="font-space text-base font-bold tracking-tight text-[#17452f] md:text-lg">{value}</dd>
                <dd className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5b665f]">{label}</dd>
              </div>
            ))}
          </dl>

          <div aria-hidden="true" className="mt-8 flex items-center gap-4">
            <div className="trilha-selos flex items-center gap-2">
              {Array.from({ length: 10 }).map((_, index) => (
                <span
                  key={index}
                  className="h-3 w-3 rounded-full border border-[#17452f]"
                  style={{ animationDelay: `${index * 0.36}s` }}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5b665f]">
              Cliente que volta
            </span>
          </div>
        </motion.div>

        <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative z-10 rounded-[2rem] border border-[#d8ddd6] bg-[#fbfaf6] p-4 shadow-[0_24px_60px_rgba(23,69,47,0.12)] md:p-5">
          <div role="tablist" aria-label="Produtos em destaque" className="mb-4 grid grid-cols-2 gap-2 rounded-full bg-[#eef1ec] p-1.5">
            {SHOWCASE.map(item => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeId === item.id}
                onClick={() => setActiveId(item.id)}
                className={`min-h-11 rounded-full px-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${activeId === item.id ? 'bg-[#17452f] text-white' : 'text-[#5b665f] hover:text-[#17452f]'}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
              <div className="overflow-hidden rounded-[1.4rem] border border-[#d8ddd6] bg-[#f7f7f5]">
                <div className="flex items-center gap-3 border-b border-[#d8ddd6] bg-[#fbfaf6] px-4 py-2.5">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d8ddd6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d8ddd6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#17452f]" />
                  </span>
                  <span className="truncate rounded-full bg-[#eef1ec] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#5b665f] sm:px-3 sm:text-[11px]">{active.domain}</span>
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#17452f]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1d5c3f]" />
                    <span className="hidden sm:inline">Em produção</span>
                  </span>
                </div>
                <img src={active.image} alt={active.imageAlt} className="aspect-[16/9] w-full object-contain" loading="eager" decoding="async" />
              </div>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a948c]">{active.caption}</p>
              <h2 className="mt-3 font-space text-2xl font-bold tracking-tight text-[#17201b]">{active.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5b665f]">{active.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {active.points.map(point => (
                  <li key={point} className="rounded-full border border-[#c9d2c9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#17452f]">{point}</li>
                ))}
              </ul>
              <a href={active.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#17452f] hover:underline">
                Abrir produto <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
