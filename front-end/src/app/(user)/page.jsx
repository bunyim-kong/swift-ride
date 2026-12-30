import Hero from "../../components/home/Hero";
import BookingForm from "../../components/home/BookingForm";
import StepCard from "../../components/home/StepCard";
import PopularDestinations from "../../components/home/PopularDestinations";
import DepartureTimetable from "../../components/home/DepartureTimetable";
import RouteNetwork from "../../components/home/RouteNetwork";
import TravelChecklist from "../../components/home/TravelChecklist";
import FAQ from "../../components/home/FAQ";
import FinalCTA from "../../components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <main>
        <div className="mx-auto max-w-[1280px] px-8 max-[800px]:px-[18px] max-[560px]:px-[14px]">
          <div className="relative mb-[100px] max-[800px]:mb-[170px] max-[560px]:mb-[210px]">
            <Hero />
            <BookingForm />
          </div>

          <StepCard />
          <PopularDestinations />
          <DepartureTimetable />
          <RouteNetwork />
          <TravelChecklist />
        </div>
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
