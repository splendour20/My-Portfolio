import "./App.css";
import Bio from "./compnents/Bio";
import Header from "./compnents/Header";
import Portfolio from "./compnents/Portfolio/Portfolio";
import Service from "./compnents/Service";
import Resume from "./compnents/Resume";
import Reviews from "./compnents/Reviews";
import Contact from "./compnents/Contact";
import Footer from "./compnents/Footer";

function App() {
  return (
    <>
      <Header />
      <Bio />
      <Portfolio />
      <Service />
      <Resume />
      <Reviews />
      <Contact />
      <Footer />
      
    </>
  );
}

export default App;
