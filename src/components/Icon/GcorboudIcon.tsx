import {FC, memo} from 'react';

import {IconProps} from './Icon';

const GcorboudIcon: FC<IconProps> = memo(props => (
  <svg
    aria-hidden="true"
    className={props.className}
    fill="currentColor"
    viewBox="0 0 128 128"
    width="128"
    xmlns="http://www.w3.org/2000/svg">
    <circle cx="64" cy="64" fill="none" r="56" stroke="currentColor" strokeWidth="4" />
    <text fill="currentColor" fontFamily="sans-serif" fontSize="80" fontWeight="bold" textAnchor="middle" x="64" y="92">
      g
    </text>
    {props.children}
  </svg>
));

export default GcorboudIcon;
