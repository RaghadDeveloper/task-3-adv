import Achievements from "../components/Achievements/Achievements";
import CommonHero from "../components/CommonHero/CommonHero";
import MissionVisions from "../components/MissionVisions/MissionVisions";
import { aboutHero } from "../data/hero";

const About = () => {
  return (
    <>
      <CommonHero data={aboutHero} />
      <MissionVisions />
      <Achievements />
    </>
  );
};

export default About;
