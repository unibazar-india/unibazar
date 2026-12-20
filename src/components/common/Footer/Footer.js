// import React from 'react';
// import Image from 'next/image';
// import { FaInstagram } from 'react-icons/fa';
// import { FaXTwitter } from 'react-icons/fa6';
// import { FaLinkedin } from 'react-icons/fa';
// import { FaYoutube } from 'react-icons/fa';
// import logo from '../../../assets/unibazar_logo.svg';
// import styles from './Footer.module.css'
// import Link from 'next/link'
// import Script from 'next/script';
// const Footer = () => {
//   return (
//     <>
//       <div className="bg-gray-50 h-1/2 w-full flex md:flex-row flex-col justify-around items-start p-5">
//         <div className="p-5 max-w-md">
//           <ul>
//             <li className=' md:w-16 w-16'>
//               <Link href='/'><Image src={logo} alt="logo"></Image></Link>
//             </li>
//             <li className="text-gray-600 font-light text-1xl pb-4 pt-4 ">Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly.</li>
//             <li className="flex gap-6 pb-4">
//               {/* Section for icons */}
//               <Link href={"https://www.instagram.com/unibazar_esolution?igsh=MWE0bXN0cmp6aWhleg=="}><FaInstagram className="text-1xl cursor-pointer hover:text-teal-600" /></Link>
//               <FaXTwitter className="text-1xl cursor-pointer hover:text-teal-600" />
//               <Link href={"https://www.linkedin.com/company/unibazar-in/"}><FaLinkedin className="text-1xl cursor-pointer hover:text-teal-600" /></Link>
              
//               <FaYoutube className="text-1xl cursor-pointer hover:text-teal-600" />
//             </li>
//           </ul>
//         </div>
//         <div className={`${styles.companySupport} flex md:flex-row justify-between `}>
//           <div className="p-5">
//             <ul>
//               <p className="text-gray-800 font-bold text-1xl pb-4">COMPANY</p>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/about-us'>About us</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/blog'>Blog</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/contact-us'>Contact us</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/pricing'>Pricing</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/testimonials'>Testimonials</Link></li>
//             </ul>
//           </div>
//           <div className="p-5">
//             <ul>
//               <p className="text-gray-800 font-bold text-1xl pb-4">SUPPORT</p>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/help-center'>Help center</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/term-and-conditions'>Terms of service</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/legal-information'>Legal</Link></li>
//               <li className="text-gray-600 text-md pb-2 font-light hover:text-teal-500 cursor-pointer"><Link href='/privacy-and-policy'>Privacy policy</Link></li>
//             </ul>
//           </div>
//         </div>
//         <div className={`${styles.contactInfo} p-5`}>
//           <ul>
//             <p className="text-gray-800 font-bold text-1xl pb-4 ">CONTACT INFO</p>
//             <li className="text-gray-600 text-md pb-2 font-light ">Phone: <span className='hover:text-teal-500 cursor-pointer'><Link href="tel:+08069641420">+08069641420</Link></span></li>
//             <li className="text-gray-600 text-md pb-2 font-light ">
//               Email: <span className='hover:text-teal-500 cursor-pointer'><Link href="mailto:support@unibazar.in">support@unibazar.in</Link></span>
//             </li>
//             <li className="text-gray-600 text-md pb-2 font-light ">Location: <span className='hover:text-teal-500 cursor-pointer'><Link href="https://www.google.com/maps/search/lucknow" target='_blank' rel='noopener noreferrer'>AIC-MUJ, Vinayak Marg, Jaipur, Rajsthan 303007</Link></span></li>
//           </ul>
//         </div>
//       </div>
//       {/* <Script
//         id="tawk-to-script"
//         strategy="afterInteractive"
//         dangerouslySetInnerHTML={{
//           __html: `
//             var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
//             (function(){
//               var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
//               s1.async=true;
//               s1.src='https://embed.tawk.to/67937bcc3a84273260746999/1iic1n61o';
//               s1.charset='UTF-8';
//               s1.setAttribute('crossorigin','*');
//               s0.parentNode.insertBefore(s1,s0);
//             })();
//           `,
//         }}
//       /> */}
//     </>
//   );
// };

