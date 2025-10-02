import CommonHero from "../components/CommonHero/CommonHero";
import { aboutHero } from "../data/hero";

const About = () => {
  return (
    <>
      <CommonHero data={aboutHero} />
    </>
  );
};

export default About;
