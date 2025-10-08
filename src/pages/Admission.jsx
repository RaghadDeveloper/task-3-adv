import CommonHero from "../components/CommonHero/CommonHero";
import Process from "../components/Process/Process";
import { admissionHero } from "../data/hero";

const Admission = () => {
  return (
    <>
      <CommonHero data={admissionHero} />
      <Process />
    </>
  );
};

export default Admission;
