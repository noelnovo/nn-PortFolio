import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const {description, aboutItems} = aboutData;
  return (
    <Section className="border-t border-line" sectionId={SectionId.About}>
      <h2 className="text-3xl font-bold tracking-tight text-paper md:text-4xl">About me</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_16rem] lg:gap-20">
        <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed text-muted">{description}</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 self-start md:grid-cols-1">
          {aboutItems.map(({label, text}) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-semibold text-paper">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
