import dynamic from 'next/dynamic';
import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Contact from '../components/Sections/Contact';
import Footer from '../components/Sections/Footer';
import Hero from '../components/Sections/Hero';
import Portfolio from '../components/Sections/Portfolio';
import Resume from '../components/Sections/Resume';
import {homePageMeta} from '../data/data';

const Header = dynamic(() => import('../components/Sections/Header'), {ssr: false});

const Home: FC = memo(() => {
  const {title, description} = homePageMeta;
  return (
    <Page description={description} title={title}>
      <a
        className="sr-only z-[60] rounded-md bg-paper font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:px-4 focus:py-2"
        href="#portfolio">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Resume />
        <About />
        <Contact />
      </main>
      <Footer />
    </Page>
  );
});

export default Home;
