import { teamMembersHeader } from "../../data/headers";
import { teamMembersCards } from "../../data/teamMembersCards";
import MemberCard from "../MemberCard/MemberCard";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./TeamMembers.module.css";

const TeamMembers = () => {
  return (
    <section className={styles.teamMembers}>
      <SectionHeader headerInfo={teamMembersHeader} />

      <div className={styles.membersCards}>
        {teamMembersCards.map((card, index) => (
          <MemberCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default TeamMembers;
