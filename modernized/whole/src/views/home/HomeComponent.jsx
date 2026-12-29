/**
 * Home Page
 *
 * Composes the landing page from container sections:
 * evidence-led hero, results strip, professional work, selected projects, and work details. PageChrome supplies the
 * header, main landmark and footer.
 */
import Greeting from "../../containers/greeting/Greeting";
import FeaturedProjects from "../../containers/FeaturedProjects/FeaturedProjects";
import HomeDetails from "../../containers/HomeDetails/HomeDetails";
import ProfessionalWork, { MetricsStrip } from "../../components/ProfessionalWork/ProfessionalWork";

function Home() {
  return (
    <>
      <Greeting />
      <MetricsStrip />
      <ProfessionalWork />
      <FeaturedProjects />
      <HomeDetails />
    </>
  );
}

export default Home;
