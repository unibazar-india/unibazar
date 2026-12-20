// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import AmazonLogo from '../../../assets/unibazar-home-images/amazon-logo.svg';
// import MeeshoLogo from '../../../assets/unibazar-home-images/meesho-logo.png';
// import MyntraLogo from '../../../assets/unibazar-home-images/myntra-logo.png';
// import CredentialDailog from '../CredentialsDailog/CredentialsDailog';
// import { useRouter } from 'next/router';
// import { useDispatch, useSelector } from 'react-redux';
// import { loadUser } from '@/redux/slice/userSlice';
// import MarketplaceCard from '@/baseComponents/MarketplaceCard/MarketplaceCard';
// import CustomButton from '@/baseComponents/CustomButton/CustomButton';

// const MARKETPLACE_CONFIG = [
//   {
//     key: 'amazon',
//     name: 'Amazon',
//     logo: AmazonLogo,
//     description: 'Amazon is an Indian fashion e-commerce platform.',
//   },
//   {
//     key: 'myntra',
//     name: 'Myntra',
//     logo: MyntraLogo,
//     disabled: true,
//     comingSoon: true,
//     description: 'Myntra is an Indian fashion e-commerce platform.',
//   },
//   {
//     key: 'meesho',
//     name: 'Meesho',
//     disabled: true,
//     comingSoon: true,
//     logo: MeeshoLogo,
//     description: 'Meesho is an Indian social commerce platform.',
//   },
//   {
//     key: 'flipkart',
//     name: 'Flipkart',
//     logo: undefined,
//     description: 'Flipkart is an Indian e-commerce platform.',
//     // disabled: true,
//     comingSoon: false,
//   },
//   {
//     key: 'ajio',
//     name: 'Ajio',
//     logo: undefined,
//     description: 'Ajio is an Indian fashion e-commerce platform.',
//     disabled: true,
//     comingSoon: true,
//   },
// ];

// const LinkAccount = ({ isOpen, onClose, businessInfo }) => {
//   const [isCredentialDailogOpen, setIsCredentialDailogOpen] = useState(false);
//   const [CredentialDailogContent, setCredentialDailogContent] = useState({ title: '', content: '' });
//   const router = useRouter();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(loadUser());
//   }, [dispatch]);

//   const { user } = useSelector(state => state.user);

//   // State to track filled accounts
//   const [filledAccounts, setFilledAccounts] = useState({
//     amazon: false,
//     meesho: false,
//     myntra: false,
//     flipkart: false,
//   });

//   useEffect(() => {
//     // Check for Amazon account linking
//     if (user?.user?.hasOwnProperty('amazon') && user.user.amazon?.clientId !== null && user.user.amazon?.clientId !== undefined && user.user.amazon?.clientId !== '') {
//       setFilledAccounts(prev => ({ ...prev, amazon: true }));
//     }

//     // Check for Meesho account linking
//     if (user?.user?.hasOwnProperty('meesho') && user.user.meesho?.merchantId !== null && user.user.meesho?.merchantId !== undefined && user.user.meesho?.merchantId !== '') {
//       setFilledAccounts(prev => ({ ...prev, meesho: true }));
//     }

//     // Check for myntra account linking
//     if (user?.user?.hasOwnProperty('myntra') && user.user.myntra?.merchantId !== null && user.user.myntra?.merchantId !== undefined && user.user.myntra?.merchantId !== '') {
//       setFilledAccounts(prev => ({ ...prev, myntra: true }));
//     }

//     // Check for flipkart account linking
//     if (user?.user?.hasOwnProperty('flipkart') && user.user.flipkart?.appId !== null && user.user.flipkart?.appSecret !== undefined && user.user.flipkart?.merchantId !== '') {
//       setFilledAccounts(prev => ({ ...prev, flipkart: true }));
//     }
//   }, [user]);

//   const handleImageClick = (title, content, accountKey) => {
//     setCredentialDailogContent({ title, content, accountKey });
//     setIsCredentialDailogOpen(true);
//   };

//   const handleNextClick = () => {
//     router.push('/dashboard'); // Redirect to the dashboard
//   };

//   // Check if the current route is '/dashboard'
//   const isDashboardRoute = router.pathname === '/dashboard';

