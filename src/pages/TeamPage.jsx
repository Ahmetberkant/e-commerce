import FreeTrialCTA from "../components/FreeTrialCTA";
import MeetOurTeam from "../components/MeetOurTeam";
import TeamGallery from "../components/TeamGallery";
import TeamHeader from "../components/TeamHeader.JSX";

const TeamPage = () => {
  return (
    <>
      <TeamHeader />
      <TeamGallery />
      <MeetOurTeam />
      <FreeTrialCTA />
    </>
  );
};

export default TeamPage;
