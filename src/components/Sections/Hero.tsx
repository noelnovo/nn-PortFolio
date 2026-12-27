import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Link from 'next/link';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import {Logo} from '../Icon/Icon';
import Section from '../Layout/Section';
import Socials from '../Socials';

const Hero: FC = memo(() => {
  const {name, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex min-h-[100svh] w-full items-center justify-center bg-gradient-to-br from-black to-fuchsia-700 py-20">
        <Logo className="absolute left-4 top-[max(1.25rem,env(safe-area-inset-top))] h-6 w-auto text-fuchsia-300 sm:hidden" />
        <div className="z-10 max-w-3xl px-4">
          <div className="flex flex-col items-center gap-y-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">{name}</h1>
            {description}
            <div className="flex gap-x-4 text-neutral-100">
              <Socials />
            </div>
            <div className="flex w-full flex-wrap justify-center gap-4">
              {actions.map(({href, target, rel, text, primary, Icon}) => (
                <Link
                  className={classNames(
                    'flex gap-x-2 rounded-full border-2 bg-none px-4 py-2 text-sm font-medium text-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-base',
                    primary ? 'border-fuchsia-400 bg-fuchsia-950/60 ring-fuchsia-400' : 'border-white ring-white',
                  )}
                  href={href}
                  key={text}
                  rel={rel}
                  target={target}>
                  {text}
                  {Icon && <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />}
                </Link>
              ))}
              <a
                className="flex gap-x-2 rounded-full border-2 border-white px-4 py-2 text-sm font-medium text-white ring-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-base"
                href="https://blog.noelnovo.dev"
                rel="noopener noreferrer"
                target="_blank">
                Blog
              </a>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <a
            aria-label="Go to About me"
            className="rounded-full bg-white p-1 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
            href={`/#${SectionId.About}`}>
            <ChevronDownIcon aria-hidden="true" className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
