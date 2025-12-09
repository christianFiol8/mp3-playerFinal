import { forwardRef, useImperativeHandle } from "react";
import useAudioPlayerLogic from "./hooks/useAudioPlayerLogic.ts";
import type { AudioPlayerProps, AudioPlayerRef } from "./types/AudioPlayer.type.ts";

const AudioPlayer = forwardRef<AudioPlayerRef , AudioPlayerProps>(({src},ref) => {
  const {
    audioElement,
    togglePlayPause,
    isPlaying,
    handleLoadedMetaData,
    handleSyncVolume,
    toggleMute,
    isMuted,
    formatedDuration,
    volume,
    handleVolumeChange,
    duration,
    currentTime,
    handleSeek,
    formatedCurrentTime,
    handleSeekEnd,
    handleSyncTime,
    handleSeekStart,
  } = useAudioPlayerLogic();

  useImperativeHandle(
    ref,
    () => {
    return{
      audioElement,
      togglePlayPause,
    };
  },
  [
    audioElement,
    togglePlayPause,
  ]);

  return(
    <div>
      <button onClick={togglePlayPause}>{isPlaying? "⏸️" : "▶️"}</button>
      <audio 
        className="hidden" 
        ref = {audioElement} 
        controls 
        src={src}
        onLoadedMetadata={handleLoadedMetaData}
        onVolumeChange={handleSyncVolume}
        onTimeUpdate={handleSyncTime}
      />
      <button onClick={toggleMute}>
        {isMuted? "Muteado" : "NoMuteado"}
      </button>
      <input 
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={isMuted?0 : volume}
        onChange={handleVolumeChange}
      />
      <div>{formatedCurrentTime}/{formatedDuration}</div>
      <div>
        <input 
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={currentTime}
          onChange={handleSeek}
          onPointerUp={handleSeekEnd}
          onPointerDown={handleSeekStart}
      />
      </div>
    </div>
  );
});

export default AudioPlayer;