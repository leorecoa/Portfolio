import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { CASE_STUDIES } from '../../lib/caseStudies';
import ProductCard from '../ui/ProductCard';
import SectionTitle from '../ui/SectionTitle';

const CaseStudies: React.FC = () => (
  <section id="case-studies" className="py-20 md:py-28 px-4 bg-[#eef1ec]">
    <div className="max-w-7xl mx-auto">
      <SectionTitle
        label="Estudos de caso"
        title={<>Decisões técnicas <span className="text-[#17452f]">em contexto</span></>}
        subtitle="Problemas reais, escolhas de arquitetura e o estado atual de cada implementação."
      />

      <div className="space-y-8">
        {CASE_STUDIES.map((caseStudy, index) => (
          <motion.article
            key={caseStudy.slug}
            id={`case-${caseStudy.slug}`}
            aria-labelledby={`case-title-${caseStudy.slug}`}
            className="scroll-mt-28"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <ProductCard hoverEffect={false} className="p-6 md:p-10 lg:p-12">
              <header className="border-b border-[#d8ddd6] pb-8 mb-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#17452f]">{caseStudy.status}</span>
                  <span className="text-xs font-mono text-[#5b665f]">0{index + 1}</span>
                </div>
                <h3 id={`case-title-${caseStudy.slug}`} className="text-3xl md:text-5xl font-bold font-space mb-4">
                  {caseStudy.title}
                </h3>
                <p className="max-w-3xl text-[#5b665f] leading-relaxed">{caseStudy.subtitle}</p>
              </header>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-3">Problema</h4>
                  <p className="text-sm text-[#5b665f] leading-relaxed">{caseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-3">Solução</h4>
                  <p className="text-sm text-[#5b665f] leading-relaxed">{caseStudy.solution}</p>
                </div>
              </div>

              <div className="mb-10">
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-4">Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.stack.map(technology => (
                    <span key={technology} className="px-3 py-1.5 rounded-md border border-[#17452f]/20 bg-[#17452f]/5 text-[10px] font-bold text-[#17452f]">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-4">Principais funcionalidades</h4>
                  <ul className="space-y-3 text-sm text-[#5b665f]">
                    {caseStudy.highlights.map(highlight => <li key={highlight}>- {highlight}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-4">Decisões técnicas</h4>
                  <ul className="space-y-3 text-sm text-[#5b665f]">
                    {caseStudy.technicalDecisions.map(decision => <li key={decision}>- {decision}</li>)}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-[#d8ddd6] pt-8">
                <div className="max-w-3xl">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#17201b] mb-3">Resultado atual</h4>
                  <p className="text-sm text-[#5b665f] leading-relaxed">{caseStudy.outcome}</p>
                </div>
                {caseStudy.siteUrl && (
                  <a
                    href={caseStudy.siteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#17452f] hover:text-[#17452f] transition-colors"
                  >
                    Abrir site <ExternalLink aria-hidden="true" size={15} />
                  </a>
                )}
                <a
                  href={caseStudy.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#17452f] hover:text-[#17452f] transition-colors"
                >
                  Ver repositório <ExternalLink aria-hidden="true" size={15} />
                </a>
              </div>
            </ProductCard>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default CaseStudies;
