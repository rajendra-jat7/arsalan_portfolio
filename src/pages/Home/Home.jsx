import Layout from "../../components/layout/Layout/Layout";

import Hero from "../../components/sections/Hero/Hero";
import Stats from "../../components/sections/Stats/Stats";
import Services from "../../components/sections/Services/Services";
import Portfolio from "../../components/sections/Portfolio/Portfolio";
import SEO from "../../seo/SEO";
// import Hero from "../../components/sections/Hero/Hero";
import AboutPreview from "../../components/sections/About/AboutPreview";
// import Services from "../../components/sections/Services/Services";
import Industries from "../../components/sections/Industries/Industries";
// import Portfolio from "../../components/sections/Portfolio/Portfolio";
import CTA from "../../components/sections/CTA/CTA";

const Home = () => {
  return (
    <Layout>

  <SEO
    title="Arsalan Siddique | Graphic Designer"
    description="Professional graphic designer in Bangalore."
  />

  <Hero />

  <AboutPreview />

  <Services />

  <Industries />

  <Portfolio />

  <CTA />

</Layout>
  );
};

export default Home;