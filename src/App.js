import React from "react";
import { Container, Box, Typography } from "@mui/material";
import Stopwatch from "./components/Stopwatch";

export default function App() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Typography variant="h4" gutterBottom>
          Stopwatch — React + MUI
        </Typography>
        <Stopwatch />
      </Box>
    </Container>
  );
}
