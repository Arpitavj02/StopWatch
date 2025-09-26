import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  Divider,
  Box,
  Typography,
  Button,
  Paper,
} from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import formatTime from "../utils/formatTime";

export default function LapList({ laps, clearLaps }) {
  if (!laps || laps.length === 0) {
    return (
      <Typography align="center" color="text.secondary" sx={{ mt: 2 }}>
        No laps yet
      </Typography>
    );
  }

  return (
    <Paper sx={{ mt: 3, borderRadius: 3, p: 2, boxShadow: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography variant="h6">Laps</Typography>
        <Button
          size="small"
          startIcon={<DeleteSweepIcon />}
          onClick={clearLaps}
          color="error"
        >
          Clear
        </Button>
      </Box>

      <List>
        {laps.map((lap, index) => (
          <React.Fragment key={lap.id}>
            <ListItem>
              <ListItemText
                primary={`Lap ${laps.length - index}`}
                secondary={`${formatTime(lap.time)}  (+${formatTime(
                  lap.split
                )})`}
              />
            </ListItem>
            {index < laps.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
}
