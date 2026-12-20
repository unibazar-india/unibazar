// import React, { useEffect } from 'react';
// import { TextField, Accordion, AccordionSummary, AccordionDetails, FormControlLabel, Checkbox, InputLabel, Select, MenuItem, FormLabel, RadioGroup, Radio, FormControl } from "@mui/material";
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import Image from 'next/image';
// import { FiPlusCircle } from 'react-icons/fi';
// import { IoIosArrowRoundForward } from 'react-icons/io';
// import { IoIosCloseCircle } from 'react-icons/io';
// import { Controller } from "react-hook-form";


// function AmazonForm({ handleSubmit, onSubmit, control, ProductPhotoSrc1, productPhoto1, ProductPhotoSrc2, productPhoto2, ProductPhotoSrc3, productPhoto3, ProductPhotoSrc4, productPhoto4, errors, watch, setValue }) {

//   const hasBrandName = watch("hasBrandName", false);
//   const hasProductID = watch("hasProductID", false);


//   useEffect(() => {

//     if (hasBrandName) {
//       setValue("brandName", "");
//     }
//     if (hasProductID) {
//       setValue("productID", "");
//       setValue("productType", "");
//     }
//   }, [hasBrandName, setValue, hasProductID]);

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="w-full">
//       <div>
//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel-product-identity" id="panel-product-identity">
//             Product Identity
//           </AccordionSummary>
//           <AccordionDetails className="flex flex-col gap-4">
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="itemName"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField
//                   InputLabelProps={{ shrink: true }}

//                       {...field}
//                       error={!!errors.itemName}
//                       helperText={errors.itemName ? errors.itemName.message : ""}
//                       label="Item Name"
//                       placeholder="Enter Item Name"
//                       className="border-2 text-sm md:text-lg p-2 rounded-lg"
//                     />
//                   )}
//                 />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="productType"
//                   control={control}
//                   render={({ field }) => (
//                     // <TextField
//                     //   {...field}
//                     //   error={!!errors.productType}
//                     //   helperText={errors.productType ? errors.productType.message : ""}
//                     //   label="Product Type"
//                     //   placeholder="Enter Product Type"
//                     //   className="border-2 text-sm md:text-lg p-2 rounded-lg"
//                     // />
//                     <FormControl fullWidth>
//                       <InputLabel id="productType">Product Type</InputLabel>
//                       <Select
//                   InputLabelProps={{ shrink: true }}

//                         {...field}
//                         labelId="productType"
//                         id="productType"
//                         label="Product Type"
//                         placeholder="Select Product Type"
//                       >
//                         <MenuItem value={'SPORTING_GOODS'}>SPORTING GOODS</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="browserNodes" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}

//                 {...field} error={!!errors.browserNodes} helperText={errors.browserNodes ? errors.browserNodes.message : ''} label="Browser Nodes" placeholder="Enter Browser Nodes" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-2 items-center">
//               <label htmlFor="variations">Variations</label>
//               <FormControlLabel control={<Checkbox name="hasVariations" />} label="This Product Have Variations" />
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 w-full">
//                 <Controller name="brandName" control={control} render={({ field }) => <TextField
//                   InputLabelProps={{ shrink: true }}

//                 {...field} error={!!errors.brandName} helperText={errors.brandName ? errors.brandName.message : ''} label="Brand Name" placeholder="Enter Brand Name" className={`border-2 text-sm md:text-lg p-2 rounded-lg ${hasBrandName && 'bg-zinc-100'}`} disabled={hasBrandName} />} />
//                 <Controller
//                   name="hasBrandName"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControlLabel
//                       control={<Checkbox {...field} />}
//                       label="This Product Does Not Have Brand Name"
//                       className="w-fit"
//                     />
//                   )}
//                 />

//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="productID" control={control} render={({ field }) => <TextField {...field} error={!!errors.productID} helperText={errors.productID ? errors.productID.message : ''} label="Product ID" placeholder="Enter Product ID" className={`border-2 text-sm md:text-lg p-2 rounded-lg ${hasProductID && 'bg-zinc-100'}`} disabled={hasProductID}/>} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="productType"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id="UPC">UPC</InputLabel>
//                       <Select {...field} label="UPC" className={`text-sm md:text-lg  rounded-lg ${hasProductID && "bg-zinc-100"}`} disabled={hasProductID}>
//                         <MenuItem Item value="asin">
//                           ASIN
//                         </MenuItem>
//                         <MenuItem value="upc">UPC/EAN/GTIN</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//             <Controller
//               name="hasProductID"
//               control={control}
//               render={({ field }) => (
//                 <FormControlLabel
//                   control={<Checkbox name="hasProductID" {...field}/>}
//                   label="This Product Does Not Have Product ID" className="w-fit" />
//               )}
//             />
//           </AccordionDetails>
//         </Accordion>

