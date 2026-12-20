
// import React, { useEffect, useState } from 'react';
// import Enterprises from '../components/common/Enterprises/Enterprises.js';
// import OnlineBooking from '../components/home/OnlineBooking/OnlineBooking.js';
// import Features from '../components/home/Features/Features.js';
// import Facilities from '../components/home/Facilities/Facilities.js';
// import Working from '../components/home/Working/Working.js';
// import Pricing from '../components/home/Pricing/Pricing.js';
// import FAQ from '../components/common/FAQ/FAQ.js';
// import Signup from '../components/home/Signup/Signup.js';
// import HeroImage from '../assets/unibazar-home-images/heroImage.svg';
// import Head from 'next/head';
// import Hero from '../components/widgets/common/Hero.js';
// import axios from 'axios';
// // import {  useNavigate } from 'react-router-dom';
// import { useRouter } from 'next/router.js';
// import { useSelector } from 'react-redux';

// export default function Home() {
//   const [flipkartAuthCode, setFlipkartAuthCode] = useState('');
//   const [tokenData, setTokenData] = useState(null); // State to store the response from Flipkart API
//   const [error, setError] = useState(null); // State to store error message
//   const router = useRouter();

//   useEffect(() => {
//     // Ensure that window is available (client-side only)
//     if (typeof window !== 'undefined') {
//       const getCodeFromUrl = () => {
//         const url = window.location.href;
//         const urlObj = new URL(url);
//         const code = urlObj.searchParams.get('code');
//         return code;
//       };

//       const code = getCodeFromUrl();
//       if (code) {
//         setFlipkartAuthCode(code);
//         redirectToFlipkartAPI(code);
//       }
//     }
//   }, []); // Empty dependency array ensures this runs only on mount

//   // Function to redirect to Flipkart API and fetch the access token
//   // const redirectToFlipkartAPI = async (code) => {
//   //   try {
//   //     const apiUrl = `https://admin.naturalganic.com/api/flipkart/generate-token`;

//   //     const response = await axios.post(
//   //       apiUrl,
//   //       code,
//   //       null,
//   //       {
//   //         auth: {
//   //           username: '4550a67b03b6698378421141826920304488', // Replace with your appId
//   //           password: '38dfa126e56810846db203f47049c666', // Replace with your appSecret
//   //         },
//   //       }
//   //     );

//   //     setTokenData(response.data);
//   //     console.log("Token Data:", response.data);
//   //   } catch (error) {
//   //     setError(error.message);
//   //     console.error("Error fetching token:", error.message);
//   //   }
//   // };

//   const redirectToFlipkartAPI = async code => {
//     try {
//       // Define the parameters to send to your backend function
//       const payload = {
//         redirectUri: 'https://www.unibazar.in/', // The redirect URI you use
//         grantType: 'authorization_code', // The grant type
//         state: 'c799bc4ad961a910b706b7ed119c29cc', // The state value
//         code: code, // The authorization code
//         clientId: '4550a67b03b6698378421141826920304488', // Replace with your client ID
//         clientSecret: '38dfa126e56810846db203f47049c666', // Replace with your client secret
//       };

//       // Call your backend API to get the Flipkart access token
//       const apiUrl = 'https://admin.naturalganic.com/api/flipkart/generate-token';
//       const response = await axios.post(apiUrl, payload);

//       // Store the token data in the state
//       setTokenData(response.data);
//       console.log('Token Data:', response.data);
//     } catch (error) {
//       setError(error.message);
//       console.error('Error fetching token:', error.message);
//     }
//   };

//   console.log(tokenData, 'tokenData2');
//   console.log(flipkartAuthCode, 'flipkartAuthCode2');
//   const [message, setMessage] = useState('');
//   // const navigate = useNavigate();
//   // const location = useLocation();

//   // useEffect(() => {
//   //   const query = new URLSearchParams(location.search);
//   //   const code = query.get('code');

