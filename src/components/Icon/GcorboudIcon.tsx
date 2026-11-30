import {FC, memo} from 'react';

import Icon, {IconProps} from './Icon';

const GcorboudIcon: FC<IconProps> = memo(props => (
  <Icon {...props}>
    <text
      x="64"
      y="90"
      textAnchor="middle"
      fontSize="90"
      fontWeight="bold"
      fill="currentColor"
      fontFamily="sans-serif">
      g
    </text>
  </Icon>
));

export default GcorboudIcon;
