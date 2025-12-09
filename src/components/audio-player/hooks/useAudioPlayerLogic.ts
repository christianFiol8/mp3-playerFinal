import { useMemo, useRef, useState } from "react";
import { formatSongTime } from "../../../utils/time.ts";

const useAudioPlayerLogic = () => {
  const audioElement = useRef<HTMLAudioElement | null>(null);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1); // Volumen inicial al 100%
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);

  const formatedDuration = useMemo(() => {
    return formatSongTime(duration);
  }, [duration]);

  const formatedCurrentTime = useMemo(() => {
    return formatSongTime(currentTime);
  }, [currentTime]);

  const handleLoadedMetaData = () => {
    if (!audioElement.current) return;
    setDuration(audioElement.current.duration);
    // Aseguramos que el audio inicie con el volumen del estado
    audioElement.current.volume = volume;
  };

  const handleSyncVolume = () => {
    if (!audioElement.current) return;
    setVolume(audioElement.current.volume);
    setIsMuted(audioElement.current.muted);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      audioElement.current?.pause();
      setIsPlaying(false);
    } else {
      audioElement.current?.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!audioElement.current) return;
    audioElement.current.muted = !audioElement.current.muted;
    setIsMuted(audioElement.current.muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioElement.current) return;
    const newVolume = Number(e.target.value);
    audioElement.current.volume = newVolume;
    setVolume(newVolume);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };

  const handleSeekEnd = () => {
    if (!audioElement.current) return;
    audioElement.current.currentTime = currentTime;
    setIsSeeking(false);
  };

  const handleSyncTime = () => {
    if (!audioElement.current || isSeeking) return;
    setCurrentTime(audioElement.current.currentTime);
  };

  return {
    audioElement,
    duration,
    isPlaying,
    setIsPlaying, // Exportado para control externo
    volume,
    isMuted,
    currentTime,
    setCurrentTime,
    formatedDuration,
    formatedCurrentTime,
    handleLoadedMetaData,
    handleSyncVolume,
    togglePlayPause,
    toggleMute,
    handleVolumeChange,
    handleSeek,
    handleSeekEnd,
    handleSyncTime,
    handleSeekStart,
  };
};

export default useAudioPlayerLogic;