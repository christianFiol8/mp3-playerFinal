export type AudioPlayerRef = {
  audioElement: React.RefObject<HTMLAudioElement | null>;
  togglePlayPause: () => void
};

export type AudioPlayerProps = {
  src : string;
};