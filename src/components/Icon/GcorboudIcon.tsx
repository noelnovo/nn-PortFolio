import {FC, memo} from 'react';

const GcorboudIcon: FC<React.ImgHTMLAttributes<HTMLImageElement>> = memo(props => (
  <img
    alt="Gcorboud"
    {...props}
    src="https://gcorboud.com/favicon-g-64.png"
    style={{ objectFit: 'contain', ...(props.style || {}) }}
  />
));

export default GcorboudIcon;
