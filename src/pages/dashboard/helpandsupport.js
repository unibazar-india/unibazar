import ContactSupport from '../../components/Dashboard/DashboardPages/HelpAndSupportPages/ContactSupport';
import Head from 'next/head';


export default function helpandsupport() {
  
  return (
    <>
      <Head>
        <title>Dashboard-Help&Support | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>

      <ContactSupport />
    </>
  );
}
