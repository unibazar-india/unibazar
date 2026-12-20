// import React, { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import {
//   Container,
//   Typography,
//   TextField,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Button,
//   Grid,
//   Box,
//   FormControlLabel,
//   Checkbox,
//   CircularProgress,
//   Alert,
//   Divider,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogContentText,
//   DialogActions,
//   Paper
// } from "@mui/material";
// import { useDispatch, useSelector } from "react-redux";
// import { GetFlipkartListing, GetFlipkartSKUProduct } from "@/redux/slice/productSlice";
// import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// const FlipkartListingForm = () => {
//   // Form state
//   const [formData, setFormData] = useState({
//     sku: "",
//     product_id: "",
//     price: { mrp: 0, selling_price: 0, currency: "INR" },
//     tax: { hsn: "", tax_code: "GST_0" },
//     listing_status: "ACTIVE",
//     shipping_fees: { local: 0, zonal: 0, national: 0, currency: "INR" },
//     fulfillment_profile: "NON_FBF",
//     fulfillment: {
//       dispatch_sla: 1,
//       shipping_provider: "FLIPKART",
//       procurement_type: "REGULAR",
//     },
//     packages: [
//       {
//         name: "",
//         dimensions: { length: 0, breadth: 0, height: 0 },
//         weight: 0,
//         description: "",
//         handling: { fragile: false },
//         notional_value: { amount: 0, unit: "PERCENTAGE" },
//       },
//     ],
//     locations: [],
//     address_label: {
//       manufacturer_details: [""],
//       importer_details: [""],
//       packer_details: [""],
//       countries_of_origin: ["IN"],
//     },
//     dating_label: { mfg_date: new Date().toISOString().split("T")[0], shelf_life: 0 },
//   });


//   // Error and UI state
//   const [errorModalOpen, setErrorModalOpen] = useState(false);
//   const [apiErrors, setApiErrors] = useState([]);
//   const [fieldErrors, setFieldErrors] = useState({});
//   const [availableProducts, setAvailableProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitLoading, setSubmitLoading] = useState(false);
//   const [initialFetchComplete, setInitialFetchComplete] = useState(false);

//   // Redux state
//   const dispatch = useDispatch();
//   const accessToken = useSelector((state) => state?.user?.user?.user?.flipkart?.accessToken);
//   const flipkartListing = useSelector(state => state?.product?.flipkartListing?.data?.listings);

//   // Fetch product data
//   const fetchProductData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setFieldErrors({});
      
//       const listingPayload = { accessToken, status: "ACTIVE" };
//       await dispatch(GetFlipkartListing(listingPayload));

//       if (flipkartListing?.length > 0) {
//         // Get all available products
//         const products = await Promise.all(
//           flipkartListing.map(async (listing) => {
//             const skupayload = { accessToken, skuIds: listing.sku_id };
//             const result = await dispatch(GetFlipkartSKUProduct(skupayload));
//             const productData = Object.values(result?.payload?.data?.available || {})[0];
//             return {
//               sku: listing.sku_id,
//               product_id: productData?.product_id || "",
//               productData
//             };
//           })
//         );

//         setAvailableProducts(products);
        
//         // Set default selected product (first one)
//         if (products.length > 0) {
//           const firstProduct = products[0];
//           setFormData(prev => ({
//             ...prev,
//             sku: firstProduct.sku,
//             product_id: firstProduct.product_id,
//             locations: firstProduct.productData?.locations || [],
//             ...(firstProduct.productData?.price && { price: firstProduct.productData.price }),
//             ...(firstProduct.productData?.tax && { tax: firstProduct.productData.tax })
//           }));
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching product data:", error);
//       setApiErrors([{ description: "Failed to fetch product data. Please try again." }]);
//       setErrorModalOpen(true);
//     } finally {
//       setLoading(false);
//       setInitialFetchComplete(true);
//     }
//   }, [accessToken, dispatch, flipkartListing]);

//   // Effect to fetch data
//   useEffect(() => {
//     if (accessToken && !initialFetchComplete) {
//       fetchProductData();
//     }
//   }, [accessToken, initialFetchComplete, fetchProductData]);

//   // Handle product selection change
//   const handleProductChange = (selectedSku) => {
//     const selectedProduct = availableProducts.find(p => p.sku === selectedSku);
//     if (selectedProduct) {
//       setFormData(prev => ({
//         ...prev,
//         sku: selectedProduct.sku,
//         product_id: selectedProduct.product_id,
//         locations: selectedProduct.productData?.locations || [],
//         ...(selectedProduct.productData?.price && { price: selectedProduct.productData.price }),
//         ...(selectedProduct.productData?.tax && { tax: selectedProduct.productData.tax })
//       }));
//     }
//   };

//   // Form handlers
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     // Clear field error when user types
//     if (fieldErrors[name]) {
//       setFieldErrors(prev => ({ ...prev, [name]: false }));
//     }
//   };

//   const handleNestedChange = (path, value) => {
//     const keys = path.split('.');
//     setFormData(prev => {
//       const updated = JSON.parse(JSON.stringify(prev));
//       let current = updated;
//       for (let i = 0; i < keys.length - 1; i++) {
//         current = current[keys[i]];
//       }
//       current[keys[keys.length - 1]] = value;
//       return updated;
//     });

