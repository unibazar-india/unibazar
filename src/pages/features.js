import FAQfeature from '../components/feature/FAQfeature/FAQfeature';
import Enterprises from '../components/common/Enterprises/Enterprises';
import Features from '../components/feature/Features/Features';
import Management from '../components/feature/Management/Management';
import Head from 'next/head';
import Hero from '../components/widgets/common/Hero.js';
import HeroImage from '../assets/unibazar-features-images/FeaturesHeroImg.svg';

const page = () => {
  return (
    <div className="bg-white text-black min-h-screen ">
      <Head>
        <title>Features | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <Hero
        img={HeroImage}
        title={<div>
          Unlock the Power of <br /> Seamless E-commerce <br />Management
        </div>}
        detail={
          <div>
            Discover how Unibazar can transform your
            <br />
            multi-platform selling experience.
          </div>}
        buttonText='Get Start for Free'
      />
      <Enterprises />
      <Features />
      <Management />
      <FAQfeature />
    </div>
  );
};

export default page;
