import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import Section from '../Layout/Section';

const Portfolio: FC = memo(() => {
  return (
    <Section className="bg-black" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-8">
        <h2 className="text-2xl font-bold text-white">Some of my work</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <ItemCard item={item} key={`${item.title}-${index}`} />
          ))}
        </div>
      </div>
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const ItemCard: FC<{item: PortfolioItem}> = memo(({item: {url, title, description, Icon}}) => {
  return (
    <a
      className="group flex h-full flex-col gap-y-4 rounded-xl border border-white/10 bg-neutral-900 p-6 transition-colors duration-150 hover:border-fuchsia-400 hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
      href={url}
      rel="noopener noreferrer"
      target="_blank">
      <Icon aria-hidden="true" className="h-10 w-10 text-white" color="white" />
      <div className="flex flex-col gap-y-2">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-stone-300">{description}</p>
      </div>
      <ArrowTopRightOnSquareIcon
        aria-hidden="true"
        className="mt-auto h-5 w-5 shrink-0 self-end text-neutral-400 transition-colors duration-150 group-hover:text-fuchsia-300"
      />
    </a>
  );
});

ItemCard.displayName = 'ItemCard';
