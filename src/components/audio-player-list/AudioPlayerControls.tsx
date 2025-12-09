import { useEffect } from "react"
import { SkipBack, Play, Pause, SkipForward, Volume2 } from "lucide-react"
import styles from "./styles/audioPlayerControls.module.css"
import useAudioPlayerLogic from "../audio-player/hooks/useAudioPlayerLogic"

export interface Song {
  id: string
  title: string
  src: string
}

interface AudioPlayerControlsProps {
  song: Song
  isPlaying: boolean
  setIsPlaying: (playing: boolean) => void
  currentTime: number
  setCurrentTime: (time: number) => void
  duration: number
  setDuration: (duration: number) => void
}

export default function AudioPlayerControls({
  song,
  isPlaying,
  setIsPlaying,
  currentTime,
  setCurrentTime,
  duration,
  setDuration,
}: AudioPlayerControlsProps) {
  const {
    audioElement,
    togglePlayPause,
    formatedCurrentTime,
    formatedDuration,
    handleSeek,
    handleSeekEnd,
    handleSeekStart,
    handleLoadedMetaData,
    handleSyncTime,
    volume,
    handleVolumeChange,
  } = useAudioPlayerLogic()

  useEffect(() => {
    const audio = audioElement.current
    if (!audio) return

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
      handleSyncTime()
    }
    const handleLoadedData = () => {
      setDuration(audio.duration)
      handleLoadedMetaData()
    }

    audio.addEventListener("play", handlePlay)
    audio.addEventListener("pause", handlePause)
    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("loadedmetadata", handleLoadedData)

    return () => {
      audio.removeEventListener("play", handlePlay)
      audio.removeEventListener("pause", handlePause)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("loadedmetadata", handleLoadedData)
    }
  }, [])

  useEffect(() => {
    if (audioElement.current) {
      audioElement.current.src = song.src
    }
  }, [song])

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className={styles.container}>
      <audio ref={audioElement} onLoadedMetadata={handleLoadedMetaData} onTimeUpdate={handleSyncTime} />

      <div className={styles.titleSection}>
        <h2 className={styles.title}>{song.title}</h2>
      </div>

      <div className={styles.controls}>
        <button className={styles.controlBtn}>
          <SkipBack size={24} />
        </button>

        <button
          className={styles.playBtn}
          onClick={() => {
            togglePlayPause()
            setIsPlaying(!isPlaying)
          }}
        >
          {isPlaying ? <Pause size={32} /> : <Play size={32} />}
        </button>

        <button className={styles.controlBtn}>
          <SkipForward size={24} />
        </button>
      </div>

      <div className={styles.seekContainer}>
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={(e) => setCurrentTime(Number(e.target.value))}
          onPointerDown={handleSeekStart}
          onPointerUp={handleSeekEnd}
          className={styles.seekBar}
        />
      </div>

      <div className={styles.timeSection}>
        <span className={styles.time}>{formatTime(currentTime)}</span>
        <span className={styles.separator}>/</span>
        <span className={styles.time}>{formatTime(duration)}</span>
      </div>

      <div className={styles.volumeSection}>
        <Volume2 size={20} className={styles.volumeIcon} />
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolumeChange}
          className={styles.volumeSlider}
        />
      </div>
    </div>
  )
}