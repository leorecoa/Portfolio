import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Star, GitFork, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGithubRepos } from '../../hooks/useGithubRepos';
import { CASE_STUDIES } from '../../lib/caseStudies';
import ProductCard from '../ui/ProductCard';
import SectionTitle from '../ui/SectionTitle';

const caseSlugByRepository = new Map(CASE_STUDIES.map(caseStudy => [caseStudy.repositoryUrl, caseStudy.slug]));

const Projects: React.FC = () => {
  const username = "leorecoa";
  const { repos, loading } = useGithubRepos(username);

  return (
    <section id="projects" className="py-20 md:py-24 px-4 relative bg-[#f7f7f5]">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          label="Trabalhos selecionados"
          title={<>Projetos <br className="md:hidden" /><span className="text-[#17452f] italic">reais</span></>}
          subtitle="Sistemas desenvolvidos com foco em arquitetura clara, regras de negócio, controle de acesso e experiência de uso."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="aspect-[4/5] rounded-[2rem] bg-[#fbfaf6] border border-[#d8ddd6] animate-pulse" />
              ))
            ) : (
              repos.map((project, index) => {
                const caseStudySlug = caseSlugByRepository.get(project.link);

                return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group h-full"
                >
                  <ProductCard className="p-5 md:p-7 flex flex-col min-h-[480px] h-full">
                    <div className="relative z-0 mb-6 overflow-hidden rounded-[1.4rem] border border-[#d8ddd6] bg-[#f7f7f5]">
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `Imagem representando o projeto ${project.title}`}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-[16/10] w-full ${project.imageCaption ? 'object-contain' : 'object-cover object-top transition-transform duration-700 group-hover:scale-105'}`}
                      />
                    </div>

                    <div className="relative z-20 transition-transform duration-500 group-hover:translate-y-[-8px]">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map(tag => (
                          <span key={tag} className="px-2.5 py-1 rounded-md bg-[#17452f]/10 text-[8px] font-bold uppercase tracking-widest text-[#17452f] border border-[#17452f]/20">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold font-space text-[#17201b] mb-3 leading-tight group-hover:text-[#17452f] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs md:text-sm text-[#5b665f] line-clamp-3 mb-5 font-light leading-relaxed group-hover:text-[#5b665f] transition-colors">
                        {project.description}
                      </p>

                      {project.imageCaption && (
                        <p className="text-[10px] uppercase tracking-widest text-[#5b665f] mb-4">{project.imageCaption}</p>
                      )}

                      {project.siteUrl && (
                        <a
                          href={project.siteUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Abrir site ${project.title}`}
                          className="inline-flex items-center gap-2 mb-4 mr-6 text-[10px] font-bold uppercase tracking-widest text-[#17452f] hover:text-[#17452f] transition-colors"
                        >
                          Abrir site <ArrowUpRight aria-hidden="true" size={14} />
                        </a>
                      )}

                      {caseStudySlug && (
                        <a
                          href={`#case-${caseStudySlug}`}
                          className="inline-flex items-center gap-2 mb-6 text-[10px] font-bold uppercase tracking-widest text-[#17452f] hover:text-[#17452f] transition-colors"
                        >
                          Ver estudo de caso <ArrowRight aria-hidden="true" size={14} />
                        </a>
                      )}

                      <div className="flex items-center justify-between pt-5 border-t border-[#d8ddd6]">
                        <div className="flex gap-4">
                          {project.stars !== undefined && project.stars > 0 && (
                            <div className="flex items-center gap-1.5 text-[#5b665f] text-[9px] font-bold">
                              <Star aria-hidden="true" size={10} className="text-[#17452f]" />
                              {project.stars}
                            </div>
                          )}
                          {project.forks !== undefined && project.forks > 0 && (
                            <div className="flex items-center gap-1.5 text-[#5b665f] text-[9px] font-bold">
                              <GitFork aria-hidden="true" size={10} className="text-[#17452f]" />
                              {project.forks}
                            </div>
                          )}
                          <div className="flex items-center gap-1.5 text-[#5b665f] text-[9px] font-bold">
                            <ArrowUpRight aria-hidden="true" size={10} className="text-[#17452f]" />
                            Repositório
                          </div>
                        </div>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Abrir repositório ${project.title}`}
                          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#17452f] text-white hover:bg-[#1d5c3f] transition-colors"
                        >
                          <ExternalLink aria-hidden="true" size={16} />
                        </a>
                      </div>
                    </div>
                  </ProductCard>
                </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
