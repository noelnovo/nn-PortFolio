import Image from 'next/image';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import Section from '../Layout/Section';

const Portfolio: FC = memo(() => (
  <Section className="border-t border-line" sectionId={SectionId.Portfolio}>
    <h2 className="text-3xl font-bold tracking-tight text-paper md:text-4xl">Projects</h2>
    <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
      {portfolioItems.map(
        ({image, ...item}) =>
          image && (
            <article
              className="flex flex-col gap-5 md:first:col-span-2 md:first:grid md:first:grid-cols-[3fr_2fr] md:first:items-center md:first:gap-8"
              key={item.title}>
              <a
                aria-label={item.links[0].label}
                className="block rounded-md border border-line hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                href={item.links[0].href}
                rel="noopener noreferrer"
                target="_blank">
                <Image
                  alt={image.alt}
                  className="aspect-[16/10] w-full rounded-md object-cover object-top"
                  sizes="(min-width: 768px) 600px, 100vw"
                  src={image.src}
                />
              </a>
              <Details item={item} />
            </article>
          ),
      )}
    </div>
    <div className="mt-14 border-b border-line">
      {portfolioItems.map(
        item =>
          !item.image && (
            <article
              className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[13rem_1fr_auto]"
              key={item.title}>
              <h3 className="text-xl font-semibold text-paper">{item.title}</h3>
              <div className="flex flex-col gap-y-2">
                <p className="max-w-prose leading-relaxed text-muted">{item.description}</p>
                <p className="text-sm text-muted">{item.tech}</p>
              </div>
              <Links links={item.links} />
            </article>
          ),
      )}
    </div>
  </Section>
));

const Details: FC<{item: PortfolioItem}> = memo(({item: {title, description, tech, links}}) => (
  <div className="flex flex-col gap-y-2">
    <h3 className="text-xl font-semibold text-paper">{title}</h3>
    <p className="max-w-prose leading-relaxed text-muted">{description}</p>
    <p className="text-sm text-muted">{tech}</p>
    <Links links={links} />
  </div>
));

const Links: FC<Pick<PortfolioItem, 'links'>> = memo(({links}) => (
  <ul className="-ml-2 flex flex-wrap gap-x-3">
    {links.map(({text, label, href}) => (
      <li key={href}>
        <a
          aria-label={label}
          className="inline-block rounded-md px-2 py-1.5 font-semibold text-accent underline decoration-line underline-offset-4 hover:decoration-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          href={href}
          rel="noopener noreferrer"
          target="_blank">
          {text}
        </a>
      </li>
    ))}
  </ul>
));

Portfolio.displayName = 'Portfolio';
Details.displayName = 'Details';
Links.displayName = 'Links';
export default Portfolio;