//         {/* Product Description Accordion */}
//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel-description" id="panel-description">
//             Description
//           </AccordionSummary>
//           <AccordionDetails>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="description" control={control} render={({ field }) => <TextField
//                   InputLabelProps={{ shrink: true }}


//                  {...field} error={!!errors.description} helperText={errors.description ? errors.description.message : ''} label="Description" multiline rows={6} placeholder="Enter Product Description" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-4 md:flex-1 w-full">
//                 <Controller name="bulletPoint" control={control} render={({ field }) => <TextField
//                   InputLabelProps={{ shrink: true }}

//                 {...field} error={!!errors.bulletPoint} helperText={errors.bulletPoint ? errors.bulletPoint.message : ''} label="Bullet Point" multiline rows={6} placeholder="Enter Bullet Point For Your Product" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>

//             {/* Upload Photos Section */}
//             <div className="flex mt-4 gap-7 flex-wrap">
//               <div className="flex-1">
//                 <h1>Upload Photos</h1>
//                 <div className="flex border-2 p-4 mt-2 rounded-lg justify-evenly gap-4 flex-wrap">
//                   <div className="relative w-[7rem] h-[7rem] border-2 rounded-lg bg-[#F5F7FA] flex items-center justify-center">
//                     {ProductPhotoSrc1 && <Image src={ProductPhotoSrc1} height={50} width={50} alt="p1" className="w-full h-full object-contain" />}
//                     {ProductPhotoSrc1 && (
//                       <IoIosCloseCircle
//                         className="text-xl absolute -top-2 -right-2 text-red-500"
//                         onClick={() => {
//                           setProductPhotoSrc1('');
//                           setProductData({ ...ProductData, productPhoto1: null });
//                         }}
//                       />
//                     )}
//                     {!ProductPhotoSrc1 && <FiPlusCircle className="text-2xl opacity-70" onClick={() => productPhoto1.current.click()} />}
//                     <input
//                       type="file"
//                       className="hidden"
//                       name="productPhoto1"
//                       ref={productPhoto1}
//                       onChange={e => {
//                         handleFileChange(e);
//                         setProductPhotoSrc1(URL.createObjectURL(e.target.files[0]));
//                       }}
//                     />
//                   </div>
//                   <div className="relative w-[7rem] h-[7rem] border-2 rounded-lg bg-[#F5F7FA] flex items-center justify-center">
//                     {ProductPhotoSrc2 && <Image src={ProductPhotoSrc2} height={50} width={50} alt="p1" className="w-full h-full object-contain" />}
//                     {ProductPhotoSrc2 && (
//                       <IoIosCloseCircle
//                         className="text-xl absolute -top-2 -right-2 text-red-500"
//                         onClick={() => {
//                           setProductPhotoSrc2('');
//                           setProductData({ ...ProductData, productPhoto2: null });
//                         }}
//                       />
//                     )}
//                     {!ProductPhotoSrc2 && <FiPlusCircle className="text-2xl opacity-70" onClick={() => productPhoto2.current.click()} />}
//                     <input
//                       type="file"
//                       className="hidden"
//                       name="productPhoto1"
//                       ref={productPhoto2}
//                       onChange={e => {
//                         handleFileChange(e);
//                         setProductPhotoSrc1(URL.createObjectURL(e.target.files[0]));
//                       }}
//                     />
//                   </div>
//                   <div className="relative w-[7rem] h-[7rem] border-2 rounded-lg bg-[#F5F7FA] flex items-center justify-center">
//                     {ProductPhotoSrc3 && <Image src={ProductPhotoSrc3} height={50} width={50} alt="p1" className="w-full h-full object-contain" />}
//                     {ProductPhotoSrc3 && (
//                       <IoIosCloseCircle
//                         className="text-xl absolute -top-2 -right-2 text-red-500"
//                         onClick={() => {
//                           setProductPhotoSrc3('');
//                           setProductData({ ...ProductData, productPhoto3: null });
//                         }}
//                       />
//                     )}
//                     {!ProductPhotoSrc3 && <FiPlusCircle className="text-2xl opacity-70" onClick={() => productPhoto3.current.click()} />}
//                     <input
//                       type="file"
//                       className="hidden"
//                       name="productPhoto1"
//                       ref={productPhoto3}
//                       onChange={e => {
//                         handleFileChange(e);
//                         setProductPhotoSrc3(URL.createObjectURL(e.target.files[0]));
//                       }}
//                     />
//                   </div>
//                   <div className="relative w-[7rem] h-[7rem] border-2 rounded-lg bg-[#F5F7FA] flex items-center justify-center">
//                     {ProductPhotoSrc4 && <Image src={ProductPhotoSrc4} height={50} width={50} alt="p1" className="w-full h-full object-contain" />}
//                     {ProductPhotoSrc4 && (
//                       <IoIosCloseCircle
//                         className="text-xl absolute -top-2 -right-2 text-red-500"
//                         onClick={() => {
//                           setProductPhotoSrc4('');
//                           setProductData({ ...ProductData, productPhoto4: null });
//                         }}
//                       />
//                     )}
//                     {!ProductPhotoSrc4 && <FiPlusCircle className="text-2xl opacity-70" onClick={() => productPhoto4.current.click()} />}
//                     <input
//                       type="file"
//                       className="hidden"
//                       name="productPhoto1"
//                       ref={productPhoto4}
//                       onChange={e => {
//                         handleFileChange(e);
//                         setProductPhotoSrc4(URL.createObjectURL(e.target.files[0]));
//                       }}
//                     />
//                   </div>
//                   {/* Repeat for other product photos */}
//                 </div>
//               </div>
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         {/* Product Details Accordion */}
//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel-product-detail" id="panel-product-detail">
//             Product Details
//           </AccordionSummary>
//           <AccordionDetails className="flex flex-col gap-4">
//             <div className="flex gap-7 flex-wrap">
//               <div className="w-full">
//                 <FormLabel id="productCustomisation">Does this Product Have Customisation</FormLabel>
//                 <Controller
//                   name="hasProductCustomisation"
//                   control={control}
//                   render={({ field }) => (
//                     <RadioGroup {...field} aria-labelledby="productCustomisation" defaultValue="no">
//                       <FormControlLabel value="yes" control={<Radio />} label="Yes" />
//                       <FormControlLabel value="no" control={<Radio />} label="No" />
//                     </RadioGroup>
//                   )}
//                 />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="targetAudienceKeyword" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.targetAudienceKeyword} helperText={errors.targetAudienceKeyword ? errors.targetAudienceKeyword.message : ''} label="Target Audience Keyword" placeholder="Enter Keyword" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="modelNumber" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.modelNumber} helperText={errors.modelNumber ? errors.modelNumber.message : ''} label="Model Number" placeholder="Enter Model Number" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="modelName" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.modelName} helperText={errors.modelName ? errors.modelName.message : ''} label="Model Name" placeholder="Enter Model Name" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="manufacturer" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.manufacturer} helperText={errors.manufacturer ? errors.manufacturer.message : ''} label="Manufacturer" placeholder="Enter Manufacturer Name" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="specialFeatures" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.specialFeatures} helperText={errors.specialFeatures ? errors.specialFeatures.message : ''} label="Special Features" placeholder="Enter Special Features" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="material" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.material} helperText={errors.material ? errors.material.message : ''} label="Material" placeholder="Enter Material" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="itemTypeName" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.itemTypeName} helperText={errors.itemTypeName ? errors.itemTypeName.message : ''} label="Item Type Name" placeholder="Enter Item Type Name" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="subjectCharacter" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.subjectCharacter} helperText={errors.subjectCharacter ? errors.subjectCharacter.message : ''} label="Subject Character" placeholder="Enter Subject Character" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="color" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.color} helperText={errors.color ? errors.color.message : ''} label="Color" placeholder="Enter Color" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="noOfPieces" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.noOfPieces} helperText={errors.noOfPieces ? errors.noOfPieces.message : ''} label="No Of Pieces" placeholder="Enter Number Of Pieces" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="occasion" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.occasion} helperText={errors.occasion ? errors.occasion.message : ''} label="Occasion" placeholder="Enter Occasion" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="partNumber" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.partNumber} helperText={errors.partNumber ? errors.partNumber.message : ''} label="Part Number" placeholder="Enter Part Number" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="subBrand" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.subBrand} helperText={errors.subBrand ? errors.subBrand.message : ''} label="Sub Brand" placeholder="Enter Sub Brand" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="manufacturerContactInfo" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} multiline rows={3} error={!!errors.manufacturerContactInfo} helperText={errors.manufacturerContactInfo ? errors.manufacturerContactInfo.message : ''} label="Manufacturer Contact Information" placeholder="Enter Manufacturer Contact Information" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="w-full">
//                 <FormLabel id="requiredAssembly">Does this Product Required Assembly</FormLabel>
//                 <Controller
//                   name="requiredAssembly"
//                   control={control}
//                   render={({ field }) => (
//                     <RadioGroup {...field} aria-labelledby="requiredAssembly" defaultValue="no">
//                       <FormControlLabel value="yes" control={<Radio />} label="Yes" />
//                       <FormControlLabel value="no" control={<Radio />} label="No" />
//                     </RadioGroup>
//                   )}
//                 />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="finishType" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.finishType} helperText={errors.finishType ? errors.finishType.message : ''} label="Finish Type" placeholder="Enter Finish Type" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="unitCount" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.unitCount} helperText={errors.unitCount ? errors.unitCount.message : ''} label="Unit Count" placeholder="Enter Number Of Units Available" className="border-2 text-sm md:text-lg p -2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="unitCountType" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.unitCountType} helperText={errors.unitCountType ? errors.unitCountType.message : ''} label="Unit Count Type" placeholder="Enter Unit Type" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="manufactureMinAge" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.manufactureMinAge} helperText={errors.manufactureMinAge ? errors.manufactureMinAge.message : ''} label="Manufacture Minimum Age" placeholder="Enter Manufacture Minimum Age" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="manufactureMaxAge" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.manufactureMaxAge} helperText={errors.manufactureMaxAge ? errors.manufactureMaxAge.message : ''} label="Manufacture Maximum Age" placeholder="Enter Manufacture Maximum Age" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="includedComponents" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.includedComponents} helperText={errors.includedComponents ? errors.includedComponents.message : ''} label="Included Components" placeholder="Enter Included Components" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="leagueName" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.leagueName} helperText={errors.leagueName ? errors.leagueName.message : ''} label="League Name" placeholder="Enter League Name" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex flex-col gap-2 md:flex-1 w-full">
//               <Controller name="teamName" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                {...field} error={!!errors.teamName} helperText={errors.teamName ? errors.teamName.message : ''} label="Team Name" placeholder="Enter Team Name" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="externalProductInfoEntity" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.externalProductInfoEntity} helperText={errors.externalProductInfoEntity ? errors.externalProductInfoEntity.message : ''} label="External Product Information Entity" placeholder="Enter External Product Information Entity" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="externalProductInfo" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.externalProductInfo} helperText={errors.externalProductInfo ? errors.externalProductInfo.message : ''} label="External Product Information" placeholder="Enter External Product Information" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="importerContactInfo" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} multiline rows={4} error={!!errors.importerContactInfo} helperText={errors.importerContactInfo ? errors.importerContactInfo.message : ''} label="Importer Contact Information" placeholder="Enter Importer Contact Information" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="packerContactInfo" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} multiline rows={4} error={!!errors.packerContactInfo} helperText={errors.packerContactInfo ? errors.packerContactInfo.message : ''} label="Packer Contact Information" placeholder="Enter Packer Contact Information" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>

