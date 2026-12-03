import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Courses from "./components/courses/Courses";
import Teachers from "./components/teachers/Teachers";
import Results from "./components/results/Results";
import Branches from "./components/branches/Branches";
import Reviews from "./components/reviews/Reviews";
import Faq from "./components/faq/Faq";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <Teachers />
      <Results />
      <Branches />
      <Reviews />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