//   //   if (code) {
//   //     axios
//   //       .post('https://admin.naturalganic.com/api/shopify/auth/callback', { code })
//   //       .then(response => {
//   //         setMessage(response.data);
//   //         setTimeout(
//   //           () =>
//   //             router.push(
//   //               // Redirect to the dashboard
//   //               '/dashboard'
//   //             ),
//   //           2000
//   //         );
//   //       })
//   //       .catch(error => setMessage(error.response?.data?.error || 'Error connecting Flipkart'));
//   //   }
//   // }, [router]);
//   const { user } = useSelector((state) => state.user);

//   useEffect(() => {
//     const query = new URLSearchParams(window.location.search);

//     // Extract required query parameters
//     const code = query.get('code');
//     const shop = query.get('shop')?.replace('.myshopify.com', ''); // Extract shop name only
//     const hmac = query.get('hmac');
//     const host = query.get('host');
//     const timestamp = query.get('timestamp');
//     const state = query.get('state');

//     // Extract userId from Redux store or use a fallback
//     const userId = user?.user?._id || '678e6be8293e2a485ae5a560';

//     if (code && shop) {
//       // Send the data to the backend
//       axios
//         .get('https://admin.naturalganic.com/api/shopify/auth/callback', {
//           params: {
//             code,
//             shop,
//             hmac,
//             host,
//             timestamp,
//             state,
//             userId, // Include userId in the query
//           },
//         })
//         .then((response) => {
//           setMessage(response.data.message || 'Shopify account linked successfully');
//           setTimeout(() => {
//             router.push('/dashboard'); // Redirect to the dashboard
//           }, 2000);
//         })
//         .catch((error) => {
//           setMessage(error.response?.data?.error || 'Error connecting Shopify');
//         });
//     }
//   }, [router, user]);
//   console.log(message, 'token msg ');
//   return (
//     <div>
//       <Head>
//         <title>Unibazar</title>
//         <meta
//           name='description'
//           content='Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly.'
//           key='desc'
//         />
//       </Head>

//       <Hero
//         img={HeroImage}
//         title={
//           <div>
//             Simplify Your E-commerce
//             <br />
//             Management with
//             <br />
//             <span className='text-teal-400 pt-4'>Unibazar</span>
//           </div>
//         }
//         detail={
//           <div>
//             Discover how Unibazar can transform your
//             <br />
//             multi-platform selling experience.
//           </div>
//         }
//         buttonText='Get Start for Free'
//       />
//       <br />
//       <br />
//       <Features />
//       <Enterprises />
//       <br />
//       <br />
//       <OnlineBooking />
//       <br />
//       <br />
//       <Facilities />
//       <br />
//       <br />
//       <Working />
//       <br />
//       <br />
//       <Pricing />
//       <br />
//       <br />
//       <FAQ />
//       <br />
//       <br />
//       <Signup />
//     </div>
//   );
// }



import React, { useEffect, useState } from 'react';
import Enterprises from '../components/common/Enterprises/Enterprises.js';
import OnlineBooking from '../components/home/OnlineBooking/OnlineBooking.js';
import Features from '../components/home/Features/Features.js';
import Facilities from '../components/home/Facilities/Facilities.js';
import Working from '../components/home/Working/Working.js';
import Pricing from '../components/home/Pricing/Pricing.js';
import FAQ from '../components/common/FAQ/FAQ.js';
import Signup from '../components/home/Signup/Signup.js';
import HeroImage from '../assets/unibazar-home-images/heroImage.svg';
import Head from 'next/head';
import Hero from '../components/widgets/common/Hero.js';
import axios from 'axios';
import { Router, useRouter } from 'next/router.js';
import { useSelector } from 'react-redux';

