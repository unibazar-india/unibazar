import React from 'react';
import Head from 'next/head';
import Otp from '@/components/Auth/OTP/OTP';

const otp = () => {
  return (
    <div>
      <Head>
        <title>Otp | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <Otp />
    </div>
  );
};

export default otp;
