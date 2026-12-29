import SeoHead, { ORGANIZATION_JSON_LD } from '../components/SeoHead.jsx';
import AboutUsSection from '../components/sections/AboutUsSection.jsx';
import DestinationsMarqueeSection from '../components/sections/DestinationsMarqueeSection.jsx';
import HeroSection from '../components/sections/HeroSection.jsx';
import PathToJapanSection from '../components/sections/PathToJapanSection.jsx';
import ProgramsSection from '../components/sections/ProgramsSection.jsx';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection.jsx';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Study in Japan & JLPT N5 Classes in Kathmandu"
        description="Global Study Network Pvt. Ltd. in Putalisadak-28, Adwait Marg, Kathmandu prepares Nepali students for Study in Japan (July & October 2027 intakes) with structured JLPT N5 classes and honest COE guidance."
        canonical="/"
        structuredData={ORGANIZATION_JSON_LD}
      />

      <HeroSection />
      <AboutUsSection />
      <DestinationsMarqueeSection />
      <ProgramsSection />
      <WhyChooseUsSection />
      <PathToJapanSection />
    </>
  );
}
