// import React from 'react';
// import { Box, Typography, Paper, Grid } from '@mui/material';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
// import { motion } from 'framer-motion';

// // Mock data for analytics (replace with actual API data)
// const analyticsData = [
//   { platform: 'Flipkart', totalOrders: 1200, shipped: 800, canceled: 100, delivered: 1100 },
//   { platform: 'Amazon', totalOrders: 1500, shipped: 1000, canceled: 200, delivered: 1300 },
//   { platform: 'Myntra', totalOrders: 800, shipped: 600, canceled: 50, delivered: 750 },
//   { platform: 'Meesho', totalOrders: 500, shipped: 400, canceled: 30, delivered: 470 },
// ];

// // Animation variants for Framer Motion
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
// };

// const itemVariants = {
//   hidden: { y: 20, opacity: 0 },
//   visible: { y: 0, opacity: 1 },
// };

// const AnalyticsDashboard = () => {
//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>
//         Seller Analytics Dashboard
//       </Typography>

//       <motion.div variants={containerVariants} initial="hidden" animate="visible">
//         <Grid container spacing={3}>
//           {/* Total Orders Card */}
//           <Grid item xs={12} md={6} lg={3}>
//             <motion.div variants={itemVariants}>
//               <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                 <Typography variant="h6">Total Orders</Typography>
//                 <Typography variant="h4" color="primary">
//                   {analyticsData.reduce((acc, curr) => acc + curr.totalOrders, 0)}
//                 </Typography>
//               </Paper>
//             </motion.div>
//           </Grid>

//           {/* Shipped Orders Card */}
//           <Grid item xs={12} md={6} lg={3}>
//             <motion.div variants={itemVariants}>
//               <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                 <Typography variant="h6">Shipped Orders</Typography>
//                 <Typography variant="h4" color="success.main">
//                   {analyticsData.reduce((acc, curr) => acc + curr.shipped, 0)}
//                 </Typography>
//               </Paper>
//             </motion.div>
//           </Grid>

//           {/* Canceled Orders Card */}
//           <Grid item xs={12} md={6} lg={3}>
//             <motion.div variants={itemVariants}>
//               <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                 <Typography variant="h6">Canceled Orders</Typography>
//                 <Typography variant="h4" color="error.main">
//                   {analyticsData.reduce((acc, curr) => acc + curr.canceled, 0)}
//                 </Typography>
//               </Paper>
//             </motion.div>
//           </Grid>

//           {/* Delivered Orders Card */}
//           <Grid item xs={12} md={6} lg={3}>
//             <motion.div variants={itemVariants}>
//               <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                 <Typography variant="h6">Delivered Orders</Typography>
//                 <Typography variant="h4" color="info.main">
//                   {analyticsData.reduce((acc, curr) => acc + curr.delivered, 0)}
//                 </Typography>
//               </Paper>
//             </motion.div>
//           </Grid>
//         </Grid>
//       </motion.div>

//       {/* Bar Chart for Platform-wise Orders */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           Platform-wise Orders
//         </Typography>
//         <Paper elevation={3} sx={{ p: 2 }}>
//           <ResponsiveContainer width="100%" height={400}>
//             <BarChart data={analyticsData}>
//               <XAxis dataKey="platform" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey="totalOrders" fill="#8884d8" name="Total Orders" />
//               <Bar dataKey="shipped" fill="#82ca9d" name="Shipped Orders" />
//               <Bar dataKey="canceled" fill="#ff4040" name="Canceled Orders" />
//               <Bar dataKey="delivered" fill="#0088FE" name="Delivered Orders" />
//             </BarChart>
//           </ResponsiveContainer>
//         </Paper>
//       </Box>

//       {/* Percentage Metrics */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           Order Metrics (Percentage)
//         </Typography>
//         <Grid container spacing={3}>
//           {analyticsData.map((platform) => (
//             <Grid item xs={12} md={6} key={platform.platform}>
//               <motion.div variants={itemVariants}>
//                 <Paper elevation={3} sx={{ p: 2 }}>
//                   <Typography variant="h6">{platform.platform}</Typography>
//                   <Typography>
//                     Shipped: {((platform.shipped / platform.totalOrders) * 100).toFixed(2)}%
//                   </Typography>
//                   <Typography>
//                     Canceled: {((platform.canceled / platform.totalOrders) * 100).toFixed(2)}%
//                   </Typography>
//                   <Typography>
//                     Delivered: {((platform.delivered / platform.totalOrders) * 100).toFixed(2)}%
//                   </Typography>
//                 </Paper>
//               </motion.div>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Box>
//   );
// };

