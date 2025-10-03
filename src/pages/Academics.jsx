import CommonHero from "../components/CommonHero/CommonHero";
import Features from "../components/Features/Features";
import Subjects from "../components/Subjects/Subjects";
import { academicsHero } from "../data/hero";

const Academics = () => {
  return (
    <>
      <CommonHero data={academicsHero} />
      <Features />
      <Subjects />
    </>
  );
};

export default Academics;
