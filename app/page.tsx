import Image from "next/image";
import RHCSAHero from './components/Spotlight'
import TrainingSection from './components/Training'
import HawkStackSections from './components/Sections'
import CertificationTabs from './components/Certification'
import RedHatServices from './components/RedHat'
import TestimonialsSection from './components/Testimonial'
import FooterSection from './components/Footer'

export default function Home() {
  return (
    <div className=" min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <RHCSAHero/>
    <TrainingSection/>
    <HawkStackSections/>
    <CertificationTabs/>
        <RedHatServices/>

    <TestimonialsSection/>
    <FooterSection/>
    </div>
  );
}
