import Navber from "../../../components/Navber";
import Footer from "../../../components/Footer";
import Hero from "../../../components/home/Hero";
import BookingForm from "../../../components/home/BookingForm";
import StepCard from "../../../components/home/StepCard";
import PopularDestinations from "../../../components/home/PopularDestinations";
import DepartureTimetable from "../../../components/home/DepartureTimetable";
import RouteNetwork from "../../../components/home/RouteNetwork";
import TravelChecklist from "../../../components/home/TravelChecklist";
import FAQ from "../../../components/home/FAQ";
import TravelQuestions from "../../../components/home/TravelQuestions";
import FinalCTA from "../../../components/home/FinalCTA";
import "./home.css";

export default function HomePage() {
  return (
    <>
      <Navber />

      <main>
        <div className="sr-container sr-hero-wrap">
          <Hero />
          <BookingForm />
        </div>

        <div className="sr-container">
          <StepCard />
          <PopularDestinations />
          <DepartureTimetable />
          <RouteNetwork />
          <TravelChecklist />
          <FAQ />
        </div>

        <TravelQuestions />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}