import CommonHero from "../components/CommonHero/CommonHero";
import MissionVisions from "../components/MissionVisions/MissionVisions";
import { aboutHero } from "../data/hero";

const About = () => {
  return (
    <>
      <CommonHero data={aboutHero} />
      <MissionVisions />
    </>
  );
};

export default About;
