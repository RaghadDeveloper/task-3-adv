import Activities from "../components/Activities/Activities";
import CommonHero from "../components/CommonHero/CommonHero";
import Support from "../components/Support/Support";
import { StudentLifeHero } from "../data/hero";

const StudentLife = () => {
  return (
    <>
      <CommonHero data={StudentLifeHero} />
      <Activities />
      <Support />
    </>
  );
};

export default StudentLife;
