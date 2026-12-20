import Signup from '@/components/Auth/Signup/Signup';
import Head from 'next/head.js';
export default function Register() {
  return (
    <div>
      <Head>
        <title>Register | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <Signup />
    </div>
  );
}