//     // Clear field error when user types
//     const fieldName = keys.join('.');
//     if (fieldErrors[fieldName]) {
//       setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
//     }
//   };

//   const handlePackageChange = (index, field, value) => {
//     setFormData(prev => {
//       const updated = JSON.parse(JSON.stringify(prev));
//       if (typeof field === 'object') {
//         updated.packages[index] = { ...updated.packages[index], ...field };
//       } else {
//         updated.packages[index][field] = value;
//       }
//       return updated;
//     });
//   };

//   const handleLocationChange = (index, field, value) => {
//     setFormData(prev => {
//       const updated = JSON.parse(JSON.stringify(prev));
//       updated.locations[index][field] = value;
//       return updated;
//     });
//   };

//   const handleAddPackage = () => {
//     setFormData(prev => ({
//       ...prev,
//       packages: [
//         ...prev.packages,
//         {
//           name: "",
//           dimensions: { length: 0, breadth: 0, height: 0 },
//           weight: 0,
//           description: "",
//           handling: { fragile: false },
//           notional_value: { amount: 0, unit: "PERCENTAGE" },
//         }
//       ]
//     }));
//   };

//   const handleRemovePackage = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       packages: prev.packages.filter((_, i) => i !== index)
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitLoading(true);
//     setApiErrors([]);
//     setFieldErrors({});

//     try {
//       // Validate required fields
//       const validationErrors = validateFormData(formData);
//       if (validationErrors.length > 0) {
//         // Convert validation errors to field errors
//         const newFieldErrors = {};
//         validationErrors.forEach(err => {
//           const fieldMatch = err.description.match(/Package \d+: (.+)/);
//           if (fieldMatch) {
//             // Handle package errors
//             const field = fieldMatch[1].toLowerCase().replace(' ', '_');
//             newFieldErrors[`packages.${field}`] = true;
//           } else {
//             // Handle regular field errors
//             const field = err.description.split(' ')[0].toLowerCase();
//             newFieldErrors[field] = true;
//           }
//         });

//         setFieldErrors(newFieldErrors);
//         setApiErrors(validationErrors);
//         setErrorModalOpen(true);
//         return;
//       }

//       // Convert mfg_date to a Unix timestamp (seconds)
//     const mfgDateTimestamp = Math.floor(new Date(formData.dating_label.mfg_date).getTime() / 1000);
//     const selflifeDateTimestamp = Math.floor(new Date(formData.dating_label.shelf_life).getTime() / 1000);
//       // Prepare request payload
//       const payload = {
//         accessToken,
//         listings: {
//           [formData.sku]: {
//             product_id: formData.product_id,
//             price: formData.price,
//             tax: formData.tax,
//             listing_status: formData.listing_status,
//             shipping_fees: formData.shipping_fees,
//             fulfillment_profile: formData.fulfillment_profile,
//             fulfillment: formData.fulfillment,
//             packages: formData.packages,
//             locations: formData.locations,
//             address_label: formData.address_label,
//             dating_label: {
//               mfg_date: mfgDateTimestamp, // Converted timestamp
//               shelf_life: selflifeDateTimestamp, // Keep shelf_life as is
//             },
//           }
//         }
//       };

//       const response = await axios.post(
//         "http://localhost:4000/api/flipkart/inventory-management/createListings",
//         payload,
//         {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       // Handle API response errors
//       if (response.data?.success === false || response.data?.status === "FAILURE") {
//         const errors = response.data?.errors || [{ description: "Failed to create listing" }];
//         setApiErrors(errors);
//         setErrorModalOpen(true);
        
//         // Highlight fields with errors
//         const newFieldErrors = {};
//         errors.forEach(error => {
//           if (error.description.includes("importer_details")) {
//             newFieldErrors["address_label.importer_details"] = true;
//           } else if (error.description.includes("expiry date")) {
//             newFieldErrors["dating_label.shelf_life"] = true;
//           } else if (error.description.includes("notional value")) {
//             newFieldErrors["packages.notional_value"] = true;
//           }
//           // Add more field mappings as needed
//         });
//         setFieldErrors(newFieldErrors);
//       } else {
//         // Success case
//         // await fetchProductData();
//         const errors = response.data?.errors || [{ description: "listing created" }];
//         setApiErrors(errors);
//         setErrorModalOpen(true);

//         // Show success message or redirect
//       }
//     } catch (err) {
//       console.error("Error creating listing:", err);
//       const errors = err.response?.data?.error?.errors || [{ description: "Failed to create listing" }];
//       setApiErrors(errors);
//       setErrorModalOpen(true);
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   // Form validation
//   const validateFormData = (data) => {
//     const errors = [];
    
//     if (!data.sku) errors.push({ description: "SKU is required" });
//     if (!data.product_id) errors.push({ description: "Product ID is required" });
//     if (data.price.mrp <= 0) errors.push({ description: "MRP must be greater than 0" });
//     if (data.price.selling_price <= 0) errors.push({ description: "Selling price must be greater than 0" });
//     if (!data.tax.hsn) errors.push({ description: "HSN code is required" });
//     if (!data.tax.tax_code) errors.push({ description: "Tax code is required" });
//     if (data.locations.length === 0) errors.push({ description: "At least one location is required" });
//     if (!data.address_label.manufacturer_details[0]) errors.push({ description: "Manufacturer details are required" });
//     if (!data.address_label.packer_details[0]) errors.push({ description: "Packer details are required" });
//     if (!data.address_label.countries_of_origin[0]) errors.push({ description: "Country of origin is required" });
    
