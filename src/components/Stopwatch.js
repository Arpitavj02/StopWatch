import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Typography,
  Divider,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import FlagIcon from "@mui/icons-material/Flag";
import ReplayIcon from "@mui/icons-material/Replay";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import TimerDisplay from "./TimerDisplay";
import LapList from "./LapList";
import formatTime from "../utils/formatTime";

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(() => {
    const raw = localStorage.getItem("stopwatch_elapsed_v1");
    return raw ? Number(raw) : 0;
  });
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState(() => {
    const raw = localStorage.getItem("stopwatch_laps_v1");
    return raw ? JSON.parse(raw) : [];
  });

  const intervalRef = useRef(null);
  const startRef = useRef(0);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  useEffect(() => {
    localStorage.setItem("stopwatch_laps_v1", JSON.stringify(laps));
  }, [laps]);

  useEffect(() => {
    localStorage.setItem("stopwatch_elapsed_v1", String(elapsed));
  }, [elapsed]);

  const start = () => {
    startRef.current = performance.now() - elapsed;
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setElapsed(performance.now() - startRef.current);
    }, 31);
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const resetAll = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  const addLap = () => {
    const lapTime = elapsed;
    const lastLapTime = laps.length ? laps[0].time : 0;
    const split = lapTime - lastLapTime;
    const newLap = { id: Date.now(), time: lapTime, split };
    setLaps((prev) => [newLap, ...prev]);
  };

  const toggle = () => (running ? pause() : start());

  const exportCSV = () => {
    if (!laps.length) return;
    const header = "Lap,Time,Split\n";
    const rows = laps
      .slice()
      .reverse()
      .map((lap, idx) => `${idx + 1},${formatTime(lap.time)},${formatTime(lap.split)}`)
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "stopwatch_laps.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearLaps = () => setLaps([]);

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 6 }}>
      <CardContent>
        {/* Stopwatch Timer */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
            Stopwatch
          </Typography>
          <TimerDisplay ms={elapsed} />
        </Box>

        {/* Buttons */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ mb: 3 }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={toggle}
            sx={{ px: 4 }}
            startIcon={running ? <PauseIcon /> : <PlayArrowIcon />}
          >
            {running ? "Pause" : "Start"}
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={addLap}
            disabled={!running}
            startIcon={<FlagIcon />}
          >
            Lap
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={resetAll}
            color="error"
            startIcon={<ReplayIcon />}
          >
            Reset
          </Button>

          <Tooltip title="Export laps CSV">
            <span>
              <IconButton onClick={exportCSV} disabled={laps.length === 0}>
                <SaveAltIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>

        <Divider />

        {/* Laps List */}
        <LapList laps={laps} clearLaps={clearLaps} />

        {/* Footer Shortcuts */}
        <Box
          sx={{
            mt: 2,
            color: "text.secondary",
            textAlign: "center",
            fontSize: 13,
          }}
        >
          Shortcuts: <strong>Space</strong> = Start/Pause, <strong>L</strong> =
          Lap, <strong>R</strong> = Reset
        </Box>
      </CardContent>
    </Card>
  );
}
