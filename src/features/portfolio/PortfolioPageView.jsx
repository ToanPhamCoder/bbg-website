import { memo, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Container,
  SectionTitle,
  PageHero,
  ProjectCard,
  Badge,
  Gallery,
  Card,
  Button,
} from '@/components/ui';
import { portfolioPage } from '@/data';
import { staggerContainer, viewportOnce, cn } from '@/utils';

function CategoryFilter({ categories, active, onChange }) {
  return (
    <div
      className="mb-10 flex flex-wrap gap-2"
      role="group"
      aria-label="Lọc danh mục dự án"
    >
      {categories.map((category) => {
        const selected = category === active;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={selected}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300',
              selected
                ? 'bg-primary shadow-button text-white'
                : 'border-border text-nav hover:border-primary hover:text-primary border bg-white'
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

function CaseStudyBlock({ project }) {
  return (
    <article
      id={project.id}
      className="border-border-soft shadow-card scroll-mt-28 rounded-[24px] border bg-white p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Badge>{project.category}</Badge>
        <h3 className="text-heading text-2xl font-extrabold">
          {project.title}
        </h3>
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-64 w-full rounded-[18px] object-cover sm:h-80"
        />
        <div className="space-y-4">
          <Card className="bg-background border-transparent p-5 shadow-none">
            <h4 className="text-heading mb-2 font-extrabold">Problem</h4>
            <p className="text-paragraph text-sm leading-relaxed">
              {project.problem}
            </p>
          </Card>
          <Card className="bg-background border-transparent p-5 shadow-none">
            <h4 className="text-heading mb-2 font-extrabold">Solution</h4>
            <p className="text-paragraph text-sm leading-relaxed">
              {project.solution}
            </p>
          </Card>
        </div>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-heading mb-3 font-extrabold">Execution</h4>
          <ul className="space-y-2">
            {project.execution.map((item) => (
              <li
                key={item}
                className="text-paragraph before:bg-primary relative pl-4 text-sm before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Card className="bg-primary-light border-transparent">
          <h4 className="text-heading mb-2 font-extrabold">Result</h4>
          <p className="text-paragraph text-sm leading-relaxed">
            {project.result}
          </p>
        </Card>
      </div>

      <h4 className="text-heading mb-4 font-extrabold">Image Gallery</h4>
      <Gallery images={project.gallery} />
    </article>
  );
}

function PortfolioPageView() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [selectedId, setSelectedId] = useState(portfolioPage.projects[0]?.id);

  const filtered = useMemo(() => {
    if (activeCategory === 'Tất cả') return portfolioPage.projects;
    return portfolioPage.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const selectedProject =
    filtered.find((p) => p.id === selectedId) || filtered[0];

  return (
    <>
      <PageHero {...portfolioPage.hero} />

      <section className="section-pad bg-white">
        <Container>
          <SectionTitle
            eyebrow="Projects"
            title="Danh mục dự án"
            description="Lọc theo nhóm dịch vụ để khám phá các case study phù hợp."
            className="mb-8"
          />

          <CategoryFilter
            categories={portfolioPage.categories}
            active={activeCategory}
            onChange={(category) => {
              setActiveCategory(category);
              setSelectedId(null);
            }}
          />

          <motion.div
            className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={(item) => {
                    setSelectedId(item.id);
                    document
                      .getElementById('case-study-detail')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <div id="case-study-detail" className="scroll-mt-28">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <SectionTitle
                eyebrow="Case Study"
                title="Chi tiết dự án"
                description="Problem, Solution, Execution, Result và gallery hình ảnh."
              />
              <Button to="/contact" variant="secondary">
                Tư vấn dự án tương tự
              </Button>
            </div>

            {selectedProject ? (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <CaseStudyBlock project={selectedProject} />
              </motion.div>
            ) : (
              <Card>
                <p className="text-paragraph">
                  Không có dự án trong danh mục này.
                </p>
              </Card>
            )}
          </div>

          <div className="mt-16 space-y-10">
            <SectionTitle
              eyebrow="All Case Studies"
              title="Toàn bộ case study"
              description="Cuộn để xem đầy đủ từng dự án."
            />
            {filtered.map((project) => (
              <CaseStudyBlock key={`full-${project.id}`} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default memo(PortfolioPageView);
export { CategoryFilter, CaseStudyBlock };
