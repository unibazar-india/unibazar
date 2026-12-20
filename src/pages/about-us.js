import AppContactUs from '../components/about-us/AppContactUs/AppContactUs.js';
import Enterprises from '../components/common/Enterprises/Enterprises.js';
import Joinus from '../components/about-us/JoinUsSection/JoinUs.js';
import MeetFounder from '../components/about-us/MeetFounderSection/MeetFounder.js';
import Ethics from '../components/about-us/Ethics/Ethics.js';
import WhyUnibazar from '@/components/about-us/Why-unibazar/WhyUnibazar.js';
import Story from '../components/about-us/Story/Story.js';
import Head from 'next/head';
import Hero from '../components/widgets/common/Hero.js';
import HeroImage from '../assets/unibazar-aboutus-images/aboutus.svg';
import FAQaboutUs from '../components/about-us/FAQaboutUs/FAQaboutUs.js';

export default function AboutUs() {
  return (
    <div>
      <Head>
        <title>About us | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      {/* <Navbar /> */}
      <Hero
        img={HeroImage}
        title='ABOUT US'
        detail={<div>
          Discover how Unibazar can transform your
          <br />
          multi-platform selling experience.
        </div>}
        buttonText='Get Start for Free'
      />
      <Enterprises />
      <Story />
      <Ethics />
      <WhyUnibazar />
      <MeetFounder />
      <Joinus />
      <FAQaboutUs />
      <AppContactUs />
      {/* <Footer /> */}
    </div>
  );
}
