import Layout from "../../components/layout/Layout/Layout";
import Hero from "../../components/sections/Hero/Hero";
import SEO from "../../seo/SEO";

const Home = () => {
  return (
    <Layout>
      <SEO
        title="Arsalan Siddique | Graphic Designer in Bangalore"
        description="Professional graphic designer offering branding, advertising creatives, packaging design, print design and marketing materials."
      />

      <Hero />
    </Layout>
  );
};

export default Home;