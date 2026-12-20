"use client"

import * as React from "react"
import Head from "next/head"
import Container from "@mui/material/Container"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Grid from "@mui/material/Grid"
import Paper from "@mui/material/Paper"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardMedia from "@mui/material/CardMedia"
import Chip from "@mui/material/Chip"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemText from "@mui/material/ListItemText"
import Divider from "@mui/material/Divider"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import SearchIcon from "@mui/icons-material/Search"
import InputAdornment from "@mui/material/InputAdornment"
import Link from "next/link"
import Signup from "@/components/home/Signup/Signup"
import CustomButton from "@/baseComponents/CustomButton/CustomButton"

export default function BlogPage() {
  const [tabValue, setTabValue] = React.useState(0)

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue)
  }

  const blogPosts = [
    {
      id: 1,
      title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
      author: "Alec Whitten",
      date: "1 Jan 2023",
      image: "/placeholder.svg?height=250&width=400",
      description:
        "Learn how to leverage multiple platforms to increase your reach and grow your sales exponentially using Unibaza",
      tags: ["Leadership", "Management"],
      slug: "5-ways-to-boost-ecommerce-sales",
    },
    {
      id: 2,
      title: "How to Link Your Meesho and Myntra Accounts on Unibazar",
      author: "Demi Wilkinson",
      date: "1 Jan 2023",
      image: "/placeholder.svg?height=250&width=400",
      description:
        "Follow our easy steps to seamlessly connect your e-commerce platforms to Unibazar and manage everything from one place",
      tags: ["Product", "Research", "Frameworks"],
      slug: "link-meesho-myntra-accounts",
    },
    {
      id: 3,
      title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
      author: "Alec Whitten",
      date: "1 Jan 2023",
      image: "/placeholder.svg?height=250&width=400",
      description:
        "Learn how to leverage multiple platforms to increase your reach and grow your sales exponentially using Unibaza",
      tags: ["Leadership", "Management"],
      slug: "5-ways-to-boost-ecommerce-sales-2",
    },
    {
      id: 4,
      title: "How to Link Your Meesho and Myntra Accounts on Unibazar",
      author: "Demi Wilkinson",
      date: "1 Jan 2023",
      image: "/placeholder.svg?height=250&width=400",
      description:
        "Follow our easy steps to seamlessly connect your e-commerce platforms to Unibazar and manage everything from one place",
      tags: ["Product", "Research", "Frameworks"],
      slug: "link-meesho-myntra-accounts-2",
    },
  ]

  const categories = [
    { name: "E-Commerce Tips", count: 12 },
    { name: "Recent blog", count: 5 },
    { name: "Popular blogs", count: 8 },
    { name: "Product Updates", count: 6 },
    { name: "Platform Guides", count: 4 },
    { name: "Seller Stories", count: 7 },
    { name: "Product Features", count: 9 },
    { name: "How-to-Guides", count: 11 },
  ]

  return (
    <>
      
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Head>
                <title>Blog | Unibazar</title>
                <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
              </Head>
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" sx={{ fontWeight: "bold", mb: 2 }}>
            STAY UPDATED WITH THE LATEST TRENDS AND TIPS IN E-COMMERCE
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Discover Insights, Best Practices, And Success Stories To Grow Your E-Commerce Business.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            mb: 4,
            "& .MuiTab-root": {
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: tabValue === 0 ? "bold" : "normal",
              color: tabValue === 0 ? "#009688" : "inherit",
              "&.Mui-selected": {
                color: "#009688",
              },
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#009688",
            },
          }}
        >
          <Tab label="E-Commerce Tips" />
          <Tab label="Platform Guides" />
          <Tab label="Seller Stories" />
          <Tab label="Product Features" />
        </Tabs>

        <Box sx={{ display: "flex", mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Specific Blog"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mr: 2 }}
          />
          
          <CustomButton 
            size="small"
            
            fullWidth={false}
            
          >
            Search
          </CustomButton>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Paper elevation={0} sx={{ p: 3, border: "1px solid #eee", borderRadius: "8px" }}>
              <Typography variant="h5" component="h2" sx={{ mb: 3, fontWeight: "bold" }}>
                Filter
              </Typography>

              <Typography variant="h6" component="h3" sx={{ mb: 2, color: "#009688" }}>
                Categories
              </Typography>

              <List>
                {categories.map((category, index) => (
                  <React.Fragment key={index}>
                    <ListItem
                      button
                      sx={{
                        py: 1,
                        color: category.name === "E-Commerce Tips" ? "#009688" : "inherit",
                        fontWeight: category.name === "E-Commerce Tips" ? "bold" : "normal",
                      }}
                    >
                      <ListItemText primary={category.name} />
                    </ListItem>
                    {index < categories.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12} md={9}>
            <Box sx={{ mb: 4, display: "flex", gap: 2 }}>
              <Link href="#" passHref>
                <Typography
                  component="span"
                  sx={{
                    color: "#009688",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  E-Commerce Tips
                </Typography>
              </Link>
              <Typography component="span" sx={{ color: "#666" }}>
                •
              </Typography>
              <Link href="#" passHref>
                <Typography
                  component="span"
                  sx={{
                    color: "#666",
                    textDecoration: "none",
                  }}
                >
                  Recent blog
                </Typography>
              </Link>
              <Typography component="span" sx={{ color: "#666" }}>
                •
              </Typography>
              <Link href="#" passHref>
                <Typography
                  component="span"
                  sx={{
                    color: "#666",
                    textDecoration: "none",
                  }}
                >
                  Popular blogs
                </Typography>
              </Link>
            </Box>

            <Grid container spacing={4}>
              {blogPosts.map((post, index) => (
                <Grid item xs={12} md={6} key={post.id}>
                  <Card
                    elevation={0}
                    sx={{
                      mb: 4,
                      border: "none",
                      borderRadius: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <CardMedia component="img" height="200" image={post.image} alt={post.title} />
                    <CardContent sx={{ p: 0, pt: 2 }}>
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          {post.author}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mx: 1 }}>
                          •
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {post.date}
                        </Typography>
                      </Box>

                      <Link href={`/blog/${post.slug}`} passHref>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                          <Typography
                            variant="h6"
                            component="h3"
                            sx={{
                              fontWeight: "bold",
                              color: "text.primary",
                              textDecoration: "none",
                              "&:hover": {
                                color: "#009688",
                              },
                            }}
                          >
                            {post.title}
                          </Typography>
                          <ArrowForwardIcon sx={{ color: "#009688" }} />
                        </Box>
                      </Link>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {post.description}
                      </Typography>

                      <Box sx={{ display: "flex", gap: 1 }}>
                        {post.tags.map((tag, i) => (
                          <Chip
                            key={i}
                            label={tag}
                            size="small"
                            sx={{
                              backgroundColor:
                                tag === "Product"
                                  ? "#e3f2fd"
                                  : tag === "Research"
                                    ? "#e8f5e9"
                                    : tag === "Frameworks"
                                      ? "#fff3e0"
                                      : tag === "Leadership"
                                        ? "#e8eaf6"
                                        : "#f3e5f5",
                              color:
                                tag === "Product"
                                  ? "#1976d2"
                                  : tag === "Research"
                                    ? "#388e3c"
                                    : tag === "Frameworks"
                                      ? "#f57c00"
                                      : tag === "Leadership"
                                        ? "#3949ab"
                                        : "#8e24aa",
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
      <Signup/>
    </>
  )
}

