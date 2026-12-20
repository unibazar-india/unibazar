// import React, { useEffect } from 'react';
// import Image from 'next/image';
// import TickImg from '../../../assets/unibazar-pricing-images/tick.png';
// import Link from 'next/link';
// import { loadUser } from '@/redux/slice/userSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import CustomButton from '@/baseComponents/CustomButton/CustomButton';

// export default function Plans({ pricingType }) {
//   const dispatch = useDispatch();
//   const user = useSelector(state => state.user.user);
 
//   useEffect(() => {
//     dispatch(loadUser());
//   }, [dispatch]);

//   return (
//     <div className="w-full justify-center justify-items-center items-start flex md:flex-row flex-col gap-4">
//       <div className="w-full md:w-96 text-left py-4 rounded-lg shadow-md">
//         <div className="space-y-5 px-4 py-7">
//           <div className="w-auto">
//             <p className="w-fit py-1 px-3 text-sm font-semibold text-[#035388] justify-center flex bg-[#E3F8FF] rounded-3xl">Free</p>
//           </div>
//           <p className="text-2xl md:text-4xl font-bold flex items-center gap-1">
//             {pricingType === 'monthly' ? '$0' : '$0'}
//             <span className="text-sm font-normal text-gray-400 pl-1">/month</span>
//           </p>
//           <p className="text-base text-gray-500">Just using this for yourself? Lite is the way to go for the lites platform.</p>
//           {!user?.user.verified && (
//             <div className="flex justify-center w-full mt-4"><Link href='/register'>
//             <CustomButton
//               fullWidth
//               className="primary"
//             >
//               Sign Up for Free
//             </CustomButton>
//           </Link></div>
//           )}
//         </div>
//         <div className="w-full px-6 py-4 items-start border-t-2 space-y-3">
//           <div className="flex flex-row items-start gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4 mt-1"></Image>
//             <p className="text-base text-gray-500">Link up to 2 e-commerce platforms</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Manage up to 50 products</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Basic dashboard access</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Basic customer support</p>
//           </div>
//         </div>
//       </div>
//       <div className="w-full md:w-96 text-left py-4 rounded-lg shadow-md md:shadow-2xl">
//         <div className="space-y-5 px-4 py-7">
//           <div className="w-auto">
//             <p className="w-fit py-1 px-3 text-sm font-semibold text-[#620042] justify-center flex bg-[#FFE3EC] rounded-3xl">Pro</p>
//           </div>
//           <p className="text-2xl md:text-4xl font-bold flex items-center gap-1">
//             {pricingType === 'monthly' ? '$10' : '$7'}
//             <span className="text-sm font-normal text-gray-400 pl-1">/month</span>
//           </p>
//           <p className="text-base text-gray-500">Just using this for yourself? Lite is the way to go for the lites platform.</p>
//           {!user?.user.verified && (
//             <div className="flex justify-center w-full mt-4"><Link href='/register'>
//             <CustomButton
//               fullWidth
//               className="primary"
//             >
//               Upgrade to Pro
//             </CustomButton>
//           </Link></div>
//           )}
//         </div>
//         <div className="w-full px-6 py-4 items-start border-t-2 space-y-3">
//           <div className="flex flex-row items-start gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4 mt-1"></Image>
//             <p className="text-base text-gray-500">Link up to 5 e-commerce platforms</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Manage up to 500 products</p>
//           </div>
//           <div className="flex flex-row items-start gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4 mt-1"></Image>
//             <p className="text-base text-gray-500">Advanced dashboard access with real-time analytics</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Priority customer support</p>
//           </div>
//         </div>
//       </div>
//       <div className="w-full md:w-96 text-left py-4 rounded-lg shadow-md">
//         <div className="space-y-5 px-4 py-7">
//           <div className="w-auto">
//             <p className="w-fit py-1 px-3 text-sm font-semibold text-[#004440] justify-center flex bg-[#EFFCF6] rounded-3xl">Enterprise</p>
//           </div>
//           <p className="text-2xl md:text-4xl font-semibold flex items-center gap-1">Custom Price</p>
//           <p className="text-base text-gray-500">Just using this for yourself? Lite is the way to go for the lites platform.</p>
//           <div className="flex justify-center w-full mt-4"><Link href='/contact-us'>
//             <CustomButton
//               fullWidth
//               className="primary"
//             >
//               Contact Us
//             </CustomButton>
//           </Link></div>
          
