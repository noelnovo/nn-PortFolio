import {FC, memo} from 'react';

const GcorboudIcon: FC<{className?: string}> = memo(props => (
  <img
    alt="Gcorboud"
    className={props.className}
    src="https://gcorboud.com/favicon-g-64.png"
    style={{ objectFit: 'contain' }}
  />
));

export default GcorboudIcon;