//             {/* Product Dimension Form */}
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="heightBaseToTop" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.heightBaseToTop} helperText={errors.heightBaseToTop ? errors.heightBaseToTop.message : ''} label="Height Base To Top" placeholder="Enter Height Base To Top" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="heightUnit"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id="heightUnit">Height Unit</InputLabel>
//                       <Select {...field} label="height Unit" className="text-sm md:text-lg rounded-lg">
//                         <MenuItem value="meter">meter</MenuItem>
//                         <MenuItem value="centimeter">Centimeter</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="lengthLongerHorizontalEdge" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.lengthLongerHorizontalEdge} helperText={errors.lengthLongerHorizontalEdge ? errors.lengthLongerHorizontalEdge.message : ''} label="Length Longer Horizontal Edge" placeholder="Enter Length Longer Horizontal Edge" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="lengthLongerHorizontalEdgeUnit"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id="lengthLongerHorizontalEdgeUnit">length Longer Horizontal Edge Unit</InputLabel>
//                       <Select {...field} label="length Longer Horizontal Edge Unit" className="text-sm md:text-lg rounded-lg">
//                         <MenuItem value="meter">Meter</MenuItem>
//                         <MenuItem value="centimeter">Centimeter</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="widthShorterHorizontalEdge" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.widthShorterHorizontalEdge} helperText={errors.widthShorterHorizontalEdge ? errors.widthShorterHorizontalEdge.message : ''} label="Width Shorter Horizontal Edge" placeholder="Enter Width Shorter Horizontal Edge" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="widthShorterHorizontalEdgeUnit"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id="widthShorterHorizontalEdgeUnit">Width Shorter Horizontal Edge Unit</InputLabel>
//                       <Select {...field} label="Width Shorter Horizontal Edge Unit" className="text-sm md:text-lg rounded-lg">
//                         <MenuItem value="unit">Unit</MenuItem>
//                         <MenuItem value="centimeter">Centimeter</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="animalTheme" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.animalTheme} helperText={errors.animalTheme ? errors.animalTheme.message : ''} label="Animal Theme" placeholder="Enter Animal Theme" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="toyFigureType" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.toyFigureType} helperText={errors.toyFigureType ? errors.toyFigureType.message : ''} label="Toy Figure Type" placeholder="Enter Toy Figure Type" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel-offer" id="panel-offer">
//             Offer
//           </AccordionSummary>
//           <AccordionDetails className="flex flex-col gap-4">
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="sellerSKU" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.sellerSKU} helperText={errors.sellerSKU ? errors.sellerSKU.message : ''} label="Seller SKU" placeholder="Enter Seller SKU" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="quantity" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.quantity} helperText={errors.quantity ? errors.quantity.message : ''} label="Quantity" placeholder="Enter Quantity" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="yourPrice" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.yourPrice} helperText={errors.yourPrice ? errors.yourPrice.message : ''} label="Your Price" placeholder="Enter Your Price" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="maxRetailPrice" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.maxRetailPrice} helperText={errors.maxRetailPrice ? errors.maxRetailPrice.message : ''} label="Maximum Retail Price" placeholder="Enter Maximum Retail Price" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="offeringConditionType"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField 
//                   InputLabelProps={{ shrink: true }}

