// formats milliseconds into MM:SS.CS or HH:MM:SS.CS if hours exist
export default function formatTime(ms) {
  const centis = Math.floor((ms % 1000) / 10); // centiseconds (2 digits)
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  const pad = (n, d = 2) => String(n).padStart(d, "0");
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centis)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}.${pad(centis)}`;
}
