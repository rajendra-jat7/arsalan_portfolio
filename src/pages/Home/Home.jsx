import Layout from "../../components/layout/Layout/Layout";

import Hero from "../../components/sections/Hero/Hero";
import Stats from "../../components/sections/Stats/Stats";
import Services from "../../components/sections/Services/Services";
import Portfolio from "../../components/sections/Portfolio/Portfolio";

import SEO from "../../seo/SEO";

const Home = () => {
  return (
    <Layout>
      <SEO
        title="Arsalan Siddique | Graphic Designer"
        description="Professional graphic designer in Bangalore."
      />

      <Hero />

      <Stats />

      <Services />

      <Portfolio />
    </Layout>
  );
};

export default Home;