//   //if (isDashboardRoute || !isOpen) return null;

//   return (
//     <div className="max-w-[600px] bg-gray-50 w-full max-md:mt-10 h-fit gap-0 flex flex-col items-center my-10 py-10 rounded-xl px-5">
//       <h1 className="text-[30px] font-bold text-center">Link Account</h1>
//       <p className="text-[16px] text-[#8692a6] leading-[34px] font-normal text-center">For the purpose of industry regulation, your details are required.</p>
//       <div className="w-full grid grid-cols-3 gap-4 mb-8 mt-4 max-w-[480px]">
//         {MARKETPLACE_CONFIG.map(marketplace =>
//           marketplace !== 'flipkart' ? (
//             <MarketplaceCard key={marketplace.key} logo={marketplace.logo} name={marketplace.name} isLinked={filledAccounts[marketplace.key]} disabled={marketplace.disabled} comingSoon={marketplace.comingSoon} onClick={() => handleImageClick(marketplace.name, marketplace.description, marketplace.key)} />
//           ) : (
//             <div
//               className={`flex flex-col items-center w-[144px] h-[130px] py-3 bg-[rgba(255,_255,_255,_1)] rounded-xl ${filledAccounts.meesho ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
//               // onClick={() => !filledAccounts.meesho && handleImageClick('Meesho', 'Meesho is an Indian social commerce platform.', 'meesho')}
//             >
//               <Image src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREdjFv7NKuuqKIlKIe4_Z7ZL1cdzXZv8MAqQ&s'} alt="flipkart" className="w-[48px] h-[48px] rounded-full " />
//               <div className="h-6 mt-2">
//                 <span className="font-bold text-[16px] leading-[17px] text-[rgba(0,_0,_0,_0.7)]">Flipkart</span>
//               </div>
//               {/* {filledAccounts.meesho && (
//             <div className="flex items-center mt-2">
//               <span className="ml-1 text-green-500">Linked</span>
//             </div>
//           )} */}
//               <a href={FLIPKART_AUTH_URL}>
//                 <Button>Connect Flipkart</Button>
//               </a>
//             </div>
//           )
//         )}

//         {/* Updated Own other site card */}
//         <MarketplaceCard
//           name="Own other site"
//           disabled={true}
//           comingSoon={true}
//           customContent={
//             <>
//               <div className="relative">
//                 <div className="w-[48px] h-[48px] rounded-full bg-[#f5f5f5] flex items-center justify-center">
//                   <span className="text-xs font-medium text-gray-400">Logo</span>
//                 </div>
//                 <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">Coming Soon</div>
//               </div>
//               <div className="h-6 mt-4">
//                 <span className="flex text-center font-bold text-[16px] text-[rgba(0,_0,_0,_0.7)]">
//                   Own other <br /> site
//                 </span>
//               </div>
//             </>
//           }
//         />
//       </div>
//       {!isDashboardRoute && (
//         <div className="w-full flex justify-center">
//           <CustomButton onClick={handleNextClick} fullWidth size="large">
//             NEXT
//           </CustomButton>
//         </div>
//       )}
//       <CredentialDailog isOpen={isCredentialDailogOpen} onClose={() => setIsCredentialDailogOpen(false)} title={CredentialDailogContent.title} setFilledAccounts={setFilledAccounts} accountKey={CredentialDailogContent.accountKey} content={CredentialDailogContent.content} businessInfo={businessInfo} />
//     </div>
//   );
// };

// export default LinkAccount;

// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import AmazonLogo from '../../../assets/unibazar-home-images/amazon-logo.svg';
// import MeeshoLogo from '../../../assets/unibazar-home-images/meesho-logo.png';
// import MyntraLogo from '../../../assets/unibazar-home-images/myntra-logo.png';
// import FlipkartLogo from '../../../assets/unibazar-home-images/flipkartlogo.png';
// import ShopifyLogo from '../../../assets/unibazar-home-images/shopifyicon.png';
// // import CredentialDailog from '../CredentialsDailog/CredentialDailog';
// import { useRouter } from 'next/router';
// import { useDispatch, useSelector } from 'react-redux';
// import { loadUser } from '@/redux/slice/userSlice';
// import MarketplaceCard from '@/baseComponents/MarketplaceCard/MarketplaceCard';
// import CustomButton from '@/baseComponents/CustomButton/CustomButton';
// import axios from 'axios';
// import getConfig from 'next/config';
// import CredentialDailog from '../CredentialsDailog/CredentialsDailog';

