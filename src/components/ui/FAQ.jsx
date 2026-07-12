import { memo } from 'react';
import Accordion from './Accordion';
import SectionTitle from './SectionTitle';
import { cn } from '@/utils';

function FAQ({
  items = [],
  title = 'Câu hỏi thường gặp',
  description,
  eyebrow = 'FAQ',
  className = '',
  align = 'left',
}) {
  return (
    <div className={cn('space-y-8', className)}>
      <SectionTitle
        eyebrow={eyebrow}
        title={title}
        description={description}
        align={align}
      />
      <Accordion items={items} />
    </div>
  );
}

export default memo(FAQ);
