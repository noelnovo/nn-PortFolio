import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import {FC, memo} from 'react';

import {aboutData, heroData, SectionId} from '../../data/data';
import {LogoMark} from '../Icon/Icon';
import Section from '../Layout/Section';

const Hero: FC = memo(() => {
  const {name, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <LogoMark className="absolute left-4 top-[max(1rem,env(safe-area-inset-top))] h-9 w-auto sm:hidden" />
      <div className="px-4 pb-16 pt-24 sm:pt-28 md:pb-20 lg:px-8">
        <div className="mx-auto grid max-w-screen-lg items-center gap-10 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_24rem] lg:gap-20">
          <div className="flex flex-col gap-y-8">
            <h1 className="text-5xl font-bold leading-none tracking-tight text-paper sm:text-6xl lg:text-7xl">
              {name}
            </h1>
            <div className="flex max-w-xl flex-col gap-y-4 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
              {description}
            </div>
            <div className="flex flex-wrap gap-3">
              {actions.map(({href, target, rel, text, primary}) => (
                <Link
                  className={classNames(
                    'rounded-md border px-5 py-2.5 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink',
                    primary
                      ? 'border-accent bg-accent text-ink hover:border-paper hover:bg-paper'
                      : 'border-line text-paper hover:border-muted',
                  )}
                  href={href}
                  key={text}
                  rel={rel}
                  target={target}>
                  {text}
                </Link>
              ))}
            </div>
          </div>
          <Image
            alt="Noel Novo"
            className="aspect-square w-full max-w-xs rounded-md object-cover object-top md:aspect-[4/5] md:max-w-none"
            priority
            sizes="(min-width: 1024px) 384px, 320px"
            src={aboutData.profileImageSrc}
          />
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
