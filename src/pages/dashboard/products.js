import Head from "next/head";
import AddProductPage from "../../components/Dashboard/DashboardPages/ProductsPages/Product-AddPage";
import { useRouter, useSearchParams } from "next/navigation"
import ProductHomePage from "../../components/Dashboard/DashboardPages/ProductsPages/Product-HomePage";
import { useEffect, useState } from "react";
import Listing from "@/components/Dashboard/DashboardPages/ProductsPages/listing";
import Inventory from "@/components/Dashboard/DashboardPages/ProductsPages/Inventory/inventory";
import ReportRefund from "@/components/Dashboard/DashboardPages/ProductsPages/Report-Refund.js"


function Products() {
  
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const router = useRouter();
 

  useEffect(() => {
    if (!query) {
      router.push("products?q=list");
    }
  }, [query, router])


  return (
    <>
      <Head>
        <title>Dashboard-Products | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <div>
        {!query && <ProductHomePage />}
        {query == "inventory" && <Inventory />}
        {query == "listing" && <Listing/>}
        {query == "report-refund" && <ReportRefund/>}
        {/* {query =="add-product" &&  <AddProductPage />} */}
        {query == "add-product" && <AddProductPage />}
      </div>
    </>
  )
}

export default Products