// export default AnalyticsDashboard;

// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Paper,
//   Grid,
//   TextField,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Switch,
//   Skeleton,
// } from '@mui/material';
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
// } from 'recharts';
// import { motion } from 'framer-motion';

// // Mock data for analytics (replace with actual API data)
// const analyticsData = [
//   { platform: 'Flipkart', totalOrders: 1200, shipped: 800, canceled: 100, delivered: 1100 },
//   { platform: 'Amazon', totalOrders: 1500, shipped: 1000, canceled: 200, delivered: 1300 },
//   { platform: 'Myntra', totalOrders: 800, shipped: 600, canceled: 50, delivered: 750 },
//   { platform: 'Meesho', totalOrders: 500, shipped: 400, canceled: 30, delivered: 470 },
// ];

// const monthlyTrendsData = [
//   { month: 'Jan', orders: 400 },
//   { month: 'Feb', orders: 600 },
//   { month: 'Mar', orders: 800 },
//   { month: 'Apr', orders: 1200 },
//   { month: 'May', orders: 1000 },
//   { month: 'Jun', orders: 1500 },
// ];

// // Animation variants for Framer Motion
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
// };

// const itemVariants = {
//   hidden: { y: 20, opacity: 0 },
//   visible: { y: 0, opacity: 1 },
// };

// const AnalyticsDashboard = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   const [selectedPlatform, setSelectedPlatform] = useState('All');
//   const [loading, setLoading] = useState(false); // Simulate loading state

//   const handlePlatformChange = (event) => {
//     setSelectedPlatform(event.target.value);
//   };

//   const filteredData = selectedPlatform === 'All'
//     ? analyticsData
//     : analyticsData.filter((data) => data.platform === selectedPlatform);

//   const pieChartData = filteredData.map((data) => ({
//     name: data.platform,
//     value: data.totalOrders,
//   }));

//   const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

//   return (
//     <Box sx={{ p: 3, backgroundColor: darkMode ? '#121212' : '#f5f5f5', minHeight: '100vh' }}>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//         <Typography variant="h4" gutterBottom>
//           Seller Analytics Dashboard
//         </Typography>
//         <Box>
//           <Typography component="span">Dark Mode</Typography>
//           <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
//         </Box>
//       </Box>

//       {/* Search and Filter Options */}
//       <Box sx={{ mb: 3 }}>
//         <FormControl sx={{ minWidth: 200, mr: 2 }} size='small'>
//           <InputLabel>Platform</InputLabel>
//           <Select value={selectedPlatform} onChange={handlePlatformChange} label="Platform">
//             <MenuItem value="All">All Platforms</MenuItem>
//             {analyticsData.map((platform) => (
//               <MenuItem key={platform.platform} value={platform.platform}>
//                 {platform.platform}
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//         <TextField
//           label="Search"
//           variant="outlined"
//           size="small"
//           sx={{ minWidth: 200 }}
//         />
//       </Box>

//       {loading ? (
//         <Skeleton variant="rectangular" height={400} />
//       ) : (
//         <motion.div variants={containerVariants} initial="hidden" animate="visible">
//           <Grid container spacing={3}>
//             {/* Total Orders Card */}
//             <Grid item xs={12} md={6} lg={3}>
//               <motion.div variants={itemVariants}>
//                 <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                   <Typography variant="h6">Total Orders</Typography>
//                   <Typography variant="h4" color="primary">
//                     {filteredData.reduce((acc, curr) => acc + curr.totalOrders, 0)}
//                   </Typography>
//                 </Paper>
//               </motion.div>
//             </Grid>