//         </div>
//         <div className="w-full px-6 py-4 items-start border-t-2 space-y-3">
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Unlimited platform integrations</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">Manage unlimited products</p>
//           </div>
//           <div className="flex flex-row items-start gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4 mt-1"></Image>
//             <p className="text-base text-gray-500">Full dashboard access with advanced analytics</p>
//           </div>
//           <div className="flex flex-row items-center gap-2">
//             <Image src={TickImg} alt="wait" className="w-4 h-4"></Image>
//             <p className="text-base text-gray-500">24/7 premium support</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useEffect } from "react";
import Image from "next/image";
import TickImg from "../../../assets/unibazar-pricing-images/tick.png";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { loadUser, updateUser } from "@/redux/slice/userSlice";
import { Card, CardContent, CardHeader } from "@mui/material";
import CustomButton from "@/baseComponents/CustomButton/CustomButton";

export default function Plans({ pricingType }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);
  // console.log(user?.user?.subscriptionPlan?.planName,"user plan")
  const selectedPlan = user?.user?.subscriptionPlan?.planName; // Get selected plan from user data
  // console.log(selectedPlan,"selected")

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  const handlePlanSelection = (plan) => {
    dispatch(updateUser({ id: user?.user?._id, planName: plan }))
      .then(() => dispatch(loadUser())) // Reload user after update
      .catch(() => alert("Error updating plan"));
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Just using this for yourself? Lite is the way to go for the lite platform.",
      bgColor: "bg-[#E3F8FF]",
      textColor: "text-[#035388]",
      features: [
        "Link up to 2 e-commerce platforms",
        "Manage up to 50 products",
        "Basic dashboard access",
        "Basic customer support",
      ],
    },
    {
      name: "Pro",
      price: pricingType === "monthly" ? "$10" : "$7",
      description: "Upgrade to get more features and better support.",
      bgColor: "bg-[#FFE3EC]",
      textColor: "text-[#620042]",
      features: [
        "Link up to 5 e-commerce platforms",
        "Manage up to 500 products",
        "Advanced dashboard access with real-time analytics",
        "Priority customer support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom Price",
      description: "For large businesses needing advanced integrations.",
      bgColor: "bg-[#EFFCF6]",
      textColor: "text-[#004440]",
      features: [
        "Unlimited platform integrations",
        "Manage unlimited products",
        "Full dashboard access with advanced analytics",
        "24/7 premium support",
      ],
    },
  ];

  return (
    <div className="w-full flex flex-wrap justify-center gap-6">
      {plans.map((plan, index) => (
        <Card
          key={index}
          className={`w-full md:w-96 shadow-lg rounded-lg border ${selectedPlan === plan.name.toLowerCase() ? "border-[#08A9A0] shadow-2xl" : "shadow-md"}`}
        >
          <CardHeader
            title={
              <div className="flex items-center justify-between">
                <p className={`w-fit py-1 px-3 text-sm font-semibold ${plan.textColor} ${plan.bgColor} rounded-3xl`}>
                  {plan.name}
                </p>
                {selectedPlan === plan.name.toLowerCase() && (
                  <Image src={TickImg} alt="Selected" className="w-5 h-5" />
                )}
              </div>
            }
          />
          <CardContent>
            <p className="text-2xl md:text-4xl font-bold">
              {plan.price}
              {plan.name !== "Enterprise" && <span className="text-sm font-normal text-gray-400 pl-1">/month</span>}
            </p>
            <p className="text-base text-gray-500">{plan.description}</p>

            {/* Plan Features */}
            <div className="mt-4 space-y-2">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex text-left gap-2">
                  <Image src={TickImg} alt="Feature" className="w-4 h-4" />
                  <p className="text-base text-gray-500">{feature}</p>
                </div>
              ))}
            </div>

            {/* Plan Selection Button */}
            <div className="mt-6">
              {plan.name === "Enterprise" ? (
                <Link href="/contact-us">
                  <CustomButton fullWidth className="primary">
                    Contact Us
                  </CustomButton>
                </Link>
              ) : (
                <CustomButton
                  fullWidth
                  className={`${
                    selectedPlan === plan.name.toLowerCase() ? "bg-gray-400" : "bg-[#08A9A0] text-white"
                  }`}
                  onClick={() => handlePlanSelection(plan.name.toLowerCase())}
                  disabled={selectedPlan === plan.name.toLowerCase()}
                >
                  {selectedPlan === plan.name.toLowerCase() ? "Selected" : `Choose ${plan.name}`}
                </CustomButton>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