// export default Footer;


import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaLinkedin } from 'react-icons/fa';
import { FaYoutube } from 'react-icons/fa';
import logo from '../../../assets/unibazar_logo.svg';
import Link from 'next/link';

const Footer = () => {
const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const response = await fetch('https://admin.naturalganic.com/api/visitors');
        if (!response.ok) {
          throw new Error('Failed to fetch visitor count');
        }
        const data = await response.json();
        setVisitors(data.totalVisitors);
      } catch (error) {
        console.error('Error fetching visitor count:', error);
        // Set a fallback value if the fetch fails
        setVisitors(1000); // You can set any default value here
      }
    };

    fetchVisitors();
  }, []);

  // ✅ Function to open social links in new tab
  const openSocialLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-gray-50 w-full border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* Logo & Description */}
        <div>
          <Link href="/">
            <Image src={logo} alt="logo" className="w-28 mb-4" />
          </Link>
          <p className="text-gray-600 text-sm leading-relaxed">
            Unibazar is a tech platform that enables seamless product listing, 
            inventory management, and order tracking across multiple platforms, 
            all from a single dashboard.
          </p>
          {/* Social Media */}
          <div className="flex gap-4 mt-4">
            <FaInstagram 
              className="text-gray-600 text-xl hover:text-teal-600 cursor-pointer transition"
              onClick={() => openSocialLink('https://www.instagram.com/unibazar_ai/')}
            />
            {/* <FaXTwitter 
              className="text-gray-600 text-xl hover:text-teal-600 cursor-pointer transition"
              onClick={() => openSocialLink('https://twitter.com')}
            /> */}
            <FaLinkedin 
              className="text-gray-600 text-xl hover:text-teal-600 cursor-pointer transition"
              onClick={() => openSocialLink('https://www.linkedin.com/company/unibazar-in/')}
            />
            {/* <FaYoutube 
              className="text-gray-600 text-xl hover:text-teal-600 cursor-pointer transition"
              onClick={() => openSocialLink('https://youtube.com')}
            /> */}
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-gray-800 font-bold mb-3">COMPANY</h4>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><Link href="/about-us" className="hover:text-teal-500">About us</Link></li>
            <li><Link href="/blog" className="hover:text-teal-500">Blog</Link></li>
            <li><Link href="/contact-us" className="hover:text-teal-500">Contact us</Link></li>
            <li><Link href="/pricing" className="hover:text-teal-500">Pricing</Link></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="text-gray-800 font-bold mb-3">SUPPORT</h4>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><Link href="/help-center" className="hover:text-teal-500">Help center</Link></li>
            <li><Link href="/term-and-conditions" className="hover:text-teal-500">Terms of service</Link></li>
            <li><Link href="/legal-information" className="hover:text-teal-500">Legal</Link></li>
            <li><Link href="/privacy-and-policy" className="hover:text-teal-500">Privacy policy</Link></li>
          </ul>
        </div>

        {/* Contact Info & Visitor Counter */}
        <div>
          <h4 className="text-gray-800 font-bold mb-3">CONTACT INFO</h4>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>Phone: <Link href="tel:+917477237960" className="hover:text-teal-500">+91 7477237960</Link></li>
            <li>Email: <Link href="mailto:support@unibazar.in" className="hover:text-teal-500">support@unibazar.in</Link></li>
            <li>Location: <Link href="https://www.google.com/maps/search/lucknow" target="_blank" className="hover:text-teal-500">AIC-MUJ, Jaipur, Rajasthan</Link></li>
          </ul>

          {/* ✅ Visitor Counter Card */}
          <div className="mt-5 inline-flex items-center gap-3 bg-white shadow-sm border border-gray-200 rounded-md px-3 py-2 hover:shadow-md transition">
            <div className="bg-blue-500 text-white rounded-full p-2 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a8 8 0 00-8-8H6a8 8 0 00-8 8v2h5" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[11px] text-gray-500">Total Visitors</span>
              <span className="text-base font-semibold text-gray-800">{visitors}</span>
            </div>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 text-xs py-4 border-t bg-gray-100">
        © {new Date().getFullYear()} Unibazar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
