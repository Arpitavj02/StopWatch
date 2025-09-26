import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import formatTime from "../utils/formatTime";

export default function TimerDisplay({ ms }) {
  const theme = useTheme();
  return (
    <Box
      sx={{
        bgcolor: theme.palette.mode === "light" ? "primary.main" : "primary.dark",
        color: "white",
        p: 3,
        borderRadius: 3,
        boxShadow: 3,
        minWidth: 260,
        display: "inline-block",
      }}
    >
      <Typography
        variant="h3"
        component="div"
        sx={{ fontVariantNumeric: "tabular-nums", fontWeight: "bold" }}
      >
        {formatTime(ms)}
      </Typography>
    </Box>
  );
}