// const MARKETPLACE_CONFIG = [
//   {
//     key: 'amazon',
//     name: 'Amazon',
//     logo: AmazonLogo,
//     description: 'Amazon is an Indian fashion e-commerce platform.',
//   },
//   {
//     key: 'myntra',
//     name: 'Myntra',
//     logo: MyntraLogo,
//     disabled: true,
//     comingSoon: true,
//     description: 'Coming Soon',
//   },
//   {
//     key: 'meesho',
//     name: 'Meesho',
//     logo: MeeshoLogo,
//     disabled: true,
//     comingSoon: true,
//     description: 'Coming Soon',
//   },
//   {
//     key: 'flipkart',
//     name: 'Flipkart',
//     logo: FlipkartLogo,
//     description: 'Flipkart is an Indian e-commerce platform.',
    
//   },
//   {
//     key: 'shopify',
//     name: 'Shopify',
//     logo: ShopifyLogo,
//     description: 'Shopify is a global e-commerce platform.',
//     comingSoon: true,
//     disabled:true,
//     description: 'Coming Soon',

//   },
// ];

// const LinkAccount = ({ isOpen, onClose, businessInfo }) => {
//   const [isCredentialDailogOpen, setIsCredentialDailogOpen] = useState(false);
//   const [CredentialDailogContent, setCredentialDailogContent] = useState({ title: '', content: '' });
//   const [isShopifyPopupOpen, setIsShopifyPopupOpen] = useState(false); // State for Shopify popup
//   const [shopUrl, setShopUrl] = useState(''); // State for Shopify shop 
//   const [isUnlinkPopupOpen, setIsUnlinkPopupOpen] = useState(false);
//   // const [selectedMarketplace, setSelectedMarketplace] = useState(''); 
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const { publicRuntimeConfig } = getConfig();
//   const apiUrl = publicRuntimeConfig.API_BASE_URL;
//   axios.defaults.withCredentials = true;

//   useEffect(() => {
//     dispatch(loadUser());
//   }, [dispatch]);

//   const { user } = useSelector(state => state.user);
//   console.log(user, 'user');
//   console.log(user?.user?.flipkart, 'user.user.flipkart');
//   console.log(user?.user, 'user.user');
//   // State to track filled accounts
//   const [filledAccounts, setFilledAccounts] = useState({
//     amazon: false,
//     meesho: false,
//     myntra: false,
//     flipkart: false,
//     shopify: false,
//   });

//   useEffect(() => {
//     // Check for Amazon account linking
//     if (
//       user?.user?.hasOwnProperty('amazon') &&
//       user.user.amazon?.clientId !== null &&
//       user.user.amazon?.clientId !== undefined &&
//       user.user.amazon?.clientId !== ''
//     ) {
//       setFilledAccounts(prev => ({ ...prev, amazon: true }));
//     }
//     // Check for Meesho account linking
//     if (
//       user?.user?.hasOwnProperty('meesho') &&
//       user.user.meesho?.merchantId !== null &&
//       user.user.meesho?.merchantId !== undefined &&
//       user.user.meesho?.merchantId !== ''
//     ) {
//       setFilledAccounts(prev => ({ ...prev, meesho: true }));
//     }
//     // Check for Myntra account linking
//     if (
//       user?.user?.hasOwnProperty('myntra') &&
//       user.user.myntra?.merchantId !== null &&
//       user.user.myntra?.merchantId !== undefined &&
//       user.user.myntra?.merchantId !== ''
//     ) {
//       setFilledAccounts(prev => ({ ...prev, myntra: true }));
//     }
  
