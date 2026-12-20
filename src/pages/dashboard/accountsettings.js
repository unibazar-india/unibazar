import Head from "next/head";
import AccountSettings from "../../components/Dashboard/DashboardPages/AccountSettingsPages/AccountSettings";


export default function accountsettings() {
  return (
    <>
      <Head>
        <title>Dashboard-Settings | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      
      <AccountSettings/>
 
    </>
  )
}
