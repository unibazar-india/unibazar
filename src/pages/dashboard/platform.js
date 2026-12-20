import Amazon from "@/components/Dashboard/DashboardPages/PlateformSetup/amazon";
import Flipkart from "@/components/Dashboard/DashboardPages/PlateformSetup/flipkart";
import Head from "next/head";
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect} from "react";



function PlateformSetup() {
  
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const router = useRouter();
 

  useEffect(() => {
    if (!query) {
      router.push("platform?q=amazon");
    }
  }, [query, router])


  return (
    <>
      <Head>
        <title>Dashboard-Platform Setup | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <div>
        {query == "amazon" && <Amazon />}
        {query == "flipkart" && <Flipkart/>}
        
      </div>
    </>
  )
}

export default PlateformSetup
