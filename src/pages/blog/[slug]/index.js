import Container from "@mui/material/Container"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Breadcrumbs from "@mui/material/Breadcrumbs"
import Link from "@mui/material/Link"
import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Divider from "@mui/material/Divider"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemText from "@mui/material/ListItemText"
import NavigateNextIcon from "@mui/icons-material/NavigateNext"
import Signup from "@/components/home/Signup/Signup"
import CustomButton from "@/baseComponents/CustomButton/CustomButton"

export default function BlogPostPage() {
  // This would normally come from a database or API
  const post = {
    title: "5 WAYS TO BOOST YOUR E-COMMERCE SALES WITH MULTI-PLATFORM MANAGEMENT",
    subtitle:
      "Learn How To Leverage Multiple Platforms To Increase Your Reach And Grow Your Sales Exponentially Using Unibaza",
    content: [
      {
        type: "paragraph",
        text: "Amazon is the most valued marketplace with a strong position and credibility in the e-commerce space. In 2023, its global brand value grew by 24.5%, further cementing its dominance and influence in the industry. Clearly, selling on Amazon can provide your business with the visibility and recognition needed to accelerate growth. Whether you're just starting out or looking to expand, now is the ideal time to explore how to sell on Amazon and tap into its vast potential.",
      },
      {
        type: "paragraph",
        text: "Once you've decided to start selling on Amazon India, it's important to have all the details in place before you begin the registration process. In this guide, we'll walk you through everything you need to know, from the latest updates for selling in 2025 to effective strategies for boosting your sales.",
      },
      {
        type: "heading",
        text: "How to Prepare for Selling Products on Amazon?",
      },
      {
        type: "paragraph",
        text: "When a seller begins selling on Amazon India, it typically takes 90 to 120 days to start receiving orders. If product details are not provided correctly, it may take even longer to get your first sale. Therefore, it is crucial to be well-prepared before starting the onboarding process to ensure a smooth and efficient setup.",
      },
      {
        type: "heading",
        text: "1. Choose the Right Selling Plan",
      },
      {
        type: "paragraph",
        text: "Amazon offers two selling plans, each with minimal charges, designed to suit different needs. If you're a new seller, the Individual plan is a great option at $0.99 per item sold. For those looking for more benefits, the Professional plan at $39.99 per month provides additional tools and features. With the Professional plan, you can build your brand store, access advanced tools, and create promotional coupons to help boost your product visibility and sales. To understand the selling plan in-depth, you can refer to Amazon's selling plan.",
      },
      {
        type: "heading",
        text: "2. Free Brand Building",
      },
      {
        type: "paragraph",
        text: "To build your brand on Amazon, you need to enroll in the Amazon Brand Registry, a free program that helps you establish and protect your brand. To qualify, you must have an active registered trademark or a pending trademark application.",
      },
    ],
    recentPosts: [
      {
        title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
        slug: "5-ways-to-boost-ecommerce-sales",
      },
      {
        title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
        slug: "5-ways-to-boost-ecommerce-sales-2",
      },
      {
        title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
        slug: "5-ways-to-boost-ecommerce-sales-3",
      },
      {
        title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
        slug: "5-ways-to-boost-ecommerce-sales-4",
      },
      {
        title: "5 Ways to Boost Your E-commerce Sales with Multi-Platform Management",
        slug: "5-ways-to-boost-ecommerce-sales-5",
      },
    ],
  }

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb" sx={{ mb: 4 }}>
          <Link underline="hover" color="inherit" href="/">
            Home
          </Link>
          <Link underline="hover" color="inherit" href="/blog">
            Blog
          </Link>
          <Link underline="hover" color="inherit" href="/blog/e-commerce-tips">
            E-Commerce Tips
          </Link>
          <Typography color="text.primary">5 Ways to Boost Your E-commerce Sales</Typography>
        </Breadcrumbs>

        <Box sx={{ mb: 6 }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
            {post.title}
          </Typography>

          <Typography variant="h6" component="h2" sx={{ mb: 4, textAlign: "center", color: "text.secondary" }}>
            {post.subtitle}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
            <CustomButton size="small" fullWidth={false}>SCHEDULE A CALL</CustomButton>
          </Box>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Box
              component="img"
              src="/placeholder.svg?height=400&width=800"
              alt="Mountain landscape"
              sx={{
                width: "100%",
                height: "auto",
                borderRadius: "8px",
                mb: 4,
              }}
            />

            <Box sx={{ mb: 6 }}>
              {post.content.map((item, index) => {
                if (item.type === "heading") {
                  return (
                    <Typography
                      key={index}
                      variant="h5"
                      component="h3"
                      sx={{
                        fontWeight: "bold",
                        my: 3,
                      }}
                    >
                      {item.text}
                    </Typography>
                  )
                } else {
                  return (
                    <Typography
                      key={index}
                      variant="body1"
                      sx={{
                        mb: 2,
                        lineHeight: 1.7,
                      }}
                    >
                      {item.text}
                    </Typography>
                  )
                }
              })}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                mb: 4,
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <CardContent>
                <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: "bold" }}>
                  Recent Posts
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <List>
                  {post.recentPosts.map((recentPost, index) => (
                    <ListItem key={index} disablePadding sx={{ mb: 2 }}>
                      <Link
                        href={`/blog/${recentPost.slug}`}
                        underline="none"
                        sx={{
                          color: "text.primary",
                          "&:hover": {
                            color: "#009688",
                          },
                        }}
                      >
                        <ListItemText primary={recentPost.title} />
                      </Link>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{
                mb: 4,
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <CardContent>
                <Typography variant="h6" component="h3" sx={{ mb: 2, fontWeight: "bold" }}>
                  Recent Posts
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <List>
                  {post.recentPosts.map((recentPost, index) => (
                    <ListItem key={index} disablePadding sx={{ mb: 2 }}>
                      <Link
                        href={`/blog/${recentPost.slug}`}
                        underline="none"
                        sx={{
                          color: "text.primary",
                          "&:hover": {
                            color: "#009688",
                          },
                        }}
                      >
                        <ListItemText primary={recentPost.title} />
                      </Link>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
      <Signup/>
    </>
  )
}

