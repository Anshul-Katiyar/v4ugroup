import React from 'react';
import AboutSection from './components/about';
import OurOffice from './components/our-office';
import Services from './components/our-service';
import VisionMissionValues from './components/mission';
import Banner from './components/banner';
import WhyChooseUs from './components/choose';

export default function Home() {
  return (
    <>
      <Banner />
      <AboutSection/>
      <Services/>
      <VisionMissionValues/>
      <WhyChooseUs/>
      <OurOffice/>
    </>

  );
}