export default function Home() {
  const [flipkartAuthCode, setFlipkartAuthCode] = useState('');
  const [tokenData, setTokenData] = useState(null); // State to store the response from Flipkart API
  const [error, setError] = useState(null); // State to store error message
  // const router = useRouter();
  const router = useRouter();
  const { user } = useSelector((state) => state.user); // Get user data from Redux store
  const userId = user?.user?._id; // Extract userId from Redux store
  const { spapi_oauth_code, state, selling_partner_id } = router.query;
  useEffect(() => {
    if (spapi_oauth_code && selling_partner_id && userId) {
      handleAmazonAuth(spapi_oauth_code, state, selling_partner_id, userId);
    }
  }, [spapi_oauth_code, selling_partner_id, userId]);
  const handleAmazonAuth = async (code, state, sellingPartnerId, userId) => {
    try {
      const response = await axios.post('https://admin.naturalganic.com/api/amazon/getToken', {
        code,
        state,
        sellingPartnerId,
        userId
      });

      
      router.push('/dashboard'); // Redirect after success
    } catch (error) {
      console.error('Amazon auth failed:', error);
      router.push('/?error=amazon_auth_failed');
    }
  };
  useEffect(() => {
    // Ensure that window is available (client-side only)
    if (typeof window !== 'undefined') {
      const getCodeFromUrl = () => {
        const url = window.location.href;
        const urlObj = new URL(url);
        const code = urlObj.searchParams.get('code');
        return code;
      };
      // const getAmazonCodeFromUrl = () => {
      //   const url = window.location.href;
      //   const urlObj = new URL(url);
      //   const code = urlObj.searchParams.get('code');
      //   return code;
      // };

      const code = getCodeFromUrl();
      if (code) {
        setFlipkartAuthCode(code);
        redirectToFlipkartAPI(code, userId); // Pass code and userId to the function
      }
    }
  }, [userId]); // Run this effect when userId changes

  // Function to redirect to Flipkart API and fetch the access token
  const redirectToFlipkartAPI = async (code, userId) => {
    try {
      // Define the payload to send to your backend function
      const payload = {
        code: code, // The authorization code from the URL
        userId: userId, // The userId from Redux
      };

      // Call your backend API to get the Flipkart access token
      const apiUrl = 'https://admin.naturalganic.com/api/flipkart/generate-token';
      const response = await axios.post(apiUrl, payload);

      // Store the token data in the state
      setTokenData(response.data);
    } catch (error) {
      setError(error.message);
      console.error('Error fetching token:', error.message);
    }
  };

 
  const [message, setMessage] = useState('');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);

    // Extract required query parameters
    const code = query.get('code');
    const shop = query.get('shop')?.replace('.myshopify.com', ''); // Extract shop name only
    const hmac = query.get('hmac');
    const host = query.get('host');
    const timestamp = query.get('timestamp');
    const state = query.get('state');

    // Extract userId from Redux store or use a fallback
    const userId = user?.user?._id || '678e6be8293e2a485ae5a560';

    if (code && shop) {
      // Send the data to the backend
      axios
        .get('https://admin.naturalganic.com/api/shopify/auth/callback', {
          params: {
            code,
            shop,
            hmac,
            host,
            timestamp,
            state,
            userId, // Include userId in the query
          },
        })
        .then((response) => {
          setMessage(response.data.message || 'Shopify account linked successfully');
          setTimeout(() => {
            router.push('/dashboard'); // Redirect to the dashboard
          }, 2000);
        })
        .catch((error) => {
          setMessage(error.response?.data?.error || 'Error connecting Shopify');
        });
    }
  }, [router, user]);


  return (
    <div>
      <Head>
        <title>Unibazar</title>
        <meta
          name='description'
          content='Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly.'
          key='desc'
        />
      </Head>

      <Hero
        img={HeroImage}
        title={
          <div>
            Simplify Your E-commerce
            <br />
            Management with
            <br />
            <span className='text-[#008080] pt-4'>Unibazar</span>
          </div>
        }
        detail={
          <div>
            Discover how Unibazar can transform your
            <br />
            multi-platform selling experience.
          </div>
        }
        buttonText='Get Start for Free'
      />
      <br />
      <br />
      <Features />
      <Enterprises />
      <br />
      <br />
      <OnlineBooking />
      <br />
      <br />
      <Facilities />
      <br />
      <br />
      <Working />
      <br />
      <br />
      <Pricing />
      <br />
      <br />
      <FAQ />
      <br />
      <br />
      <Signup />
    </div>
  );
}
