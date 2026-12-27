import {FC, memo} from 'react';

import Socials from '../Socials';

const currentYear = new Date().getFullYear();

const Footer: FC = memo(() => (
  <footer className="border-t border-line px-4 py-8 lg:px-8">
    <div className="mx-auto flex max-w-screen-lg flex-wrap items-center justify-between gap-4 text-muted">
      <span className="text-sm">© {currentYear} Noel Novo</span>
      <div className="flex gap-x-4">
        <Socials />
      </div>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
