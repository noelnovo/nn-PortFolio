import {FC, memo} from 'react';

export interface IconProps extends React.HTMLAttributes<SVGSVGElement> {
  svgRef?: React.Ref<SVGSVGElement>;
  transform?: string;
}

const Icon: FC<IconProps> = memo(({children, className, svgRef, transform, ...props}) => (
  <svg
    className={className}
    fill="currentColor"
    ref={svgRef}
    transform={transform}
    viewBox="0 0 128 128"
    width="128"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    {children}
  </svg>
));

const MARK = 'M0 0H16A16 16 0 0 1 32 16V32H24V16A8 8 0 0 0 8 16V32H0ZM12 28A4 4 0 1 0 20 28A4 4 0 1 0 12 28Z';

const LETTERS = {
  e: 'M31.72 19A16 16 0 1 0 26.71 27.89L21.35 21.95A8 8 0 0 1 8.58 19ZM8.58 13A8 8 0 0 1 23.42 13Z',
  l: 'M0 -14H8V32H0Z',
  n: 'M0 0H16A16 16 0 0 1 32 16V32H24V16A8 8 0 0 0 8 16V32H0Z',
  o: 'M16 0A16 16 0 1 0 16 32A16 16 0 1 0 16 0ZM16 8A8 8 0 1 1 16 24A8 8 0 1 1 16 8Z',
  v: 'M0 0H8.8L16.5 21L24.2 0H33L21 32H12Z',
};

const WORDMARK = [
  {d: LETTERS.n, x: 0},
  {d: LETTERS.o, x: 37},
  {d: LETTERS.e, x: 73},
  {d: LETTERS.l, x: 111},
  {d: LETTERS.n, x: 126},
  {d: LETTERS.o, x: 163},
  {d: LETTERS.v, x: 197},
  {d: LETTERS.o, x: 232},
];

/** The "n" with an "o" in its doorway. Decorative: name the link or heading around it. */
export const LogoMark: FC<IconProps> = memo(({className}) => (
  <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 32 32">
    <path d={MARK} />
  </svg>
));

/** The mark followed by the "noelnovo" wordmark. Decorative, like LogoMark. */
export const Logo: FC<IconProps> = memo(({className}) => (
  <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 328 46">
    <path d={MARK} transform="scale(1.4375)" />
    <g transform="translate(64 14)">
      {WORDMARK.map(({d, x}) => (
        <path d={d} fillRule="evenodd" key={x} transform={`translate(${x})`} />
      ))}
    </g>
  </svg>
));

LogoMark.displayName = 'LogoMark';
Logo.displayName = 'Logo';

export default Icon;
