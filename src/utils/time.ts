export const formatSongTime = (timeInSeconds: number) => {
  if(!isFinite(timeInSeconds) || timeInSeconds<0)return "0:00";
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60)
    .toString()
    .padStart(2 , "0");
  return `${minutes}:${seconds}`;
};