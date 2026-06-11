import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Services from "../components/Services";
import About from "../components/About";
import Fleet from "../components/Fleet";
import Quote from "../components/Quote";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Quote />
      <About />
      <Fleet />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;