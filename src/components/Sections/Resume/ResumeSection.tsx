import {FC, memo, PropsWithChildren} from 'react';

const ResumeSection: FC<PropsWithChildren<{title: string}>> = memo(({title, children}) => (
  <div>
    <h2 className="text-3xl font-bold tracking-tight text-paper md:text-4xl">{title}</h2>
    <div className="mt-8 flex flex-col">{children}</div>
  </div>
));

ResumeSection.displayName = 'ResumeSection';
export default ResumeSection;
