import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, ShieldCheck, BarChart3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedCounter } from './AnimatedCounter';

export default function Stats() {
  const { t } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(gridRef, { once: true, amount: 0.15 });

  const statsList = [
    {
      id: 'years',
      start: 0,
      target: 10,
      suffix: '+',
      icon: <Award className="w-12 h-12 text-brand-primary-container" />,
      title: t.stats.years_title,
      desc: t.stats.years_desc
    },
    {
      id: 'kpi',
      start: 100,
      target: 0,
      suffix: '%',
      icon: <ShieldCheck className="w-12 h-12 text-brand-primary-container" />,
      title: t.stats.kpi_title,
      desc: t.stats.kpi_desc
    },
    {
      id: 'reports',
      start: 0,
      target: 24,
      suffix: '/7',
      icon: <BarChart3 className="w-12 h-12 text-brand-primary-container" />,
      title: t.stats.reports_title,
      desc: t.stats.reports_desc
    }
  ];

  return (
    <section className="relative py-24 bg-transparent border-y border-brand-outline-variant/10 overflow-hidden w-full max-w-full" id="stats-section">
      {/* Soft background glows instead of photographic images */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary-container/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-on-surface mb-4">
            {t.stats.title}
          </h2>
          <p className="text-sm sm:text-base text-brand-on-surface-variant max-w-2xl mx-auto">
            {t.stats.subtitle}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {statsList.map((st, idx) => (
            <motion.div 
              key={st.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="text-center flex flex-col items-center space-y-4 bg-brand-surface-container-low/40 border border-brand-outline-variant/10 p-8 rounded-2xl backdrop-blur-md hover:border-brand-primary-container/20 transition-all duration-300"
              id={`stat-card-${st.id}`}
            >
              <div className="w-20 h-20 rounded-full bg-brand-primary-container/5 border border-brand-primary-container/10 flex items-center justify-center mb-2">
                {st.icon}
              </div>
              <div className="font-display text-4xl font-extrabold text-brand-primary-container tracking-tight">
                <AnimatedCounter
                  start={st.start}
                  target={st.target}
                  suffix={st.suffix}
                  isInView={isStatsInView}
                />
              </div>
              <div className="font-display text-lg font-bold text-brand-on-surface">
                {st.title}
              </div>
              <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed max-w-xs">
                {st.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Ribbon */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {['React & Next.js', 'TypeScript', 'Cloudflare Edge & D1', 'WordPress', 'Google Ads', 'Technical SEO', 'PageSpeed 95+'].map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full bg-brand-surface-container-low/60 border border-brand-outline-variant/20 text-xs font-semibold text-brand-on-surface-variant"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

