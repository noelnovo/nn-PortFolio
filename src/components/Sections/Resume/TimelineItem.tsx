import {FC, memo, useId, useState} from 'react';
import {MdExpandLess} from 'react-icons/md';

import type {TimelineItem as TimelineItemData} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItemData; alwaysVisible?: boolean}> = memo(({item, alwaysVisible = false}) => {
  const {title, date, location, content} = item;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const contentId = useId();

  if (alwaysVisible) {
    return (
      <article className="relative border-l border-neutral-300 pb-10 pl-5 text-left last:pb-0 sm:pl-8">
        <span aria-hidden="true" className="absolute -left-1 top-2 h-2 w-2 rounded-full bg-fuchsia-700" />
        <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-snug text-neutral-900">{title}</h3>
            <p className="mt-1 font-medium text-fuchsia-800">{location}</p>
          </div>
          <p className="shrink-0 text-sm leading-6 text-neutral-600">{date}</p>
        </div>
        <div className="max-w-prose text-base leading-7 text-neutral-700 [&_li+li]:mt-3 [&_li]:pl-1 [&_li]:marker:text-fuchsia-700">
          {content}
        </div>
      </article>
    );
  }
  return (
    <div className="border-b border-neutral-300 last:border-b-0">
      <h3>
        <button
          aria-controls={contentId}
          aria-expanded={isOpen}
          className="flex w-full items-center gap-4 rounded-md px-2 py-4 text-left hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-700"
          onClick={() => setIsOpen(open => !open)}
          type="button">
          <span className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
            <span className="min-w-0">
              <span className="block text-xl font-bold leading-snug text-neutral-900">{title}</span>
              <span className="mt-1 block font-medium text-fuchsia-800">{location}</span>
            </span>
            <span className="shrink-0 text-sm leading-6 text-neutral-600">{date}</span>
          </span>
          <MdExpandLess
            aria-hidden="true"
            className="h-6 w-6 shrink-0 text-neutral-900"
            style={{transform: isOpen ? 'rotate(0)' : 'rotate(-180deg)'}}
          />
        </button>
      </h3>
      <div
        className="max-w-prose px-2 pb-6 pt-2 text-base leading-7 text-neutral-700 [&_li+li]:mt-3"
        hidden={!isOpen}
        id={contentId}>
        {content}
      </div>
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
