import { memo } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn } from 'react-icons/fa';
import Card from './Card';
import { fadeUp } from '@/utils';

function TeamCard({ member }) {
  return (
    <motion.div variants={fadeUp}>
      <Card hover className="h-full overflow-hidden p-0">
        <img
          src={member.avatar}
          alt={member.name}
          loading="lazy"
          className="h-64 w-full object-cover"
        />
        <div className="p-6">
          <h3 className="text-heading text-lg font-extrabold">{member.name}</h3>
          <p className="text-primary mb-3 text-sm font-semibold">
            {member.role}
          </p>
          <p className="text-paragraph mb-4 text-sm leading-relaxed">
            {member.bio}
          </p>
          {member.linkedin ? (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`LinkedIn của ${member.name}`}
              className="text-nav hover:text-primary bg-background inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </Card>
    </motion.div>
  );
}

export default memo(TeamCard);
