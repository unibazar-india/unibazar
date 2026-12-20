"use client"

import Image from "next/image"
import { useState } from "react"
import Head from "next/head"
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  TextField,
  Box,
  Card,
  CardMedia,
  CardContent,
  Rating,
  IconButton,
  Paper,
  Stack,
  Link as MuiLink,
  Avatar,
  List,
  ListItem,
} from "@mui/material"
import {
  ChevronLeft,
  ChevronRight,
  PlayArrow,
  Twitter,
  Facebook,
  Instagram,
  LinkedIn,
  Check,
} from "@mui/icons-material"
import Signup from "@/components/home/Signup/Signup"
import CustomButton from "@/baseComponents/CustomButton/CustomButton"

export default function Home() {
  const [emailValue, setEmailValue] = useState("")

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Mehta",
      company: "Seller on Myntra",
      image: "/placeholder.svg?height=300&width=200",
      rating: 5,
      testimonial:
        "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
    },
    {
      id: 2,
      name: "Rajesh Mehta",
      company: "Seller on Myntra",
      image: "/placeholder.svg?height=300&width=200",
      rating: 5,
      testimonial:
        "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
    },
    {
      id: 3,
      name: "Rajesh Mehta",
      company: "Seller on Myntra",
      image: "/placeholder.svg?height=300&width=200",
      rating: 5,
      testimonial:
        "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
    },
  ]

  const videoTestimonial = {
    name: "Sophie Moore",
    company: "seller on ...",
    image: "/placeholder.svg?height=400&width=600",
    testimonial:
      "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
  }

  const bottomTestimonials = [
    {
      id: 1,
      name: "Rajesh Mehta",
      company: "seller on myntra",
      logo: "/myntra-logo.png",
      rating: 5,
      testimonial:
        "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
    },
    {
      id: 2,
      name: "Rajesh Mehta",
      company: "seller on myntra",
      logo: "/myntra-logo.png",
      rating: 5,
      testimonial:
        "Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my sales have grown by 50% in just three months!",
    },
  ]

  return (
    <Box sx={{ minHeight: "100vh" }}>
    <Head>
        <title>Testimonials | Unibazar</title>
        <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
      </Head>
      

      {/* Hero Section */}
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
          WHAT OUR USERS SAY!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
          Hear From Our Sellers Who've Transformed Their Businesses With Unibazar
        </Typography>

        {/* Email Subscription */}
        <Box sx={{ maxWidth: 500, mx: "auto", mb: 3 }}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              fullWidth
              placeholder="Enter your email"
              variant="outlined"
              size="small"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "50px",
                },
              }}
            />
            <CustomButton 
            size="small"
            fullWidth={false}
            
          >
            Subscribe
          </CustomButton>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mt: 1.5 }}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                bgcolor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1,
              }}
            >
              <Check className="bg-teal-700" sx={{ color: "white",  fontSize: 12 }} />
            </Box>
            <Typography variant="caption" color="text.secondary">
              It's 100% free and we will never send more than one email per month
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Customer Feedback Section */}
      <Container sx={{ py: 6 }}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
            Our Customer Feedback
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Hear from Our Satisfied Users
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {testimonials.map((testimonial) => (
            <Grid item xs={12} md={4} key={testimonial.id}>
              <Card>
                <CardMedia component="img" height="200" image={testimonial.image} alt={testimonial.name} />
                <CardContent>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {testimonial.testimonial}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {testimonial.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {testimonial.company}
                      </Typography>
                    </Box>
                    <Rating value={testimonial.rating} readOnly />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mb: 8 }}>
          <IconButton sx={{ border: "1px solid #e0e0e0", height:"30px", width:"30px" }}>
            <ChevronLeft fontSize="small" />
          </IconButton>
          <IconButton className="bg-teal-700 hover:bg-teal-800" sx={{height:"30px", width:"30px", color: "white" }}>
           2
          </IconButton>
        </Box>

        {/* Video Testimonial */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" component="h2" fontWeight="bold" textAlign="center" sx={{ mb: 5 }}>
            Don't take our word for it
          </Typography>

          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ position: "relative", borderRadius: 2, overflow: "hidden" }}>
                <Image
                  src={videoTestimonial.image || "/placeholder.svg"}
                  alt="Video Testimonial"
                  width={600}
                  height={400}
                  style={{ width: "100%", height: "auto" }}
                />
                <IconButton
                className="bg-teal-700 hover:bg-teal-800" 
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    
                    color: "white",
                    
                    width: 64,
                    height: 64,
                  }}
                >
                  <PlayArrow sx={{ fontSize: 32 }} />
                </IconButton>
                <IconButton
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: 8,
                    transform: "translateY(-50%)",
                    bgcolor: "white",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                  }}
                >
                  <ChevronLeft />
                </IconButton>
                <IconButton
                  sx={{
                    position: "absolute",
                    top: "50%",
                    right: 8,
                    transform: "translateY(-50%)",
                    bgcolor: "white",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                  }}
                >
                  <ChevronRight />
                </IconButton>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
                {videoTestimonial.testimonial}
              </Typography>
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {videoTestimonial.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {videoTestimonial.company}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {/* Bottom Testimonials */}
      <Box sx={{ bgcolor: "#f9fafb", py: 8 }}>
        <Container>
          <Grid container spacing={5}>
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" className="text-teal-700" fontWeight="medium" sx={{ mb: 1 }}>
                  — TESTIMONIALS
                </Typography>
                <Typography variant="h4" component="h2" fontWeight="bold" sx={{ textTransform: "uppercase", mb: 2 }}>
                  HEAR WHAT OUR CLIENTS SAY
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Hear From Our Sellers Who've Transformed Their Businesses With Unibazar
                </Typography>
              </Box>

              <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                  <Image src="/myntra-logo.png" alt="Myntra Logo" width={100} height={40} />
                  <Rating value={5} readOnly />
                </Box>
                <Typography variant="body1" paragraph>
                  Using Unibazar has saved me hours every week. Now, I can manage all my listings in one place, and my
                  sales have grown by 50% in just three months!
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Avatar src="/placeholder.svg?height=50&width=50" alt="Rajesh Mehta" sx={{ mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight="medium">
                      Rajesh Mehta
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      seller on myntra
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              {bottomTestimonials.map((testimonial) => (
                <Paper key={testimonial.id} elevation={0} sx={{ p: 3, mb: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Image src={testimonial.logo || "/placeholder.svg"} alt="Company Logo" width={100} height={40} />
                    <Rating value={testimonial.rating} readOnly />
                  </Box>
                  <Typography variant="body1" paragraph>
                    {testimonial.testimonial}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar src="/placeholder.svg?height=50&width=50" alt={testimonial.name} sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight="medium">
                        {testimonial.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {testimonial.company}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Signup/>
    </Box>
  )
}