//     if (
//       user?.user?.hasOwnProperty('flipkart') &&
//       user.user.flipkart?.accessToken !== 'null'  && user.user.flipkart?.refreshToken !== 'null'
//     ) {
//       setFilledAccounts(prev => ({ ...prev, flipkart: true }));
//     }
//     // Check for Shopify account linking
//     if (
//       user?.user?.hasOwnProperty('shopify') &&
//       user.user.shopify?.accessToken !== null &&
//       user.user.shopify?.accessToken !== undefined &&
//       user.user.shopify?.accessToken !== ''
//     ) {
//       setFilledAccounts(prev => ({ ...prev, shopify: true }));
//     }
//   }, [user]);

//   const handleImageClick = async (title, content, accountKey) => {
//     if (accountKey === 'shopify') {
//       setIsShopifyPopupOpen(true); // Open the Shopify popup
//     } else {
//       setCredentialDailogContent({ title, content, accountKey });
//       setIsCredentialDailogOpen(true);
//     }
//   };

//   const handleShopifySubmit = async () => {
//     try {
//       if (!shopUrl || !shopUrl.endsWith('.myshopify.com')) {
//         alert('Please enter a valid Shopify store URL (e.g., your-store.myshopify.com)');
//         return;
//       }

//       // Initiate Shopify OAuth flow
//       const response = await axios.post(`${apiUrl}/api/shopify/auth`, {
//         shop: shopUrl, // Use the dynamically entered shop URL
//         userId: user?.user?._id || '678e6be8293e2a485ae5a560', // Pass the user ID to associate the account
//       });

//       setIsShopifyPopupOpen(false); // Close the popup
//       window.location.href = response.data.authUrl; // Redirect to Shopify's OAuth page
//     } catch (error) {
//       console.error('Error initiating Shopify auth:', error.message);
//       alert('Failed to initiate Shopify authentication. Please try again.');
//     }
//   };

//   const handleNextClick = () => {
//     router.push('/dashboard'); // Redirect to the dashboard
//   };



//   return (
//     <div className='max-w-[600px] bg-gray-50 w-full max-md:mt-10 h-fit gap-0 flex flex-col items-center my-10 py-10 rounded-xl px-5'>
//       <h1 className='text-[30px] font-bold text-center'>Link Account</h1>
//       <p className='text-[16px] text-[#8692a6] leading-[34px] font-normal text-center'>
//         For the purpose of industry regulation, your details are required.
//       </p>
//       <div className='w-full grid grid-cols-3 gap-4 mb-8 mt-4 max-w-[480px]'>
//         {MARKETPLACE_CONFIG.map(marketplace => (
//           <div key={marketplace.key} className='relative'>
//           <MarketplaceCard
//             logo={marketplace.logo}
//             name={marketplace.name}
//             isLinked={filledAccounts[marketplace.key]}
//             disabled={marketplace.disabled}
//             comingSoon={marketplace.comingSoon}
//             onClick={() => handleImageClick(marketplace.name, 'Description', marketplace.key)}
//           />
//           {filledAccounts[marketplace.key] && (
//             <button
//             onClick={() => setIsUnlinkPopupOpen(true)}
//               className='absolute top-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-sm'
//             >
//               Unlink
//             </button>
//           )}
//         </div>
//         ))}
//       </div>
//       <div className='w-full flex justify-center'>
//         <CustomButton onClick={handleNextClick} fullWidth size='large'>
//           NEXT
//         </CustomButton>
//       </div>
//       {isUnlinkPopupOpen && (
//           <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
//             <div className='bg-white p-6 rounded-lg shadow-lg w-[400px]'>
//               <h2 className='text-xl font-bold mb-4'>Unlink Account</h2>
//               <p className='mb-4'>
//                 Please contact our support team at support@unibazar.in or call +08069641420 to unlink your  account.
//               </p>
//               <div className='flex justify-end'>
//                 <button
//                   className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'
//                   onClick={() => setIsUnlinkPopupOpen(false)}
//                 >
//                   OK
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       <CredentialDailog
//         isOpen={isCredentialDailogOpen}
//         onClose={() => setIsCredentialDailogOpen(false)}
//         title={CredentialDailogContent.title}
//         setFilledAccounts={setFilledAccounts}
//         accountKey={CredentialDailogContent.accountKey}
//         content={CredentialDailogContent.content}
//         businessInfo={businessInfo}
//       />

