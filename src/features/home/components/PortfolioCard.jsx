import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { fadeUp } from '@/utils';

function PortfolioCard({ project }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group shadow-card relative overflow-hidden rounded-[20px]"
    >
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-80"
      />
      <div className="absolute inset-0 bg-[rgba(18,150,219,0.9)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
        <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
          {project.category}
        </span>
        <h3 className="mb-2 text-xl font-extrabold">{project.title}</h3>
        <p className="mb-4 text-sm text-white/90">{project.description}</p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold">
          Xem dự án <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="text-heading shadow-soft absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold transition-opacity duration-300 group-hover:opacity-0">
        {project.category}
      </div>
    </motion.article>
  );
}

export default memo(PortfolioCard);
