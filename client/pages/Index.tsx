import HeroSection, { ChiefGuestSection } from "@/components/HeroSection";
import AboutHKBKSection from "@/components/AboutHKBKSection";
import DepartmentsSection from "@/components/DepartmentsSection";
import CompetitionSection from "@/components/CompetitionSection";
import KeyPointsSection from "@/components/KeyPointsSection";
import RegistrationSection from "@/components/RegistrationSection";
import AcademicPartnerSection from "@/components/AcademicPartnerSection";
import IndustrialPartnerSection from "@/components/IndustrialPartnerSection";
import CommitteesSection from "@/components/CommitteesSection";
import ContactSection from "@/components/ContactSection";
import VenueSection from "@/components/VenueSection";

export default function Index() {
  return (
    <div className="w-full">
      <HeroSection />
      <ChiefGuestSection />
      <AboutHKBKSection />
      <DepartmentsSection />
      <CompetitionSection />
      <KeyPointsSection />
      <RegistrationSection />
      <AcademicPartnerSection />
      <IndustrialPartnerSection />
      <CommitteesSection />
      <VenueSection />
      <ContactSection />
    </div>
  );
}
