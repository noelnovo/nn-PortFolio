import {FC, memo} from 'react';

import {IconProps} from './Icon';

const GcorboudIcon: FC<IconProps> = memo(props => (
  <svg
    className={props.className}
    fill="currentColor"
    viewBox="0 0 128 128"
    width="128"
    xmlns="http://www.w3.org/2000/svg">
    <circle cx="64" cy="64" r="56" fill="none" stroke="currentColor" strokeWidth="4" />
    <text
      x="64"
      y="92"
      textAnchor="middle"
      fontSize="80"
      fontWeight="bold"
      fill="currentColor"
      fontFamily="sans-serif">
      g
    </text>
    {props.children}
  </svg>
));

export default GcorboudIcon;