//                       {...field}
//                       error={!!errors.offeringConditionType}
//                       helperText={errors.offeringConditionType ? errors.offeringConditionType.message : ""}
//                       label="Offering Condition Type"
//                       placeholder="Enter Offering Condition Type"
//                       className="border-2 text-sm md:text-lg p-2 rounded-lg"
//                     />
//                   )}
//                 />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="merchantShippingGroup"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField 
//                   InputLabelProps={{ shrink: true }}

//                       {...field}
//                       error={!!errors.merchantShippingGroup}
//                       helperText={errors.merchantShippingGroup ? errors.merchantShippingGroup.message : ""}
//                       label="Merchant Shipping Group"
//                       placeholder="Enter Merchant Shipping Group"
//                       className="border-2 text-sm md:text-lg p-2 rounded-lg"
//                     />
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="w-full">
//                 <FormLabel id="fullfillmentChannel">Fullfillment Channel</FormLabel>
//                 <Controller
//                   name="fullfillmentChannel"
//                   control={control}
//                   render={({ field }) => (
//                     <RadioGroup
//                       {...field}
//                       aria-labelledby="fullfillmentChannel"
//                       defaultValue="1"
//                     >
//                       <FormControlLabel value="1" control={<Radio />} label="I will ship this item myself (Self Ship) or I will pack this item and Amazon will pick up & ship (Easy Ship) (Merchant Fulfilled)" />
//                       <FormControlLabel value="2" control={<Radio />} label="Amazon will ship and provide customer service (Fulfilled by Amazon)" />
//                     </RadioGroup>
//                   )}
//                 />
//               </div>
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         <Accordion>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel-safety" id="panel-safety">
//             Safety & Compliance
//           </AccordionSummary>
//           <AccordionDetails className="flex flex-col gap-4">
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="safetyWarning" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.safetyWarning} helperText={errors.safetyWarning ? errors.safetyWarning.message : ''} label="Safety Warning" placeholder="Enter Safety Warning" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="country" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.country} helperText={errors.country ? errors.country.message : ''} label="Country/Region of Origin" placeholder="Enter Country/Region of Origin" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="w-full">
//                 <FormLabel id="batteriesRequired">Are batteries required?</FormLabel>
//                 <Controller
//                   name="hasBatteries"
//                   control={control}
//                   render={({ field }) => (
//                     <RadioGroup {...field} aria-labelledby="batteriesRequired" defaultValue="no">
//                       <FormControlLabel value="yes" control={<Radio />} label="Yes" />
//                       <FormControlLabel value="no" control={<Radio />} label="No" />
//                     </RadioGroup>
//                   )}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-7 flex-wrap">
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller name="itemWeight" control={control} render={({ field }) => <TextField 
//                   InputLabelProps={{ shrink: true }}
//                  {...field} error={!!errors.itemWeight} helperText={errors.itemWeight ? errors.itemWeight.message : ''} label="Item Weight" placeholder="Enter Item Weight" className="border-2 text-sm md:text-lg p-2 rounded-lg" />} />
//               </div>
//               <div className="flex flex-col gap-2 md:flex-1 w-full">
//                 <Controller
//                   name="weightUnit"
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id="weightUnit">Weight Unit</InputLabel>
//                       <Select {...field} label="Weight Unit" className="text-sm md:text-lg rounded-lg">
//                         <MenuItem value="grams">Grams</MenuItem>
//                         <MenuItem value="kg">KiloGrams</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />
//               </div>
//             </div>
//           </AccordionDetails>
//         </Accordion>
//       </div>

//       <div className="submitBtn mt-4 flex justify-between items-center gap-5">
//         <button type="button" className="p-2 px-4 bg-[#535454] text-white rounded-lg flex gap-2 items-center">
//           Cancel
//         </button>
//         <div className="flex gap-5 items-center">
//           <button className="p-2 px-4 bg-[#518f8c] text-white rounded-lg flex gap-2 items-center text-sm md:text-normal">Save as Draft </button>
//           <button onClick={e => handleSubmit(e)} className="p-2 px-4 bg-[#08A9A0] text-white rounded-lg flex gap-2 items-center">
//             Save{' '}
//             <span className="text-2xl">
//               <IoIosArrowRoundForward />
//             </span>{' '}
//           </button>
//         </div>
//       </div>
//     </form>
//   )
// }

// export default AmazonForm



// import React, { useState } from 'react';
// import styled from 'styled-components';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { api } from '../../services/api';
// import LoadingSpinner from '../shared/LoadingSpinner';
// import ErrorAlert from '../shared/ErrorAlert';

// const FormContainer = styled.div`
//   background: white;
//   border-radius: 8px;
//   padding: 24px;
//   box-shadow: ${({ theme }) => theme.shadows.card};
//   margin-bottom: 24px;
// `;

// const FormTitle = styled.h2`
//   color: ${({ theme }) => theme.colors.secondary};
//   margin-bottom: 24px;
//   font-size: 20px;
//   font-weight: 600;
// `;

// const FormGroup = styled.div`
//   margin-bottom: 20px;
// `;

// const Label = styled.label`
//   display: block;
//   margin-bottom: 8px;
//   font-weight: 500;
//   color: ${({ theme }) => theme.colors.text};
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 10px 12px;
//   border: 1px solid ${({ theme }) => theme.colors.border};
//   border-radius: 4px;
//   font-size: 14px;
//   transition: border-color 0.3s;

//   &:focus {
//     border-color: ${({ theme }) => theme.colors.primary};
//     outline: none;
//   }
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 10px 12px;
//   border: 1px solid ${({ theme }) => theme.colors.border};
//   border-radius: 4px;
//   font-size: 14px;
//   transition: border-color 0.3s;

//   &:focus {
//     border-color: ${({ theme }) => theme.colors.primary};
//     outline: none;
//   }
// `;

// const TextArea = styled.textarea`
//   width: 100%;
//   padding: 10px 12px;
//   border: 1px solid ${({ theme }) => theme.colors.border};
//   border-radius: 4px;
//   font-size: 14px;
//   min-height: 100px;
//   transition: border-color 0.3s;

//   &:focus {
//     border-color: ${({ theme }) => theme.colors.primary};
//     outline: none;
//   }
// `;

// const Button = styled.button`
//   background: ${({ theme }) => theme.colors.primary};
//   color: white;
//   border: none;
//   padding: 12px 24px;
//   border-radius: 4px;
//   font-weight: 500;
//   cursor: pointer;
//   transition: background 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.colors.secondary};
//   }

//   &:disabled {
//     background: ${({ theme }) => theme.colors.border};
//     cursor: not-allowed;
//   }
// `;

// const AmazonForm = ({ sellerId, marketplaceId, refreshToken, clientId, clientSecret }) => {
//   const [step, setStep] = useState(1); // 1: Product Type, 2: Attributes, 3: Preview
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [productTypes, setProductTypes] = useState([]);
//   const [productTypeDefinition, setProductTypeDefinition] = useState(null);
//   const [validationResult, setValidationResult] = useState(null);

//   const formik = useFormik({
//     initialValues: {
//       productType: '',
//       sku: '',
//       attributes: {
//         item_name: [{ value: '', language_tag: 'en_US' }],
//         brand: [{ value: '', language_tag: 'en_US' }],
//         // Add more initial attributes as needed
//       }
//     },
//     validationSchema: Yup.object({
//       productType: Yup.string().required('Required'),
//       sku: Yup.string().required('Required'),
//       attributes: Yup.object().shape({
//         item_name: Yup.array().of(
//           Yup.object().shape({
//             value: Yup.string().required('Item name is required')
//           })
//         ),
//         brand: Yup.array().of(
//           Yup.object().shape({
//             value: Yup.string().required('Brand is required')
//           })
//         ),
//         // Add more validations based on product type definition
//       })
//     }),
//     onSubmit: async (values) => {
//       try {
//         setLoading(true);
//         setError(null);

//         if (step === 1) {
//           // Search product types
//           const response = await api.searchProductTypes({
//             marketplaceIds: marketplaceId,
//             refreshToken,
//             clientId,
//             clientSecret
//           });
//           setProductTypes(response.data.productTypes);
//           setStep(2);
//         } else if (step === 2) {
//           // Get product type definition
//           const response = await api.getProductTypeDefinition(values.productType, {
//             marketplaceIds: marketplaceId,
//             sellerId,
//             refreshToken,
//             clientId,
//             clientSecret
//           });
//           setProductTypeDefinition(response.data);
//           setStep(3);
//         } else if (step === 3) {
//           // Validate listing
//           const response = await api.validateListing(
//             sellerId,
//             values.sku,
//             values,
//             {
//               marketplaceIds: marketplaceId,
//               refreshToken,
//               clientId,
//               clientSecret
//             }
//           );
//           setValidationResult(response.data);
//           setStep(4);
//         } else if (step === 4) {
//           // Submit listing
//           const response = await api.submitListing(
//             sellerId,
//             values.sku,
//             values,
//             {
//               marketplaceIds: marketplaceId,
//               refreshToken,
//               clientId,
//               clientSecret
//             }
//           );
//           // Handle successful submission
//           alert('Listing submitted successfully!');
//         }
//       } catch (err) {
//         setError(err.response?.data?.message || err.message);
//       } finally {
//         setLoading(false);
//       }
//     }
//   });

//   return (
//     <FormContainer>
//       <FormTitle>
//         {step === 1 && 'Select Product Type'}
//         {step === 2 && 'Enter Product Details'}
//         {step === 3 && 'Review Listing'}
//         {step === 4 && 'Submit Listing'}
//       </FormTitle>

//       {error && <ErrorAlert message={error} />}

//       <form onSubmit={formik.handleSubmit}>
//         {step === 1 && (
//           <>
//             <FormGroup>
//               <Label>SKU</Label>
//               <Input
//                 name="sku"
//                 type="text"
//                 onChange={formik.handleChange}
//                 value={formik.values.sku}
//               />
//               {formik.errors.sku && formik.touched.sku && (
//                 <div style={{ color: 'red' }}>{formik.errors.sku}</div>
//               )}
//             </FormGroup>

//             <FormGroup>
//               <Label>Product Type</Label>
//               <Input
//                 name="productType"
//                 type="text"
//                 onChange={formik.handleChange}
//                 value={formik.values.productType}
//                 placeholder="Start typing to search product types"
//               />
//               {formik.errors.productType && formik.touched.productType && (
//                 <div style={{ color: 'red' }}>{formik.errors.productType}</div>
//               )}
//             </FormGroup>
//           </>
//         )}

//         {step === 2 && productTypeDefinition && (
//           <>
//             <FormGroup>
//               <Label>Item Name</Label>
//               <Input
//                 name="attributes.item_name[0].value"
//                 type="text"
//                 onChange={formik.handleChange}
//                 value={formik.values.attributes.item_name[0].value}
//               />
//               {formik.errors.attributes?.item_name && (
//                 <div style={{ color: 'red' }}>{formik.errors.attributes.item_name}</div>
//               )}
//             </FormGroup>

//             <FormGroup>
//               <Label>Brand</Label>
//               <Input
//                 name="attributes.brand[0].value"
//                 type="text"
//                 onChange={formik.handleChange}
//                 value={formik.values.attributes.brand[0].value}
//               />
//               {formik.errors.attributes?.brand && (
//                 <div style={{ color: 'red' }}>{formik.errors.attributes.brand}</div>
//               )}
//             </FormGroup>

//             {/* Add more fields based on product type definition */}
//           </>
//         )}

//         {step === 3 && (
//           <div>
//             <h3>Listing Preview</h3>
//             <pre>{JSON.stringify(formik.values, null, 2)}</pre>
//           </div>
//         )}

//         {step === 4 && validationResult && (
//           <div>
//             <h3>Validation Results</h3>
//             <pre>{JSON.stringify(validationResult, null, 2)}</pre>
//           </div>
//         )}

//         <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
//           {step > 1 && (
//             <Button type="button" onClick={() => setStep(step - 1)}>
//               Back
//             </Button>
//           )}

//           <Button type="submit" disabled={loading}>
//             {loading ? <LoadingSpinner size="small" /> : (
//               step === 4 ? 'Submit Listing' : 'Continue'
//             )}
//           </Button>
//         </div>
//       </form>
//     </FormContainer>
//   );
// };

// export default AmazonForm;

/*
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Grid,
  Paper,
  CircularProgress,
} from "@mui/material";
import {
  getProductTypes,
  getProductTypeDefinition,
  submitListing,
  validateListing,
} from "../../../../../services/api";

export default function ListingForm() {
  const [productTypes, setProductTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [fields, setFields] = useState([]);
  const [formValues, setFormValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [validationMsg, setValidationMsg] = useState("");

  useEffect(() => {
    // Load product types on mount
    getProductTypes()
      .then((res) => setProductTypes(res.data.productTypes || []))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (selectedType) {
      setLoading(true);
      getProductTypeDefinition(selectedType)
        .then((res) => {
          const def = res.data.definition || {};
          const dynamicFields = def.fields || [
            { name: "title", label: "Title", type: "text" },
            { name: "price", label: "Price", type: "number" },
            { name: "quantity", label: "Quantity", type: "number" },
          ];
          setFields(dynamicFields);
          setFormValues({});
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [selectedType]);

  const handleChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleValidate = () => {
    setLoading(true);
    validateListing("SELLER123", formValues.sku || "SKU001", formValues)
      .then((res) => setValidationMsg("✅ Listing is valid!"))
      .catch((err) => setValidationMsg("❌ Validation failed"))
      .finally(() => setLoading(false));
  };

  const handleSubmit = () => {
    setLoading(true);
    submitListing("SELLER123", formValues.sku || "SKU001", formValues)
      .then(() => alert("Listing submitted successfully!"))
      .catch(() => alert("Failed to submit listing"))
      .finally(() => setLoading(false));
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: 4,
        borderRadius: 4,
        background: "linear-gradient(145deg, #1e1e2f, #2b2b40)",
        color: "#fff",
      }}
    >
      <Typography variant="h4" gutterBottom>
        🛒 Amazon Listing Form
      </Typography>
      <Typography variant="body1" gutterBottom>
        Select product type to dynamically load required fields.
      </Typography>

      <TextField
        select
        label="Product Type"
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        fullWidth
        margin="normal"
        sx={{ background: "#fff", borderRadius: 2 }}
      >
        {productTypes.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>

      {loading ? (
        <CircularProgress color="secondary" />
      ) : (
        <Grid container spacing={2} mt={1}>
          {fields.map((field) => (
            <Grid item xs={12} sm={6} key={field.name}>
              <TextField
                label={field.label}
                type={field.type || "text"}
                fullWidth
                value={formValues[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                sx={{ background: "#fff", borderRadius: 2 }}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {validationMsg && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          {validationMsg}
        </Typography>
      )}

      <Box mt={3} display="flex" gap={2}>
        <Button
          variant="contained"
          color="warning"
          onClick={handleValidate}
          disabled={loading}
        >
          Validate Listing
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={handleSubmit}
          disabled={loading}
        >
          Submit Listing
        </Button>
      </Box>
    </Paper>
  );
}
*/

import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Grid,
  Paper,
  CircularProgress,
  Divider,
} from "@mui/material";
// import { getProductTypes, getProductTypeDefinition } from "@/services/productTypesApi";
import { useSelector } from "react-redux";
import { getProductTypes } from "@/services/api";

