import React from 'react';
import AboutSection from './components/about';
import OurOffice from './components/our-office';
import Services from './components/our-service';
import VisionMissionValues from './components/mission';
import Banner from './components/banner';
import WhyChooseUs from './components/choose';
import Bio from './components/bio';
export default function Home() {
  return (
    <>
      
      <Banner />
      <Bio />
      <AboutSection/>
      <Services/>
      <VisionMissionValues/>
      <WhyChooseUs/>
      <OurOffice/>
    </>

  );
}