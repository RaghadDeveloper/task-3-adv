import CommonHero from "../components/CommonHero/CommonHero";
import Features from "../components/Features/Features";
import { academicsHero } from "../data/hero";

const Academics = () => {
  return (
    <>
      <CommonHero data={academicsHero} />
      <Features />
    </>
  );
};

export default Academics;