//     // Validate packages
//     data.packages.forEach((pkg, index) => {
//       if (!pkg.name) errors.push({ description: `Package ${index + 1}: Name is required` });
//       if (pkg.dimensions.length <= 0) errors.push({ description: `Package ${index + 1}: Length must be greater than 0` });
//       if (pkg.dimensions.breadth <= 0) errors.push({ description: `Package ${index + 1}: Breadth must be greater than 0` });
//       if (pkg.dimensions.height <= 0) errors.push({ description: `Package ${index + 1}: Height must be greater than 0` });
//       if (pkg.weight <= 0) errors.push({ description: `Package ${index + 1}: Weight must be greater than 0` });
//     });

//     return errors;
//   };

//   // Loading state
//   if (loading && !initialFetchComplete) {
//     return (
//       <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
//         <CircularProgress size={60} />
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg">
//       <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
//         Flipkart Product Listing
//       </Typography>

//       {/* Error Modal */}
//       <Dialog
//         open={errorModalOpen}
//         onClose={() => setErrorModalOpen(false)}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//         maxWidth="md"
//         fullWidth
//       >
//         <DialogTitle id="alert-dialog-title">{"Error Submitting Form"}</DialogTitle>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description" component="div">
//             {apiErrors.map((error, index) => (
//               <Box key={index} sx={{ 
//                 mb: 2,
//                 p: 1,
//                 backgroundColor: '#fff8f8',
//                 borderLeft: '4px solid #ff4444'
//               }}>
//                 <Typography variant="body1" color="error">
//                   <strong>Error {index + 1}:</strong> {error.description}
//                 </Typography>
//               </Box>
//             ))}
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button 
//             onClick={() => setErrorModalOpen(false)} 
//             color="primary" 
//             variant="contained"
//             autoFocus
//           >
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
//         {/* Product Selection Section */}
//         <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
//           <Typography variant="h5" gutterBottom>Product Selection</Typography>
//           <Divider sx={{ mb: 3 }} />
          
//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <FormControl fullWidth>
//                 <InputLabel>Select Product (SKU)</InputLabel>
//                 <Select
//                   value={formData.sku}
//                   onChange={(e) => handleProductChange(e.target.value)}
//                   label="Select Product (SKU)"
//                   required
//                 >
//                   {availableProducts.map((product) => (
//                     <MenuItem key={product.sku} value={product.sku}>
//                       {product.sku} - {product.product_id}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item xs={12} md={6}>
//               <TextField
//                 fullWidth
//                 label="Product ID"
//                 name="product_id"
//                 value={formData.product_id}
//                 onChange={handleChange}
//                 required
//                 disabled
//               />
//             </Grid>
//           </Grid>
//         </Paper>

//         {/* Pricing Section */}
//         <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
//           <Typography variant="h5" gutterBottom>Pricing</Typography>
//           <Divider sx={{ mb: 3 }} />
          
//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <TextField
//                 fullWidth
//                 label="MRP (₹)"
//                 type="number"
//                 value={formData.price.mrp}
//                 onChange={(e) => handleNestedChange("price.mrp", parseFloat(e.target.value))}
//                 required
//                 inputProps={{ min: 0, step: 0.01 }}
//                 error={fieldErrors.price?.mrp}
//                 helperText={fieldErrors.price?.mrp ? "MRP must be greater than 0" : ""}
//               />
//             </Grid>
//             <Grid item xs={12} md={6}>
//               <TextField
//                 fullWidth
//                 label="Selling Price (₹)"
//                 type="number"
//                 value={formData.price.selling_price}
//                 onChange={(e) => handleNestedChange("price.selling_price", parseFloat(e.target.value))}
//                 required
//                 inputProps={{ min: 0, step: 0.01 }}
//                 error={fieldErrors.price?.selling_price}
//                 helperText={fieldErrors.price?.selling_price ? "Selling price must be greater than 0" : ""}
//               />
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <TextField
//                 fullWidth
//                 label="HSN Code"
//                 name="hsn"
//                 value={formData.tax.hsn}
//                 onChange={handleChange}
//                 required
//                 error={fieldErrors.tax?.hsn}
//                 helperText={fieldErrors.tax?.hsn ? "HSN code is required" : ""}
//               />
//             </Grid>
//             <Grid item xs={12} md={6}>
//               <FormControl fullWidth error={fieldErrors.tax?.tax_code}>
//                 <InputLabel>Tax Code</InputLabel>
//                 <Select
//                   value={formData.tax.tax_code}
//                   onChange={(e) => handleNestedChange("tax.tax_code", e.target.value)}
//                   label="Tax Code"
//                   required
//                 >
//                   <MenuItem value="GST_0">GST 0%</MenuItem>
//                   <MenuItem value="GST_5">GST 5%</MenuItem>
//                   <MenuItem value="GST_12">GST 12%</MenuItem>
//                   <MenuItem value="GST_18">GST 18%</MenuItem>
//                   <MenuItem value="GST_28">GST 28%</MenuItem>
//                 </Select>
//                 {fieldErrors.tax?.tax_code && (
//                   <Typography variant="caption" color="error">Tax code is required</Typography>
//                 )}
//               </FormControl>
//             </Grid>
//           </Grid>
//         </Paper>
//  {/* Packages Section */}
//  <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//             <Typography variant="h5">Packages</Typography>
//             <Button variant="outlined" onClick={handleAddPackage}>Add Package</Button>
//           </Box>
//           <Divider sx={{ mb: 3 }} />
          