//             {/* Shipped Orders Card */}
//             <Grid item xs={12} md={6} lg={3}>
//               <motion.div variants={itemVariants}>
//                 <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                   <Typography variant="h6">Shipped Orders</Typography>
//                   <Typography variant="h4" color="success.main">
//                     {filteredData.reduce((acc, curr) => acc + curr.shipped, 0)}
//                   </Typography>
//                 </Paper>
//               </motion.div>
//             </Grid>

//             {/* Canceled Orders Card */}
//             <Grid item xs={12} md={6} lg={3}>
//               <motion.div variants={itemVariants}>
//                 <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                   <Typography variant="h6">Canceled Orders</Typography>
//                   <Typography variant="h4" color="error.main">
//                     {filteredData.reduce((acc, curr) => acc + curr.canceled, 0)}
//                   </Typography>
//                 </Paper>
//               </motion.div>
//             </Grid>

//             {/* Delivered Orders Card */}
//             <Grid item xs={12} md={6} lg={3}>
//               <motion.div variants={itemVariants}>
//                 <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
//                   <Typography variant="h6">Delivered Orders</Typography>
//                   <Typography variant="h4" color="info.main">
//                     {filteredData.reduce((acc, curr) => acc + curr.delivered, 0)}
//                   </Typography>
//                 </Paper>
//               </motion.div>
//             </Grid>
//           </Grid>
//         </motion.div>
//       )}

//       {/* Bar Chart for Platform-wise Orders */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           Platform-wise Orders
//         </Typography>
//         <Paper elevation={3} sx={{ p: 2 }}>
//           <ResponsiveContainer width="100%" height={400}>
//             <BarChart data={filteredData}>
//               <XAxis dataKey="platform" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey="totalOrders" fill="#8884d8" name="Total Orders" />
//               <Bar dataKey="shipped" fill="#82ca9d" name="Shipped Orders" />
//               <Bar dataKey="canceled" fill="#ff4040" name="Canceled Orders" />
//               <Bar dataKey="delivered" fill="#0088FE" name="Delivered Orders" />
//             </BarChart>
//           </ResponsiveContainer>
//         </Paper>
//       </Box>

//       {/* Pie Chart for Order Distribution */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           Order Distribution
//         </Typography>
//         <Paper elevation={3} sx={{ p: 2 }}>
//           <ResponsiveContainer width="100%" height={400}>
//             <PieChart>
//               <Pie
//                 data={pieChartData}
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={150}
//                 fill="#8884d8"
//                 dataKey="value"
//                 label
//               >
//                 {pieChartData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         </Paper>
//       </Box>

//       {/* Line Chart for Monthly Trends */}
//       <Box sx={{ mt: 4 }}>
//         <Typography variant="h5" gutterBottom>
//           Monthly Order Trends
//         </Typography>
//         <Paper elevation={3} sx={{ p: 2 }}>
//           <ResponsiveContainer width="100%" height={400}>
//             <LineChart data={monthlyTrendsData}>
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Line type="monotone" dataKey="orders" stroke="#8884d8" strokeWidth={2} />
//             </LineChart>
//           </ResponsiveContainer>
//         </Paper>
//       </Box>
//     </Box>
//   );
// };

// export default AnalyticsDashboard;

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Switch,
  Skeleton,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { loadUser } from '@/redux/slice/userSlice';
