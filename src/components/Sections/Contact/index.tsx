import {FC, memo} from 'react';

import {contact, SectionId} from '../../../data/data';
import Section from '../../Layout/Section';
import ContactForm from './ContactForm';

const Contact: FC = memo(() => {
  const {headerText, items} = contact;
  return (
    <Section className="border-t border-line" sectionId={SectionId.Contact}>
      <h2 className="text-3xl font-bold tracking-tight text-paper md:text-4xl">{headerText}</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_16rem] lg:gap-20">
        <ContactForm />
        <dl className="flex flex-col gap-y-4">
          {items.map(({type, text, href}) => (
            <div key={type}>
              <dt className="text-sm text-muted">{type}</dt>
              <dd>
                <a
                  className="-mx-2 inline-block break-words rounded-md px-2 py-1 font-semibold text-paper underline decoration-line underline-offset-4 hover:decoration-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  href={href}
                  rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  target={href?.startsWith('http') ? '_blank' : undefined}>
                  {text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
