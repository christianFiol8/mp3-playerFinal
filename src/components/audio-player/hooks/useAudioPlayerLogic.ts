import { useMemo, useRef, useState } from "react";
import { formatSongTime } from "../../../utils/time.ts";

const useAudioPlayerLogic = () => {
  const audioElement = useRef <HTMLAudioElement | null>(null);
  const [duration , setDuration] = useState(0);
  const[isPlaying , setIsPlaying] = useState(false);
  const [volume , setVolume] = useState(0);
  const [isMuted , setIsMuted] = useState(false);
  const [currentTime , setCurrentTime] = useState(0);
  const[isSeeking , setIsSeeking] = useState(false);

  const formatedDuration = useMemo(()=>{
    return formatSongTime(duration);
  } , [duration]);

  const formatedCurrentTime = useMemo(()=>{
    return formatSongTime(currentTime);
  } , [currentTime]);

  const handleLoadedMetaData = () => {
    if(!audioElement.current) return;
    setDuration(audioElement.current.duration);
    setVolume(audioElement.current.volume);
    setIsMuted(audioElement.current.muted);

  }

  const handleSyncVolume = () => {
    if(!audioElement.current)return;
    setIsMuted(audioElement.current.muted);
    setVolume(audioElement.current.volume);
  };

  const togglePlayPause = () => {
    if(isPlaying){
      audioElement.current?.pause();
    }else{
      audioElement.current?.play();
    }
    setIsPlaying((prev) => !prev);
  }
  const toggleMute = () => {
    if(!audioElement.current)return;
    audioElement.current.muted = !audioElement.current.muted;
  };

  const handleVolumeChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    if(!audioElement.current)return;
    audioElement.current.volume = Number(e.target.value);
  };

  const handleSeek = (e : React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };
  const handleSeekEnd = () => {
    if(!audioElement.current)return;
    audioElement.current.currentTime = currentTime;
    setIsSeeking(false);
  };

  const handleSyncTime = () =>{
    if(!audioElement.current || isSeeking)return;
    setCurrentTime(audioElement.current.currentTime)
  };

  return{
    audioElement,
    duration,
    setDuration,
    isPlaying,
    setIsPlaying,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    currentTime,
    setCurrentTime,
    formatedDuration,
    handleLoadedMetaData,
    handleSyncVolume,
    togglePlayPause,
    toggleMute,
    handleVolumeChange,
    handleSeek,
    formatedCurrentTime,
    handleSeekEnd,
    handleSyncTime,
    handleSeekStart,
  };

};

export default useAudioPlayerLogic;