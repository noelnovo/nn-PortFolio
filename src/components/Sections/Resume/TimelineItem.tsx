import {FC, memo, useId, useState} from 'react';
import {MdExpandLess} from 'react-icons/md';

import type {TimelineItem as TimelineItemData} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItemData; alwaysVisible?: boolean}> = memo(({item, alwaysVisible = false}) => {
  const {title, date, location, content} = item;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const contentId = useId();

  if (alwaysVisible) {
    return (
      <article className="grid gap-x-8 gap-y-3 border-t border-line py-8 last:pb-0 md:grid-cols-[13rem_1fr]">
        <p className="text-muted md:pt-1">{date}</p>
        <div>
          <h3 className="text-xl font-semibold text-paper">{title}</h3>
          <p className="mt-1 text-paper">{location}</p>
          <div className="mt-4 max-w-prose leading-relaxed text-muted [&_li+li]:mt-2">{content}</div>
        </div>
      </article>
    );
  }
  return (
    <div className="border-t border-line last:border-b">
      <h3>
        <button
          aria-controls={contentId}
          aria-expanded={isOpen}
          className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[13rem_1fr_auto]"
          onClick={() => setIsOpen(open => !open)}
          type="button">
          <span className="col-start-1 text-muted">{date}</span>
          <span className="col-start-1 md:col-start-2 md:row-start-1">
            <span className="block text-xl font-semibold text-paper group-hover:text-accent">{title}</span>
            <span className="mt-1 block text-paper">{location}</span>
          </span>
          <MdExpandLess
            aria-hidden="true"
            className="col-start-2 row-span-2 row-start-1 h-6 w-6 text-muted md:col-start-3 md:row-span-1"
            style={{transform: isOpen ? 'rotate(0)' : 'rotate(-180deg)'}}
          />
        </button>
      </h3>
      <div
        className="max-w-prose pb-8 leading-relaxed text-muted md:ml-60 [&_li+li]:mt-3 [&_strong]:font-semibold [&_strong]:text-paper"
        hidden={!isOpen}
        id={contentId}>
        {content}
      </div>
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