//           {formData.packages.map((pkg, index) => (
//             <Box key={index} sx={{ mb: 4, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
//                 <Typography variant="h6">Package {index + 1}</Typography>
//                 {formData.packages.length > 1 && (
//                   <Button 
//                     color="error" 
//                     onClick={() => handleRemovePackage(index)}
//                     size="small"
//                   >
//                     Remove
//                   </Button>
//                 )}
//               </Box>
              
//               <Grid container spacing={3}>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Package Name"
//                     value={pkg.name}
//                     onChange={(e) => handlePackageChange(index, "name", e.target.value)}
//                     required
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} md={4}>
//                   <TextField
//                     fullWidth
//                     label="Length (cm)"
//                     type="number"
//                     value={pkg.dimensions.length}
//                     onChange={(e) => handlePackageChange(index, {
//                       dimensions: {
//                         ...pkg.dimensions,
//                         length: parseFloat(e.target.value)
//                       }
//                     })}
//                     inputProps={{ min: 0, step: 0.1 }}
//                     required
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={4}>
//                   <TextField
//                     fullWidth
//                     label="Breadth (cm)"
//                     type="number"
//                     value={pkg.dimensions.breadth}
//                     onChange={(e) => handlePackageChange(index, {
//                       dimensions: {
//                         ...pkg.dimensions,
//                         breadth: parseFloat(e.target.value)
//                       }
//                     })}
//                     inputProps={{ min: 0, step: 0.1 }}
//                     required
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={4}>
//                   <TextField
//                     fullWidth
//                     label="Height (cm)"
//                     type="number"
//                     value={pkg.dimensions.height}
//                     onChange={(e) => handlePackageChange(index, {
//                       dimensions: {
//                         ...pkg.dimensions,
//                         height: parseFloat(e.target.value)
//                       }
//                     })}
//                     inputProps={{ min: 0, step: 0.1 }}
//                     required
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     label="Weight (kg)"
//                     type="number"
//                     value={pkg.weight}
//                     onChange={(e) => handlePackageChange(index, "weight", parseFloat(e.target.value))}
//                     inputProps={{ min: 0, step: 0.01 }}
//                     required
//                   />
//                 </Grid>
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     label="Description"
//                     value={pkg.description}
//                     onChange={(e) => handlePackageChange(index, "description", e.target.value)}
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} md={6}>
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={pkg.handling.fragile}
//                         onChange={(e) => handlePackageChange(index, {
//                           handling: {
//                             fragile: e.target.checked
//                           }
//                         })}
//                       />
//                     }
//                     label="Fragile Item"
//                   />
//                 </Grid>
                
//                 <Grid item xs={12} md={6}>
//                   <TextField
//                     fullWidth
//                     label="Notional Value Amount"
//                     type="number"
//                     value={pkg.notional_value.amount}
//                     onChange={(e) => handlePackageChange(index, {
//                       notional_value: {
//                         ...pkg.notional_value,
//                         amount: parseFloat(e.target.value)
//                       }
//                     })}
//                     inputProps={{ min: 0 }}
//                     required
//                   />
//                 </Grid>
//               </Grid>
//             </Box>
//           ))}
//         </Paper>

//         {/* Additional Information Section with Error Highlighting */}
//         <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
//           <Typography variant="h5" gutterBottom>Additional Information</Typography>
//           <Divider sx={{ mb: 3 }} />
          
//           <Grid container spacing={3}>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Manufacturer Details"
//                 value={formData.address_label.manufacturer_details[0]}
//                 onChange={(e) => handleNestedChange("address_label.manufacturer_details", [e.target.value])}
//                 required
//                 error={fieldErrors.address_label?.manufacturer_details}
//                 helperText={fieldErrors.address_label?.manufacturer_details ? "Manufacturer details are required" : ""}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Importer Details"
//                 value={formData.address_label.importer_details[0]}
//                 onChange={(e) => handleNestedChange("address_label.importer_details", [e.target.value])}
//                 error={fieldErrors.address_label?.importer_details}
//                 helperText={fieldErrors.address_label?.importer_details ? 
//                   "Only alphabets, numbers and certain special characters [@,&,%,#,$,^,*,.,',(,),-] are allowed" : ""}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Packer Details"
//                 value={formData.address_label.packer_details[0]}
//                 onChange={(e) => handleNestedChange("address_label.packer_details", [e.target.value])}
//                 required
//                 error={fieldErrors.address_label?.packer_details}
//                 helperText={fieldErrors.address_label?.packer_details ? "Packer details are required" : ""}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Country of Origin (ISO Code)"
//                 value={formData.address_label.countries_of_origin[0]}
//                 onChange={(e) => handleNestedChange("address_label.countries_of_origin", [e.target.value])}
//                 required
//                 error={fieldErrors.address_label?.countries_of_origin}
//                 helperText={fieldErrors.address_label?.countries_of_origin ? "Country of origin is required" : ""}
//               />
//             </Grid>
//             <Grid item xs={12}>
//             <LocalizationProvider dateAdapter={AdapterDayjs}>
      
