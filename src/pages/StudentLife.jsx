import CommonHero from "../components/CommonHero/CommonHero";
import { StudentLifeHero } from "../data/hero";

const StudentLife = () => {
  return (
    <>
      <CommonHero data={StudentLifeHero} />
    </>
  );
};

export default StudentLife;
