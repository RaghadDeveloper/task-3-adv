import CommonHero from "../components/CommonHero/CommonHero";
import { admissionHero } from "../data/hero";

const Admission = () => {
  return (
    <>
      <CommonHero data={admissionHero} />
    </>
  );
};

export default Admission;