//         <DatePicker label="Manufacturing Date" name="mfg_date" />
     
//     </LocalizationProvider>
//             </Grid>
//             <Grid item xs={12}>
//             <LocalizationProvider dateAdapter={AdapterDayjs}>
      
//         <DatePicker label="Self Life" name="shelf_life" />
     
//     </LocalizationProvider>
//             </Grid>
//           </Grid>
//         </Paper>

//         {/* Submit Section */}
//         <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             size="large"
//             disabled={formData.locations.length === 0 || submitLoading}
//             sx={{ minWidth: 150 }}
//           >
//             {submitLoading ? <CircularProgress size={24} /> : 'Create Listing'}
//           </Button>
//         </Box>
//       </Box>
//     </Container>
//   );
// };

// export default FlipkartListingForm;


import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  Box,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Paper
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { GetFlipkartListing, GetFlipkartSKUProduct } from "@/redux/slice/productSlice";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from "dayjs";

const FlipkartListingForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    sku: "",
    product_id: "",
    price: { mrp: 0, selling_price: 0, currency: "INR" },
    tax: { hsn: "", tax_code: "GST_0" },
    listing_status: "ACTIVE",
    shipping_fees: { local: 0, zonal: 0, national: 0, currency: "INR" },
    fulfillment_profile: "NON_FBF",
    fulfillment: {
      dispatch_sla: 1,
      shipping_provider: "FLIPKART",
      procurement_type: "REGULAR",
    },
    packages: [
      {
        name: "",
        dimensions: { length: 0, breadth: 0, height: 0 },
        weight: 0,
        description: "",
        handling: { fragile: false },
        notional_value: { amount: 100, unit: "PERCENTAGE" },
      },
    ],
    locations: [],
    address_label: {
      manufacturer_details: [""],
      importer_details: [""],
      packer_details: [""],
      countries_of_origin: ["IN"],
    },
    // dating_label: { mfg_date: dayjs(), shelf_life: dayjs().add(1, 'year') },
    // dating_label: {
    //   mfg_date: new Date().toISOString().split("T")[0], // Current date in YYYY-MM-DD format
    //   shelf_life: 0,
    // },
  });

  // Error and UI state
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [apiErrors, setApiErrors] = useState([]);
  const [successMsg, setSuccessMsg] = useState();
  const [fieldErrors, setFieldErrors] = useState({});
  const [availableProducts, setAvailableProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [initialFetchComplete, setInitialFetchComplete] = useState(false);

  // Redux state
  const dispatch = useDispatch();
  const accessToken = useSelector((state) => state?.user?.user?.user?.flipkart?.accessToken);
  const flipkartListing = useSelector(state => state?.product?.flipkartListing?.data?.listings);

  // Fetch product data
  const fetchProductData = useCallback(async () => {
    try {
      setLoading(true);
      setFieldErrors({});
      const listingPayload = { accessToken, status: "ACTIVE" };
      await dispatch(GetFlipkartListing(listingPayload));

      if (flipkartListing?.length > 0) {
        const products = await Promise.all(
          flipkartListing.map(async (listing) => {
            const skupayload = { accessToken, skuIds: listing.sku_id };
            const result = await dispatch(GetFlipkartSKUProduct(skupayload));
            const productData = Object.values(result?.payload?.data?.available || {})[0];
            return {
              sku: listing.sku_id,
              product_id: productData?.product_id || "",
              productData
            };
          })
        );
        setAvailableProducts(products);

        if (products.length > 0) {
          const firstProduct = products[0];
          setFormData(prev => ({
            ...prev,
            sku: firstProduct.sku,
            product_id: firstProduct.product_id,
            locations: firstProduct.productData?.locations || [],
            ...(firstProduct.productData?.price && { price: firstProduct.productData.price }),
            ...(firstProduct.productData?.tax && { tax: firstProduct.productData.tax })
          }));
        }
      }
    } catch (error) {
      console.error("Error fetching product data:", error);
      setApiErrors([{ description: "Failed to fetch product data. Please try again." }]);
      setErrorModalOpen(true);
    } finally {
      setLoading(false);
      setInitialFetchComplete(true);
    }
  }, [accessToken, dispatch, flipkartListing]);

  useEffect(() => {
    if (accessToken && !initialFetchComplete) {
      fetchProductData();
    }
  }, [accessToken, initialFetchComplete, fetchProductData]);

    const handleLocationChange = (index, field, value) => {
    setFormData(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      updated.locations[index][field] = value;
      return updated;
    });
  };
  const handleProductChange = (selectedSku) => {
    const selectedProduct = availableProducts.find(p => p.sku === selectedSku);
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        sku: selectedProduct.sku,
        product_id: selectedProduct.product_id,
        locations: selectedProduct.productData?.locations || [],
        ...(selectedProduct.productData?.price && { price: selectedProduct.productData.price }),
        ...(selectedProduct.productData?.tax && { tax: selectedProduct.productData.tax })
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  const handleNestedChange = (path, value) => {
    const keys = path.split('.');
    setFormData(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return updated;
    });
    const fieldName = keys.join('.');
    if (fieldErrors[fieldName]) {
      setFieldErrors(prev => ({ ...prev, [fieldName]: false }));
    }
  };
  const handlePackageChange = (index, field, value) => {
    setFormData(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      if (typeof field === 'object') {
        updated.packages[index] = { ...updated.packages[index], ...field };
      } else {
        updated.packages[index][field] = value;
      }
      return updated;
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setApiErrors([]);
    setFieldErrors({});

    try {
      const validationErrors = validateFormData(formData);
      if (validationErrors.length > 0) {
        const newFieldErrors = {};
        validationErrors.forEach(err => {
          const fieldMatch = err.description.match(/Package \d+: (.+)/);
          if (fieldMatch) {
            const field = fieldMatch[1].toLowerCase().replace(' ', '_');
            newFieldErrors[`packages.${field}`] = true;
          } else {
            const field = err.description.split(' ')[0].toLowerCase();
            newFieldErrors[field] = true;
          }
        });
        setFieldErrors(newFieldErrors);
        setApiErrors(validationErrors);
        setErrorModalOpen(true);
        return;
      }

      // const mfgDateTimestamp = Math.floor(new Date(formData.dating_label.mfg_date).getTime() / 1000);
      // const expiryDate = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0];

      const payload = {
        accessToken,
        listings: {
          [formData.sku]: {
            product_id: formData.product_id,
            price: formData.price,
            tax: formData.tax,
            listing_status: formData.listing_status,
            shipping_fees: formData.shipping_fees,
            fulfillment_profile: formData.fulfillment_profile,
            fulfillment: formData.fulfillment,
            packages: formData.packages,
            locations: formData.locations,
            address_label: formData.address_label,
            // dating_label: {
            //   mfg_date: mfgDateTimestamp,
            //   shelf_life:formData?.dating_label?.shelf_life ,
            //   expiry_date:1744243200000,
            // },
          }
        }
      };

      const response = await axios.post(
        "https://admin.naturalganic.com/api/flipkart/inventory-management/createListings",
        payload,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data?.success === false || response.data?.status === "FAILURE") {
        const errors = response.data?.errors || [{ description: "Failed to create listing" }];
        const newFieldErrors = {};

        errors.forEach(error => {
          if (error.description.includes("importer_details")) {
            newFieldErrors["address_label.importer_details"] = true;
          } else if (error.description.includes("expiry date")) {
            newFieldErrors["dating_label.shelf_life"] = true;
          } else if (error.description.includes("notional value")) {
            newFieldErrors["packages.notional_value"] = true;
          }
        });

        setApiErrors(errors);
        setFieldErrors(newFieldErrors);
        setErrorModalOpen(true);
      } else {
        setSuccessMsg( {
          hsn:Object.keys(response?.data?.data)[0],success:true,description: `Listing created successfully!` 
        });
        setSuccessModalOpen(true);
      }
    } catch (err) {
      console.error("Error creating listing:", err);
      const errors = err.response?.data?.error?.errors || [{ description: "Failed to create listing" }];
      setApiErrors(errors);
      setErrorModalOpen(true);
    } finally {
      setSubmitLoading(false);
    }
  };

  const validateFormData = (data) => {
    const errors = [];
    if (!data.sku) errors.push({ description: "SKU is required" });
    if (!data.product_id) errors.push({ description: "Product ID is required" });
    if (data.price.mrp <= 0) errors.push({ description: "MRP must be greater than 0" });
    if (data.price.selling_price <= 0) errors.push({ description: "Selling price must be greater than 0" });
    if (!data.tax.hsn) errors.push({ description: "HSN code is required" });
    if (!data.tax.tax_code) errors.push({ description: "Tax code is required" });
    if (data.locations.length === 0) errors.push({ description: "At least one location is required" });
    if (!data.address_label.manufacturer_details[0]) errors.push({ description: "Manufacturer details are required" });
    if (!data.address_label.packer_details[0]) errors.push({ description: "Packer details are required" });
    if (!data.address_label.countries_of_origin[0]) errors.push({ description: "Country of origin is required" });

    data.packages.forEach((pkg, index) => {
      if (!pkg.name) errors.push({ description: `Package ${index + 1}: Name is required` });
      if (pkg.dimensions.length <= 0) errors.push({ description: `Package ${index + 1}: Length must be greater than 0` });
      if (pkg.dimensions.breadth <= 0) errors.push({ description: `Package ${index + 1}: Breadth must be greater than 0` });
      if (pkg.dimensions.height <= 0) errors.push({ description: `Package ${index + 1}: Height must be greater than 0` });
      if (pkg.weight <= 0) errors.push({ description: `Package ${index + 1}: Weight must be greater than 0` });
    });

    return errors;
  };

  if (loading && !initialFetchComplete) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress size={60} />
      </Container>
    );
  }
  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom sx={{ mt: 3 }}>
        Flipkart Product Listing
      </Typography>

      {/* Error Modal */}
      {successMsg?.success ?
      <Dialog
      open={successModalOpen}
      onClose={() => setSuccessModalOpen(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="md"
      fullWidth
    >
      <DialogTitle id="alert-dialog-title">{"Listing Completed"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description" component="div">
         
          
              <Typography variant="body1" color="black">
                {successMsg.description}
              </Typography>
              <h1>For HSN</h1>
              <Typography variant="body1" color="green">
                {successMsg.hsn}
              </Typography>
           
         
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => setSuccessModalOpen(false)}
          color="primary"
          variant="contained"
          autoFocus
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>:
    <Dialog
    open={errorModalOpen}
    onClose={() => setErrorModalOpen(false)}
    aria-labelledby="alert-dialog-title"
    aria-describedby="alert-dialog-description"
    maxWidth="md"
    fullWidth
  >
    <DialogTitle id="alert-dialog-title">{"Error Submitting Form"}</DialogTitle>
    <DialogContent>
      <DialogContentText id="alert-dialog-description" component="div">
       
        {apiErrors.map((error, index) => (
          <Box key={index} sx={{
            mb: 2,
            p: 1,
            backgroundColor: '#fff8f8',
            borderLeft: '4px solid #ff4444'
          }}>
            <Typography variant="body1" color="error">
              <strong>Error {index + 1}:</strong> {error.description}
            </Typography>
          </Box>
        ))}
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button
        onClick={() => setErrorModalOpen(false)}
        color="primary"
        variant="contained"
        autoFocus
      >
        Close
      </Button>
    </DialogActions>
  </Dialog>
    }
      

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        {/* Product Selection Section */}
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h5" gutterBottom>Product Selection</Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Select Product (SKU)</InputLabel>
                <Select
                  value={formData.sku}
                  onChange={(e) => handleProductChange(e.target.value)}
                  label="Select Product (SKU)"
                  required
                >
                  {availableProducts.map((product) => (
                    <MenuItem key={product.sku} value={product.sku}>
                      {product.sku} - {product.product_id}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product ID"
                name="product_id"
                value={formData.product_id}
                onChange={handleChange}
                required
                disabled
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Pricing Section */}
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h5" gutterBottom>Pricing</Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="MRP (₹)"
                type="number"
                value={formData.price.mrp}
                onChange={(e) => handleNestedChange("price.mrp", parseFloat(e.target.value))}
                required
                inputProps={{ min: 0, step: 0.01 }}
                error={fieldErrors.price?.mrp}
                helperText={fieldErrors.price?.mrp ? "MRP must be greater than 0" : ""}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Selling Price (₹)"
                type="number"
                value={formData.price.selling_price}
                onChange={(e) => handleNestedChange("price.selling_price", parseFloat(e.target.value))}
                required
                inputProps={{ min: 0, step: 0.01 }}
                error={fieldErrors.price?.selling_price}
                helperText={fieldErrors.price?.selling_price ? "Selling price must be greater than 0" : ""}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="HSN Code"
                name="hsn"
                value={formData.tax.hsn}
                onChange={handleChange}
                required
                error={fieldErrors.tax?.hsn}
                helperText={fieldErrors.tax?.hsn ? "HSN code is required" : ""}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth error={fieldErrors.tax?.tax_code}>
                <InputLabel>Tax Code</InputLabel>
                <Select
                  value={formData.tax.tax_code}
                  onChange={(e) => handleNestedChange("tax.tax_code", e.target.value)}
                  label="Tax Code"
                  required
                >
                  <MenuItem value="GST_0">GST 0%</MenuItem>
                  <MenuItem value="GST_5">GST 5%</MenuItem>
                  <MenuItem value="GST_12">GST 12%</MenuItem>
                  <MenuItem value="GST_18">GST 18%</MenuItem>
                  <MenuItem value="GST_28">GST 28%</MenuItem>
                  <MenuItem value="GST_APPAREL">GST APPAREL</MenuItem>
                </Select>
                {fieldErrors.tax?.tax_code && (
                  <Typography variant="caption" color="error">Tax code is required</Typography>
                )}
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Packages Section */}
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5">Packages</Typography>
            <Button variant="outlined" onClick={() => handleAddPackage()}>Add Package</Button>
          </Box>
          <Divider sx={{ mb: 3 }} />
          {formData.packages.map((pkg, index) => (
            <Box key={index} sx={{ mb: 4, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Package {index + 1}</Typography>
                {formData.packages.length > 1 && (
                  <Button
                    color="error"
                    onClick={() => handleRemovePackage(index)}
                    size="small"
                  >
                    Remove
                  </Button>
                )}
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Package Name"
                    value={pkg.name}
                    onChange={(e) => handlePackageChange(index, "name", e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Length (cm)"
                    type="number"
                    value={pkg.dimensions.length}
                    onChange={(e) => handlePackageChange(index, {
                      dimensions: {
                        ...pkg.dimensions,
                        length: parseFloat(e.target.value)
                      }
                    })}
                    inputProps={{ min: 0, step: 0.1 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Breadth (cm)"
                    type="number"
                    value={pkg.dimensions.breadth}
                    onChange={(e) => handlePackageChange(index, {
                      dimensions: {
                        ...pkg.dimensions,
                        breadth: parseFloat(e.target.value)
                      }
                    })}
                    inputProps={{ min: 0, step: 0.1 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Height (cm)"
                    type="number"
                    value={pkg.dimensions.height}
                    onChange={(e) => handlePackageChange(index, {
                      dimensions: {
                        ...pkg.dimensions,
                        height: parseFloat(e.target.value)
                      }
                    })}
                    inputProps={{ min: 0, step: 0.1 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Weight (kg)"
                    type="number"
                    value={pkg.weight}
                    onChange={(e) => handlePackageChange(index, "weight", parseFloat(e.target.value))}
                    inputProps={{ min: 0, step: 0.01 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Description"
                    value={pkg.description}
                    onChange={(e) => handlePackageChange(index, "description", e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={pkg.handling.fragile}
                        onChange={(e) => handlePackageChange(index, {
                          handling: {
                            fragile: e.target.checked
                          }
                        })}
                      />
                    }
                    label="Fragile Item"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Notional Value Amount"
                    type="number"
                    value={pkg.notional_value.amount}
                    onChange={(e) => handlePackageChange(index, {
                      notional_value: {
                        ...pkg.notional_value,
                        amount: parseFloat(e.target.value)
                      }
                    })}
                    inputProps={{ min: 0 }}
                    required
                  />
                </Grid>
              </Grid>
            </Box>
          ))}
        </Paper>

        {/* Additional Information Section */}
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h5" gutterBottom>Additional Information</Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
          
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Manufacturer Details"
                value={formData.address_label.manufacturer_details[0]}
                onChange={(e) => handleNestedChange("address_label.manufacturer_details", [e.target.value])}
                required
                error={fieldErrors.address_label?.manufacturer_details}
                helperText={fieldErrors.address_label?.manufacturer_details ? "Manufacturer details are required" : ""}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Importer Details"
                value={formData.address_label.importer_details[0]}
                onChange={(e) => handleNestedChange("address_label.importer_details", [e.target.value])}
                error={fieldErrors.address_label?.importer_details}
                helperText={fieldErrors.address_label?.importer_details ?
                  "Only alphabets, numbers and certain special characters [@,&,%,#,$,^,*,.,',(,),-] are allowed" : ""}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Packer Details"
                value={formData.address_label.packer_details[0]}
                onChange={(e) => handleNestedChange("address_label.packer_details", [e.target.value])}
                required
                error={fieldErrors.address_label?.packer_details}
                helperText={fieldErrors.address_label?.packer_details ? "Packer details are required" : ""}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Country of Origin (ISO Code)"
                value={formData.address_label.countries_of_origin[0]}
                onChange={(e) => handleNestedChange("address_label.countries_of_origin", [e.target.value])}
                required
                error={fieldErrors.address_label?.countries_of_origin}
                helperText={fieldErrors.address_label?.countries_of_origin ? "Country of origin is required" : ""}
              />
            </Grid>
            {/* <Grid item xs={12}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Manufacturing Date"
                  value={formData.dating_label.mfg_date}
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      handleNestedChange("dating_label.mfg_date", date); // Store Day.js object
                    }
                  }}
                  required
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Shelf Life"
                  value={formData.dating_label.shelf_life}
                  // onChange={(date) => handleNestedChange("dating_label.shelf_life", date.toISOString().split("T")[0])}
                  
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      handleNestedChange("dating_label.shelf_life", date); // Store Day.js object
                    }
                  }}
                  // required
                  required
                />
              </LocalizationProvider>
            </Grid> */}

{/* <Grid item xs={12}>
  <TextField
    fullWidth
    label="Manufacturing Date"
    type="date"
    value={formData.dating_label.mfg_date}
    onChange={(e) => handleNestedChange("dating_label.mfg_date", e.target.value)}
    InputLabelProps={{
      shrink: true, // Ensures the label doesn't overlap with the input
    }}
    required
  />
</Grid>
<Grid item xs={12}>
  <TextField
    fullWidth
    label="Shelf Life"
    type="number"
    value={formData.dating_label.shelf_life}
    onChange={(e) => handleNestedChange("dating_label.shelf_life", [e.target.value])}
    InputLabelProps={{
      shrink: true, // Ensures the label doesn't overlap with the input
    }}
    required
  />
</Grid> */}
          </Grid>
        </Paper>

 {/* Locations */}
 {formData.locations.map((location, index) => (
          <Grid container spacing={3} key={index}>
            <Grid item xs={12}>
              <Typography variant="h6">Location {index + 1}</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Location ID"
                value={location.id}
                onChange={(e) =>
                  handleLocationChange(index, "id", e.target.value)
                }
                required
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Location Status</InputLabel>
                <Select
                  value={location.status}
                  onChange={(e) =>
                    handleLocationChange(index, "status", e.target.value)
                  }
                  label="Location Status"
                >
                  <MenuItem value="ENABLED">Enabled</MenuItem>
                  <MenuItem value="DISABLED">Disabled</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Inventory"
                type="number"
                value={location.inventory}
                onChange={(e) =>
                  handleLocationChange(index, "inventory", parseInt(e.target.value))
                }
                required
              />
            </Grid>
          </Grid>
        ))}

        {/* Submit Section */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            // disabled={formData.locations.length === 0 || submitLoading}
            sx={{ minWidth: 150 }}
          >
            {submitLoading ? <CircularProgress size={24} /> : 'Create Listing'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default FlipkartListingForm;