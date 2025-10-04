import CommonHero from "../components/CommonHero/CommonHero";
import Features from "../components/Features/Features";
import Gallery from "../components/Gallery/Gallery";
import Subjects from "../components/Subjects/Subjects";
import { academicsHero } from "../data/hero";

const Academics = () => {
  return (
    <>
      <CommonHero data={academicsHero} />
      <Features />
      <Subjects />
      <Gallery />
    </>
  );
};

export default Academics;
