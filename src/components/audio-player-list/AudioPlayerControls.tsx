import { useEffect } from "react"
import { SkipBack, Play, Pause, SkipForward, Volume2, VolumeX } from "lucide-react"
import styles from "./styles/audioPlayerControls.module.css"
import useAudioPlayerLogic from "../audio-player/hooks/useAudioPlayerLogic"
import type { Song } from "../audio-player/types/Audio.type"

interface AudioPlayerControlsProps {
  song: Song
  onNext: () => void
  onPrev: () => void
}

export default function AudioPlayerControls({
  song,
  onNext,
  onPrev,
}: AudioPlayerControlsProps) {
  const {
    audioElement,
    togglePlayPause,
    isPlaying,
    setIsPlaying,
    formatedCurrentTime,
    formatedDuration,
    handleSeek,
    handleSeekEnd,
    handleSeekStart,
    handleLoadedMetaData,
    handleSyncTime,
    volume,
    handleVolumeChange,
    isMuted,
    toggleMute,
    currentTime,
    duration
  } = useAudioPlayerLogic()

  // Efecto para detectar cambio de canción y reproducir automáticamente
  useEffect(() => {
    if (audioElement.current) {
      audioElement.current.src = song.src
      audioElement.current.load()
      
      const playPromise = audioElement.current.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((error) => console.log("Auto-play prevented:", error))
      }
    }
  }, [song, audioElement, setIsPlaying])

  return (
    <div className={styles.container}>
      {/* onEnded llama a onNext cuando la canción termina */}
      <audio 
        ref={audioElement} 
        onLoadedMetadata={handleLoadedMetaData} 
        onTimeUpdate={handleSyncTime}
        onEnded={onNext} 
      />

      <div className={styles.titleSection}>
        <h2 className={styles.title}>{song.title}</h2>
      </div>

      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={onPrev}>
          <SkipBack size={24} />
        </button>

        <button
          className={styles.playBtn}
          onClick={togglePlayPause}
        >
          {isPlaying ? <Pause size={32} /> : <Play size={32} />}
        </button>

        <button className={styles.controlBtn} onClick={onNext}>
          <SkipForward size={24} />
        </button>
      </div>

      <div className={styles.seekContainer}>
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          onPointerDown={handleSeekStart}
          onPointerUp={handleSeekEnd}
          className={styles.seekBar}
          style={{
            backgroundSize: `${(currentTime / duration) * 100}% 100%`
          }}
        />
      </div>

      <div className={styles.timeSection}>
        <span className={styles.time}>{formatedCurrentTime}</span>
        <span className={styles.separator}>/</span>
        <span className={styles.time}>{formatedDuration}</span>
      </div>

      <div className={styles.volumeSection}>
        <button onClick={toggleMute} className={styles.muteBtn}>
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className={styles.volumeSlider}
          style={{
            backgroundSize: `${volume * 100}% 100%`
          }}
        />
      </div>
    </div>
  )
}