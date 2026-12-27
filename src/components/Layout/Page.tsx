import {NextPage} from 'next';
import Head from 'next/head';
import {memo, PropsWithChildren} from 'react';

import {HomepageMeta} from '../../data/dataDef';

const SITE_URL = 'https://noelnovo.dev';

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(({children, title, description}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />
        <meta content="website" key="og:type" property="og:type" />
        <meta content={title} key="og:title" property="og:title" />
        <meta content={description} key="og:description" property="og:description" />
        <meta content={SITE_URL} key="og:url" property="og:url" />
        <meta content={`${SITE_URL}/opengraph-image.png?v=2`} key="og:image" property="og:image" />
        <meta content="1200" key="og:image:width" property="og:image:width" />
        <meta content="630" key="og:image:height" property="og:image:height" />
        <meta content="Noel Novo, software developer in Barcelona" key="og:image:alt" property="og:image:alt" />
        <meta content="summary_large_image" key="twitter:card" name="twitter:card" />
      </Head>
      {children}
    </>
  );
});

Page.displayName = 'Page';
export default Page;
