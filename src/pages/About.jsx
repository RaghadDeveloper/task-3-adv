import Achievements from "../components/Achievements/Achievements";
import CommonHero from "../components/CommonHero/CommonHero";
import MissionVisions from "../components/MissionVisions/MissionVisions";
import TeamMembers from "../components/TeamMembers/TeamMembers";
import { aboutHero } from "../data/hero";

const About = () => {
  return (
    <>
      <CommonHero data={aboutHero} />
      <MissionVisions />
      <Achievements />
      <TeamMembers />
    </>
  );
};

export default About;