//       {/* Shopify Shop URL Popup */}
//       {isShopifyPopupOpen && (
//         <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
//           <div className='bg-white p-6 rounded-lg shadow-lg w-[400px]'>
//             <h2 className='text-xl font-bold mb-4'>Enter Your Shopify Store URL</h2>
//             <input
//               type='text'
//               placeholder='your-store.myshopify.com'
//               value={shopUrl}
//               onChange={e => setShopUrl(e.target.value)}
//               className='w-full p-2 border border-gray-300 rounded mb-4'
//             />
//             <div className='flex justify-end'>
//               <button
//                 className='mr-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300'
//                 onClick={() => setIsShopifyPopupOpen(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'
//                 onClick={handleShopifySubmit}
//               >
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LinkAccount;



// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import AmazonLogo from "../../../assets/unibazar-home-images/amazon-logo.svg";
// import MeeshoLogo from "../../../assets/unibazar-home-images/meesho-logo.png";
// import MyntraLogo from "../../../assets/unibazar-home-images/myntra-logo.png";
// import FlipkartLogo from "../../../assets/unibazar-home-images/flipkartlogo.png";
// import ShopifyLogo from "../../../assets/unibazar-home-images/shopifyicon.png";
// import FirstcryIcon from "../../../assets/unibazar-home-images/firstcryicon.png";
// import JiomartIcon from "../../../assets/unibazar-home-images/jiomarticon.png";
// import Ajioicon from "../../../assets/unibazar-home-images/ajioicon.png";
// import TataCliqIcon from "../../../assets/unibazar-home-images/tatacliqicon.png";
// import { useRouter } from "next/router";
// import { useDispatch, useSelector } from "react-redux";
// import { loadUser } from "@/redux/slice/userSlice";
// import MarketplaceCard from "@/baseComponents/MarketplaceCard/MarketplaceCard";
// import CustomButton from "@/baseComponents/CustomButton/CustomButton";
// import axios from "axios";
// import getConfig from "next/config";
// import CredentialDailog from "../CredentialsDailog/CredentialsDailog";

// const MARKETPLACE_CONFIG = [
//   { key: "amazon", name: "Amazon", logo: AmazonLogo, description: "Amazon is an Indian fashion e-commerce platform." },
//   { key: "myntra", name: "Myntra", logo: MyntraLogo, disabled: true, comingSoon: true, description: "Coming Soon" },
//   { key: "meesho", name: "Meesho", logo: MeeshoLogo, disabled: true, comingSoon: true, description: "Coming Soon" },
//   { key: "flipkart", name: "Flipkart", logo: FlipkartLogo, description: "Flipkart is an Indian e-commerce platform." },
//   { key: "shopify", name: "Shopify", logo: ShopifyLogo, comingSoon: true, disabled: true, description: "Coming Soon" },
//   { key: "Ajio", name: "Ajio", logo: Ajioicon, comingSoon: true, disabled: true, description: "Coming Soon" },
//   { key: "JioMart", name: "JioMart", logo: JiomartIcon, comingSoon: true, disabled: true, description: "Coming Soon" },
//   { key: "FirstCry", name: "FirstCry", logo: FirstcryIcon, comingSoon: true, disabled: true, description: "Coming Soon" },
//   { key: "Tata Cliq", name: "Tata Cliq", logo: TataCliqIcon, comingSoon: true, disabled: true, description: "Coming Soon" },
// ];

// const LinkAccount = ({ businessInfo }) => {
//   const [isCredentialDailogOpen, setIsCredentialDailogOpen] = useState(false);
//   const [CredentialDailogContent, setCredentialDailogContent] = useState({ title: "", content: "", accountKey: "" });
//   const [isShopifyPopupOpen, setIsShopifyPopupOpen] = useState(false);
//   const [shopUrl, setShopUrl] = useState("");
//   const [isUnlinkPopupOpen, setIsUnlinkPopupOpen] = useState(false);
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const { publicRuntimeConfig } = getConfig();
//   const apiUrl = publicRuntimeConfig.API_BASE_URL;
//   axios.defaults.withCredentials = true;

//   useEffect(() => {
//     dispatch(loadUser());
//   }, [dispatch]);

