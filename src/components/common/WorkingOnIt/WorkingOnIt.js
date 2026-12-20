"use client"

import { Container, Paper, Typography, Alert, Button, Box } from "@mui/material"
import { Construction } from "@mui/icons-material"

export default function ComingSoonPage() {
  return (
    <Container className="flex items-center justify-center min-h-screen">
      <Paper elevation={3} className="p-8 max-w-md w-full">
        <Box className="flex flex-col items-center text-center space-y-6">
          <Construction className="text-primary text-6xl" />

          <Typography variant="h4" component="h1" className="font-bold">
            Coming Soon
          </Typography>

          <Alert severity="info" className="w-full">
            <Typography>Not worry, our team is working on this functionality and soon you will get it.</Typography>
          </Alert>

          <Typography variant="body1" className="text-muted-foreground">
            We're working hard to bring you an amazing experience. Thank you for your patience.
          </Typography>

          <Button variant="contained"  className="mt-4 bg-teal-700 hover:bg-teal-800 text-white" href="/dashboard">
            Back to Dashboard
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}

