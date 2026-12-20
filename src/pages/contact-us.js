import Signup from "../components/home/Signup/Signup";
import ContactDetails from "../components/contact-us/ContactDetails/ContactDetails";
import FAQcontactUs from '../components/contact-us/FAQcontactUs/FAQcontactUs';
import Head from 'next/head';
import Hero from '../components/widgets/common/Hero.js';
import HeroImage from '../assets/unibazar-contactus-images/contactSupport.svg';

export default function ContactUs() {
  return (
    <div>
      <Head>
        <title>Contact us | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <Hero
        img={HeroImage}
        title='GET IN TOUCH WITH US'
        detail={<div>We&apos;re Here To Help You With Any Questions Or <br />
          Support You Need</div>}
        buttonText='Contact Support'
      />
      <br />
      <ContactDetails />
      <br />
      <FAQcontactUs />
      <br />
      <Signup />
    </div>
  );
}