//   const { user } = useSelector((state) => state.user);

//   // ✅ FIX: Properly determine linked accounts
//   const [filledAccounts, setFilledAccounts] = useState({
//     amazon: false,
//     meesho: false,
//     myntra: false,
//     flipkart: false,
//     shopify: false,
//   });

//   useEffect(() => {
//     if (user?.user) {
//       const { amazon, meesho, myntra, flipkart, shopify } = user.user;

//       setFilledAccounts({
//         amazon: amazon?.clientId && amazon.clientId.trim() !== "",
//         meesho: meesho?.merchantId && meesho.merchantId.trim() !== "",
//         myntra: myntra?.merchantId && myntra.merchantId.trim() !== "",
//         flipkart: flipkart?.accessToken && flipkart.accessToken.trim() !== "",
//         shopify: shopify?.accessToken && shopify.accessToken.trim() !== "",
//       });
//     }
//   }, [user]);

//   const handleImageClick = (title, content, accountKey) => {
//     if (accountKey === "shopify") {
//       setIsShopifyPopupOpen(true);
//     } else {
//       setCredentialDailogContent({ title, content, accountKey });
//       setIsCredentialDailogOpen(true);
//     }
//   };

//   const handleShopifySubmit = async () => {
//     try {
//       if (!shopUrl || !shopUrl.endsWith(".myshopify.com")) {
//         alert("Please enter a valid Shopify store URL (e.g., your-store.myshopify.com)");
//         return;
//       }

//       const response = await axios.post(`${apiUrl}/api/shopify/auth`, {
//         shop: shopUrl,
//         userId: user?.user?._id || "678e6be8293e2a485ae5a560",
//       });

//       setIsShopifyPopupOpen(false);
//       window.location.href = response.data.authUrl;
//     } catch (error) {
//       console.error("Error initiating Shopify auth:", error.message);
//       alert("Failed to initiate Shopify authentication. Please try again.");
//     }
//   };

//   const handleNextClick = () => {
//     router.push("/dashboard");
//   };

//   return (
//     <div className="max-w-[600px] bg-gray-50 w-full h-fit flex flex-col items-center my-10 py-10 rounded-xl px-5">
//       <h1 className="text-[30px] font-bold text-center">Link Account</h1>
//       <p className="text-[16px] text-[#8692a6] leading-[34px] font-normal text-center">
//         For the purpose of industry regulation, your details are required.
//       </p>
//       <div className="w-full grid grid-cols-3 gap-4 mb-8 mt-4 max-w-[480px]">
//         {MARKETPLACE_CONFIG.map((marketplace) => (
//           <div key={marketplace.key} className="relative">
//             <MarketplaceCard
//               logo={marketplace.logo}
//               name={marketplace.name}
//               isLinked={filledAccounts[marketplace.key]}
//               disabled={marketplace.disabled}
//               comingSoon={marketplace.comingSoon}
//               onClick={() => handleImageClick(marketplace.name, "Description", marketplace.key)}
//             />
//             {filledAccounts[marketplace.key] && (
//               <button
//                 onClick={() => setIsUnlinkPopupOpen(true)}
//                 className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-sm"
//               >
//                 Unlink
//               </button>
//             )}
//           </div>
//         ))}
//       </div>
//       <div className="w-full flex justify-center">
//         <CustomButton onClick={handleNextClick} fullWidth size="large">
//           NEXT
//         </CustomButton>
//       </div>

//       {isUnlinkPopupOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
//             <h2 className="text-xl font-bold mb-4">Unlink Account</h2>
//             <p className="mb-4">
//               Please contact our support team at <strong>support@unibazar.in</strong> or call <strong>+08069641420</strong> to unlink your account.
//             </p>
//             <div className="flex justify-end">
//               <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setIsUnlinkPopupOpen(false)}>
//                 OK
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <CredentialDailog
//         isOpen={isCredentialDailogOpen}
//         onClose={() => setIsCredentialDailogOpen(false)}
//         title={CredentialDailogContent.title}
//         setFilledAccounts={setFilledAccounts}
//         accountKey={CredentialDailogContent.accountKey}
//         content={CredentialDailogContent.content}
//         businessInfo={businessInfo}
//       />

