import '../styles/globals.css';

// components
import Layout from '../components/Layout';
import Transition from '../components/Transition';

// router
import { useRouter } from 'next/router';

// head (favicon: generated from public/vaficon.png — see public/favicon.png)
import Head from 'next/head';

// framer motion
import { AnimatePresence, motion } from 'framer-motion';

function MyApp({ Component, pageProps }) {
  const router  = useRouter();
  return (
  <>
  <Head>
    <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  </Head>
  <Layout>
    <AnimatePresence mode='wait'>
      <motion.div key={router.route} className='h-full'>
      <Transition />
      <Component {...pageProps} />
      </motion.div>
    </AnimatePresence>
  </Layout>
  </>
  );
}

export default MyApp;
