import Hero from "../components/Hero";
import Services from "../components/Services";
import Process from "../components/Process";
import Projects from "../components/Projects";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Founder from "../components/Founder";
import ProductCategories from "../components/ProductCategories";
import ProductShowcase from "../components/ProductShowcase";

function Home() {
  return (
    <>
      <Hero />
      <ProductCategories />
      <ProductShowcase />
      <Services />
      <Process />
      <Projects />
      <CTA />
      <Founder />
      <Contact />
    </>
  );
}

export default Home;