//       {isShopifyPopupOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
//             <h2 className="text-xl font-bold mb-4">Enter Your Shopify Store URL</h2>
//             <input
//               type="text"
//               placeholder="your-store.myshopify.com"
//               value={shopUrl}
//               onChange={(e) => setShopUrl(e.target.value)}
//               className="w-full p-2 border border-gray-300 rounded mb-4"
//             />
//             <div className="flex justify-end">
//               <button className="mr-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300" onClick={() => setIsShopifyPopupOpen(false)}>
//                 Cancel
//               </button>
//               <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={handleShopifySubmit}>
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LinkAccount;




import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { loadUser } from "@/redux/slice/userSlice";
import axios from "axios";
import getConfig from "next/config";
import MarketplaceCard from "@/baseComponents/MarketplaceCard/MarketplaceCard";
import CustomButton from "@/baseComponents/CustomButton/CustomButton";
import CredentialDailog from "../CredentialsDailog/CredentialsDailog";
import AmazonLogo from "../../../assets/unibazar-home-images/amazon-logo.svg";
import MeeshoLogo from "../../../assets/unibazar-home-images/meesho-logo.png";
import MyntraLogo from "../../../assets/unibazar-home-images/myntra-logo.png";
import FlipkartLogo from "../../../assets/unibazar-home-images/flipkartlogo.png";
import ShopifyLogo from "../../../assets/unibazar-home-images/shopifyicon.png";
import FirstcryIcon from "../../../assets/unibazar-home-images/firstcryicon.png";
import JiomartIcon from "../../../assets/unibazar-home-images/jiomarticon.png";
import Ajioicon from "../../../assets/unibazar-home-images/ajioicon.png";
import TataCliqIcon from "../../../assets/unibazar-home-images/tatacliqicon.png";
// Marketplace Config (Externalized for reusability)
const MARKETPLACE_CONFIG = [
  { 
    key: "amazon", 
    name: "Amazon", 
    logo: AmazonLogo, 
    description: "Amazon is an Indian fashion e-commerce platform.",
    oauthUrl: `https://sellercentral.amazon.com/apps/authorize/consent?application_id=amzn1.sp.solution.860925b1-6e0d-47a2-8306-ab6dbc81359f&redirect_uri=${"https://www.unibazar.in/"}&state=${Math.random().toString(36).substring(7)}&version=beta`
  },
  { 
    key: "flipkart", 
    name: "Flipkart", 
    logo: FlipkartLogo, 
    description: "Flipkart is an Indian e-commerce platform.",
    oauthUrl: "https://api.flipkart.net/oauth-service/oauth/authorize?client_id=4550a67b03b6698378421141826920304488&redirect_uri=https://www.unibazar.in/&response_type=code&scope=Seller_Api&state=c799bc4ad961a910b706b7ed119c29cc"
  },
  // { key: "amazon", name: "Amazon", logo: AmazonLogo, description: "Amazon is an Indian fashion e-commerce platform." },
  { key: "myntra", name: "Myntra", logo: MyntraLogo, disabled: true, comingSoon: true, description: "Coming Soon" },
  { key: "meesho", name: "Meesho", logo: MeeshoLogo, disabled: true, comingSoon: true, description: "Coming Soon" },
  // { key: "flipkart", name: "Flipkart", logo: FlipkartLogo, description: "Flipkart is an Indian e-commerce platform." },
  { key: "shopify", name: "Shopify", logo: ShopifyLogo, comingSoon: true, disabled: true, description: "Coming Soon" },
  { key: "Ajio", name: "Ajio", logo: Ajioicon, comingSoon: true, disabled: true, description: "Coming Soon" },
  { key: "JioMart", name: "JioMart", logo: JiomartIcon, comingSoon: true, disabled: true, description: "Coming Soon" },
  { key: "FirstCry", name: "FirstCry", logo: FirstcryIcon, comingSoon: true, disabled: true, description: "Coming Soon" },
  { key: "Tata Cliq", name: "Tata Cliq", logo: TataCliqIcon, comingSoon: true, disabled: true, description: "Coming Soon" },

];

