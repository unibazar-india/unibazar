// import React from 'react';

// const StatCard = ({ 
//   title, 

//   count, 
//   count2,
//   count2Label,
//   count1,
//   count1Label,
//   count3,
//   count3Label,
//   count4,
//   count4Label,
//   count5,
//   count5Label,
//   icon: Icon, 
//   bgColor = "#E4E4FF", 
//   textColor = "#8280FF", 
//   description = "Increased from yesterday",
//   isLoading = false,
//   percentage = "+12.5%"
// }) => {
//   return (
//     <div 
//       className="flex-1 min-w-[250px] p-5 rounded-xl" 
//       style={{ backgroundColor: bgColor }}
//     >
//       <div className="flex justify-between items-start">
//         <div className="space-y-2">
//           <p className="text-gray-600 font-medium">{title}</p>
//           {isLoading ? (
//             <div className="h-8 w-24 animate-pulse bg-gray-200 rounded"></div>
//           ) : (
//             <>
            
//             {count && <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//               {count || 0}
//             </h3>}
//             {count2 && 
//              <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//              {count2Label-count2 }
//            </h3>
//             }
//             {count1 && 
//              <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//              {count1Label-count1 }
//            </h3>
//             }
//             {count3 && 
//              <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//              {count3Label-count3 }
//            </h3>
//             }
//             {count4 && 
//              <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//              {count4Label-count4 }
//            </h3>
//             }
//             {count5 && 
//              <h3 className="text-2xl font-bold" style={{ color: textColor }}>
//              {count5Label-count5 }
//            </h3>
//             }
//             </>
//           )}
//         </div>
        
//         {Icon && (
//           <div 
//             className="p-3 rounded-lg" 
//             style={{ 
//               backgroundColor: `${textColor}20`,
//               color: textColor 
//             }}
//           >
//             <Icon size={24} />
//           </div>
//         )}
//       </div>

//       <div className="mt-4 flex items-center gap-2">
//         <span 
//           className="text-sm font-medium"
//           style={{ color: textColor }}
//         >
//           {percentage}
//         </span>
//         <span className="text-sm text-gray-500">
//           {description}
//         </span>
//       </div>
//     </div>
//   );
// };

// export default StatCard; 

import React from 'react';

const StatCard = ({ 
  title, 
  count, 
  count1, count1Label,
  count2, count2Label,
  count3, count3Label,
  count4, count4Label,
  count5, count5Label,
  Icon, 
  bgColor = "#E4E4FF", 
  textColor = "#8280FF", 
  description = "Increased from yesterday",
  isLoading = false,
  percentage = "+12.5%"
}) => {
  return (
    <div className="flex-1 min-w-[250px] p-5 rounded-xl" style={{ backgroundColor: bgColor }}>
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <p className="text-gray-600 font-medium">{title}</p>

          {isLoading ? (
            <div className="h-8 w-24 animate-pulse bg-gray-200 rounded"></div>
          ) : (
            <>
              {count !== undefined && <h3 className="text-2xl font-bold" style={{ color: textColor }}>{count}</h3>}

              {/* Dynamically Render Count Labels */}
              {[ 
                { label: count1Label, value: count1 },
                { label: count2Label, value: count2 },
                { label: count3Label, value: count3 },
                { label: count4Label, value: count4 },
                { label: count5Label, value: count5 }
              ].map(({ label, value }) => 
                value !== undefined ? (
                  <h3 key={label} className="text-lg font-medium text-gray-700">
                    {label}: <span style={{ color: textColor }}>{value}</span>
                  </h3>
                ) : null
              )}
            </>
          )}
        </div>
        
        {Icon && (
          <div className="p-3 rounded-lg" style={{ backgroundColor: `${textColor}20`, color: textColor }}>
            <Icon size={24} />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-sm font-medium" style={{ color: textColor }}>
          {percentage}
        </span>
        <span className="text-sm text-gray-500">
          {description}
        </span>
      </div>
    </div>
  );
};

export default StatCard;
