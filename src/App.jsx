import { useEffect, useState } from "react";
import Benefits from "./components/Benefits/Benefits";
import ExploreMore from "./components/ExploreMore/ExploreMore";
import Faq from "./components/Faq/Faq";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Testimonials from "./components/Testimonials/Testimonials";
import Loader from "./components/Loader/Loader";

function App() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <div className="app">
        <Loader />
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      <Hero />
      <Benefits />
      <Testimonials />
      <Faq />
      <ExploreMore />
      <Footer />
    </div>
  );
}

export default App;
