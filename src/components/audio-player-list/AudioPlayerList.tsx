"use client"

import { useRef } from "react"
import { Plus } from "lucide-react"
import AudioPlayerListItem from "./AudioPlayerListItem"
import AudioPlayerControls from "./AudioPlayerControls"
import styles from "./styles/AudioPlayerList.module.css"
import type { Song } from "../audio-player/types/Audio.type"

interface AudioPlayerListProps {
  songs: Song[]
  currentSong: Song
  onSongSelect: (song: Song) => void
  onSongDelete: (songId: string) => void
  onNext: () => void
  onPrev: () => void
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function AudioPlayerList({ 
  songs, 
  currentSong, 
  onSongSelect, 
  onSongDelete, 
  onNext, 
  onPrev,
  onUpload 
}: AudioPlayerListProps) {
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>MP3 Player</h1>
        
        {/* Botón (+) para subir canciones */}
        <button 
          className={styles.settingsBtn} 
          onClick={() => fileInputRef.current?.click()}
          title="Agregar canciones"
        >
          <Plus size={24} />
        </button>

        {/* Input invisible */}
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: "none" }} 
          accept="audio/*" 
          multiple
          onChange={onUpload}
        />
      </header>

      <div className={styles.listContainer}>
        {songs.map((song) => (
          <AudioPlayerListItem
            key={song.id}
            song={song}
            isActive={song.id === currentSong?.id}
            isCurrentlyPlaying={song.id === currentSong?.id}
            onSelect={onSongSelect}
            onDelete={onSongDelete}
          />
        ))}
      </div>

      {currentSong && (
        <AudioPlayerControls
          song={currentSong}
          onNext={onNext}
          onPrev={onPrev}
        />
      )}
    </div>
  )
}