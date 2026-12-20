import {FC, memo} from 'react';

import {IconProps} from './Icon';

const GcorboudIcon: FC<IconProps> = memo(props => (
  <img
    alt="Gcorboud"
    className={props.className}
    src="https://gcorboud.com/favicon-g-64.png"
    style={{ objectFit: 'contain' }}
  />
));

export default GcorboudIcon;
