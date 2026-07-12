import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Badge from './Badge';
import Card from './Card';
import { fadeUp } from '@/utils';
import { cn } from '@/utils';

function ProjectCard({ project, onClick, className = '' }) {
  const content = (
    <>
      <div className="relative overflow-hidden rounded-[18px]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="white">{project.category}</Badge>
        </div>
      </div>
      <div className="mt-5">
        <h3 className="text-heading mb-2 text-xl font-extrabold">
          {project.title}
        </h3>
        <p className="text-paragraph mb-4 text-sm leading-relaxed">
          {project.summary || project.description}
        </p>
        <span className="text-primary inline-flex items-center gap-1 text-sm font-semibold">
          Xem case study
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </>
  );

  return (
    <motion.div variants={fadeUp} className={cn('h-full', className)}>
      {onClick ? (
        <button
          type="button"
          onClick={() => onClick(project)}
          className="group block h-full w-full text-left"
        >
          <Card hover className="h-full">
            {content}
          </Card>
        </button>
      ) : (
        <Link
          to={project.href || `/portfolio#${project.id}`}
          className="group block h-full"
        >
          <Card hover className="h-full">
            {content}
          </Card>
        </Link>
      )}
    </motion.div>
  );
}

export default memo(ProjectCard);
