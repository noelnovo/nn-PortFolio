import {FC, memo} from 'react';

import Icon, {IconProps} from './Icon';

const GcorboudIcon: FC<IconProps> = memo(props => (
  <Icon {...props}>
    <image
      href="https://gcorboud.com/favicon-g-64.png"
      width="128"
      height="128"
      x="0"
      y="0"
    />
  </Icon>
));

export default GcorboudIcon;
