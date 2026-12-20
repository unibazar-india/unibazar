import Head from 'next/head'
import React from 'react'
import WorkingOnIt from "@/components/common/WorkingOnIt/WorkingOnIt.js"

function activelisting() {
  return (
    <>
    <Head>
        <title>Dashboard-Overview | Unibazar</title>
        <meta name="description" content="Unibazar is an online platform used to sell your products from various E-commerce platforms." key="desc" />
    </Head>
    <div className="flex justify-center items-center w-full"><WorkingOnIt/></div>
    
    </>
  )
}

export default activelisting