import { GetFlipkartDashboardAnalytics, GetFlipkartListing } from '@/redux/slice/productSlice';
// import { loadUser, GetFlipkartListing, GetFlipkartDashboardAnalytics } from './actions'; // Update with your actions

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const AnalyticsDashboard = () => {
  const dispatch = useDispatch();
  const { orders, isLoading: orderLoading } = useSelector((state) => state.orders);
  const { product, isLoading: productLoading, error } = useSelector((state) => state.product);
  const user = useSelector((state) => state?.user?.user?.user);
  const flipkartListing = useSelector((state) => state?.product?.flipkartListing?.data?.listings);
  const dashboardAnalytics = useSelector((state) => state?.product?.dashboardAnalytics);

  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [loading, setLoading] = useState(false);

  const totalFlipkartListing = flipkartListing?.length || 0;
  const totalProducts = (product?.numberOfResults || 0) + totalFlipkartListing;

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      if (user?.flipkart) {
        const payload = {
          accessToken: user?.flipkart?.accessToken,
          status: 'ACTIVE',
        };
        dispatch(GetFlipkartListing(payload));

        const analyticalPayload = {
          accessToken: user?.flipkart?.accessToken,
        };
        dispatch(GetFlipkartDashboardAnalytics(analyticalPayload));
      }
      // Add similar logic for other platforms (Amazon, Myntra, Meesho)
    }
  }, [user, dispatch]);

  // Filter data based on linked platforms
  const linkedPlatforms = [];
  if (user?.flipkart) linkedPlatforms.push('Flipkart');
  if (user?.amazon) linkedPlatforms.push('Amazon');
  if (user?.myntra) linkedPlatforms.push('Myntra');
  if (user?.meesho) linkedPlatforms.push('Meesho');

  const filteredData = dashboardAnalytics?.length > 0 ? dashboardAnalytics?.filter((data) => linkedPlatforms.includes(data.platform)) : [];

  const pieChartData = filteredData.map((data) => ({
    name: data.platform,
    value: data?.value.totalOrders,
  }));


// const pieChartData=[
//     {name:"Flipkart",value:1000},
//     {name:"Amazon",value:2000},
// ]
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <Box sx={{ p: 3, backgroundColor:'#f5f5f5', minHeight: '100vh' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Seller Analytics Dashboard
        </Typography>
      </Box>

      {/* Search and Filter Options */}
      <Box sx={{ mb: 3 }}>
        <FormControl sx={{ minWidth: 200, mr: 2 }} size="small">
          <InputLabel>Platform</InputLabel>
          <Select value={selectedPlatform} onChange={(e) => setSelectedPlatform(e.target.value)} label="Platform">
            <MenuItem value="All">All Platforms</MenuItem>
            {linkedPlatforms.map((platform) => (
              <MenuItem key={platform} value={platform}>
                {platform}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="Search" variant="outlined" size="small" sx={{ minWidth: 200 }} />
      </Box>

      {loading ? (
        <Skeleton variant="rectangular" height={400} />
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <Grid container spacing={3}>
            {/* Total Orders Card */}
            <Grid item xs={12} md={6} lg={3}>
              <motion.div variants={itemVariants}>
                <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6">Total Orders</Typography>
                  <Typography variant="h4" color="primary">
                    {filteredData.reduce((acc, curr) => acc + curr.value.totalOrders, 0) || 0}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>

            {/* Shipped Orders Card */}
            <Grid item xs={12} md={6} lg={3}>
              <motion.div variants={itemVariants}>
                <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6">Shipped Orders</Typography>
                  <Typography variant="h4" color="success.main">
                    {filteredData.reduce((acc, curr) => acc + curr.value.shipped, 0) || 0}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>

            {/* Canceled Orders Card */}
            <Grid item xs={12} md={6} lg={3}>
              <motion.div variants={itemVariants}>
                <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6">Canceled Orders</Typography>
                  <Typography variant="h4" color="error.main">
                    {filteredData.reduce((acc, curr) => acc + curr.value.canceled, 0) || 0}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>

            {/* Delivered Orders Card */}
            <Grid item xs={12} md={6} lg={3}>
              <motion.div variants={itemVariants}>
                <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6">Delivered Orders</Typography>
                  <Typography variant="h4" color="info.main">
                    {filteredData.reduce((acc, curr) => acc + curr.value.delivered, 0) || 0}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      )}

      {/* Bar Chart for Platform-wise Orders */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Platform-wise Orders
        </Typography>
        <Paper elevation={3} sx={{ p: 2 }}>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={filteredData}>
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value.totalOrders" fill="#8884d8" name="Total Orders" />
              <Bar dataKey="value.shipped" fill="#82ca9d" name="Shipped Orders" />
              <Bar dataKey="value.canceled" fill="#ff4040" name="Canceled Orders" />
              <Bar dataKey="value.delivered" fill="#0088FE" name="Delivered Orders" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Box>

      {/* Pie Chart for Order Distribution */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Order Distribution
        </Typography>
        <Paper elevation={3} sx={{ p: 2 }}>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                outerRadius={150}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    </Box>
  );
};

export default AnalyticsDashboard;