const MARKETPLACES = [
  { name: "India", id: "A21TJRUUN4KGV" },
  { name: "US", id: "ATVPDKIKX0DER" },
  { name: "UK", id: "A1F83G8C2ARO7P" },
];

export default function ListingForm() {
  const [marketplace, setMarketplace] = useState("");
  const [productTypes, setProductTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [fields, setFields] = useState([]);
  const [formValues, setFormValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");

  // Credentials from Redux & ENV
  const businessInformation = useSelector((state) => state.user?.user?.user);
  const { refreshToken } = businessInformation?.amazon || {};
  const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
  const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;

  const handleSearch = async () => {
    if (!marketplace || !searchKeyword) return;
    setLoading(true);
    try {
      const res = await getProductTypes({
        marketplaceId: marketplace,
        searchKeyword,
        clientId,
        clientSecret,
        refreshToken,
      });
      setProductTypes(res.productTypes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTypeSelect = async (type) => {
    setSelectedType(type);
    setLoading(true);
    try {
      const res = await getProductTypeDefinition(type, marketplace);
      setFields(res.definition?.fields || []);
      setFormValues({});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Paper
      elevation={5}
      sx={{
        p: 4,
        borderRadius: 4,
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "#fff",
        maxWidth: 900,
        mx: "auto",
      }}
    >
      <Typography variant="h4" gutterBottom fontWeight="bold">
        🛒 Amazon Listing Form
      </Typography>

      {/* Marketplace Selector */}
      <TextField
        select
        label="Marketplace"
        value={marketplace}
        onChange={(e) => setMarketplace(e.target.value)}
        fullWidth
        margin="normal"
        sx={{ background: "#fff", borderRadius: 2 }}
      >
        {MARKETPLACES.map((mp) => (
          <MenuItem key={mp.id} value={mp.id}>
            {mp.name}
          </MenuItem>
        ))}
      </TextField>

      {/* Search Product Types */}
      <Box display="flex" gap={2} mt={2}>
        <TextField
          label="Search Product Type"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          fullWidth
          sx={{ background: "#fff", borderRadius: 2 }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSearch}
          disabled={!marketplace}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Search"}
        </Button>
      </Box>

      {/* Product Type Dropdown */}
      {productTypes.length > 0 && (
        <TextField
          select
          label="Product Type"
          value={selectedType}
          onChange={(e) => handleTypeSelect(e.target.value)}
          fullWidth
          margin="normal"
          sx={{ background: "#fff", borderRadius: 2 }}
        >
          {productTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </TextField>
      )}

      <Divider sx={{ my: 3, borderColor: "#444" }} />

      {/* Dynamic Fields */}
      {loading ? (
        <CircularProgress color="secondary" />
      ) : (
        <Grid container spacing={2}>
          {fields.map((field) => (
            <Grid item xs={12} sm={6} key={field.name}>
              <TextField
                label={field.label || field.name}
                type={field.type || "text"}
                fullWidth
                value={formValues[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                sx={{ background: "#fff", borderRadius: 2 }}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Actions */}
      {selectedType && fields.length > 0 && (
        <Box mt={3} display="flex" gap={2}>
          <Button variant="contained" color="success" onClick={() => console.log(formValues)}>
            Save Draft
          </Button>
          <Button variant="contained" color="warning">
            Validate Listing
          </Button>
          <Button variant="contained" color="primary">
            Submit Listing
          </Button>
        </Box>
      )}
    </Paper>
  );
}
