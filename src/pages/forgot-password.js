import ForgotPassword from '../components/Auth/ForgotPassword/ForgotPassword.js';
import Head from 'next/head.js';
export default function Forgotpassword(){
  return(
    <div>
       <Head>
        <title>Sign in | Forgot password | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      <ForgotPassword/>
    </div>
  );
}