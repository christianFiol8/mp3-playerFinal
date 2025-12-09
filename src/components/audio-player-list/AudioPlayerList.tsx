"use client"

import { useState } from "react"
import AudioPlayerListItem from "./AudioPlayerListItem"
import AudioPlayerControls from "./AudioPlayerControls"
import styles from "./styles/AudioPlayerList.module.css"
import type { Song } from "../audio-player/types/Audio.type"

interface AudioPlayerListProps {
  songs: Song[]
  currentSongId?: string
  onSongSelect: (song: Song) => void
  onSongDelete: (songId: string) => void
}

export default function AudioPlayerList({ songs, currentSongId, onSongSelect, onSongDelete }: AudioPlayerListProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const currentSong = songs.find((s) => s.id === currentSongId)

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>MP3 Player</h1>
        <button className={styles.settingsBtn}>⚙️</button>
      </header>

      <div className={styles.listContainer}>
        {songs.map((song) => (
          <AudioPlayerListItem
            key={song.id}
            song={song}
            isActive={song.id === currentSongId}
            isCurrentlyPlaying={song.id === currentSongId && isPlaying}
            onSelect={onSongSelect}
            onDelete={onSongDelete}
          />
        ))}
      </div>

      {currentSong && (
        <AudioPlayerControls
          song={currentSong}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          currentTime={currentTime}
          setCurrentTime={setCurrentTime}
          duration={duration}
          setDuration={setDuration}
        />
      )}
    </div>
  )
}
