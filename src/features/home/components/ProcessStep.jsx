import { memo } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '@/utils';

function ProcessStep({ step, index, total }) {
  return (
    <motion.div
      variants={fadeUp}
      className="relative flex flex-1 flex-col items-center text-center"
    >
      {index < total - 1 ? (
        <span
          className="bg-primary/20 absolute top-6 left-[58%] hidden h-0.5 w-[84%] lg:block"
          aria-hidden="true"
        />
      ) : null}
      <div className="bg-primary shadow-button relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white">
        {step.step}
      </div>
      <h3 className="text-heading mb-2 text-lg font-extrabold">{step.title}</h3>
      <p className="text-paragraph max-w-[220px] text-sm leading-relaxed">
        {step.description}
      </p>
    </motion.div>
  );
}

export default memo(ProcessStep);