const LinkAccount = ({ businessInfo }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { publicRuntimeConfig } = getConfig();
  const apiUrl = publicRuntimeConfig.API_BASE_URL;
  const { user } = useSelector((state) => state.user);

  // State Management
  const [filledAccounts, setFilledAccounts] = useState({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogContent, setDialogContent] = useState({ title: "", accountKey: "" });
  const [isShopifyPopupOpen, setIsShopifyPopupOpen] = useState(false);
  const [shopUrl, setShopUrl] = useState("");
  const [isUnlinkPopupOpen, setIsUnlinkPopupOpen] = useState(false);

  // Fetch user data and check linked accounts
  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  useEffect(() => {
    if (user?.user) {
      setFilledAccounts({
        amazon: !!user.user.amazon?.accessToken,
        flipkart: !!user.user.flipkart?.accessToken,
        // ... (other platforms)
      });
    }
  }, [user]);

  // Handle OAuth Redirects
  const handleOAuthRedirect = (accountKey) => {
    const marketplace = MARKETPLACE_CONFIG.find(m => m.key === accountKey);
    if (marketplace?.oauthUrl) {
      window.open(marketplace.oauthUrl, "_blank");
    } else {
      // Fallback to credential dialog
      setDialogContent({ 
        title: marketplace.name, 
        accountKey 
      });
      setIsDialogOpen(true);
    }
  };

  // Shopify Auth Handler
  const handleShopifyAuth = async () => {
    if (!shopUrl.endsWith(".myshopify.com")) {
      alert("Invalid Shopify URL!");
      return;
    }
    try {
      const res = await axios.post(`${apiUrl}/api/shopify/auth`, { 
        shop: shopUrl, 
        userId: user?.user?._id 
      });
      window.location.href = res.data.authUrl;
    } catch (error) {
      console.error("Shopify Auth Error:", error);
    }
  };

  return (
    <div className="max-w-[600px] bg-gray-50 w-full h-fit flex flex-col items-center my-10 py-10 rounded-xl px-5">
      <h1 className="text-[30px] font-bold text-center">Link Account</h1>
      <p className="text-[16px] text-[#8692a6] leading-[34px] font-normal text-center">
        Connect your e-commerce accounts to get started.
      </p>

      {/* Marketplace Grid */}
      <div className="w-full grid grid-cols-3 gap-4 mb-8 mt-4 max-w-[480px]">
        {MARKETPLACE_CONFIG.map((marketplace) => (
          <>
          <div key={marketplace.key} className="relative">
          <MarketplaceCard
            key={marketplace.key}
            logo={marketplace.logo}
            name={marketplace.name}
            disabled={marketplace.disabled}
              comingSoon={marketplace.comingSoon}
            isLinked={filledAccounts[marketplace.key]}
            onClick={() => handleOAuthRedirect(marketplace.key)}
          />
          {filledAccounts[marketplace.key] && (
              <button
                onClick={() => setIsUnlinkPopupOpen(true)}
                className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-sm"
              >
                Unlink
              </button>
            )}
            </div>
          </>
        ))}
      </div>

      <CustomButton onClick={() => router.push("/dashboard")} fullWidth size="large">
        NEXT
      </CustomButton>
      {isUnlinkPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h2 className="text-xl font-bold mb-4">Unlink Account</h2>
            <p className="mb-4">
              Please contact our support team at <strong>support@unibazar.in</strong> or call <strong>+08069641420</strong> to unlink your account.
            </p>
            <div className="flex justify-end">
              <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setIsUnlinkPopupOpen(false)}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Shopify Popup */}
      {isShopifyPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
            <h2 className="text-xl font-bold mb-4">Enter Shopify Store URL</h2>
            <input
              type="text"
              placeholder="your-store.myshopify.com"
              value={shopUrl}
              onChange={(e) => setShopUrl(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mb-4"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsShopifyPopupOpen(false)}>Cancel</button>
              <button onClick={handleShopifyAuth}>Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* Credential Dialog (Fallback) */}
      <CredentialDailog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={dialogContent.title}
        accountKey={dialogContent.accountKey}
        businessInfo={businessInfo}
        setFilledAccounts={setFilledAccounts}
      />
    </div>
  );
};

export default LinkAccount;
