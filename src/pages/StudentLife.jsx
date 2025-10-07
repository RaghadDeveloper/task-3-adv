import Activities from "../components/Activities/Activities";
import CommonHero from "../components/CommonHero/CommonHero";
import { StudentLifeHero } from "../data/hero";

const StudentLife = () => {
  return (
    <>
      <CommonHero data={StudentLifeHero} />
      <Activities />
    </>
  );
};

export default StudentLife;
