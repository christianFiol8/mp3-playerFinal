import { Play, Trash2 } from "lucide-react"
import styles from "./styles/AudioPlayerListItem.module.css"
import type { Song } from "../audio-player/types/Audio.type"

interface AudioPlayerListItemProps {
  song: Song
  isActive: boolean
  isCurrentlyPlaying: boolean
  onSelect: (song: Song) => void
  onDelete: (songId: string) => void
}

export default function AudioPlayerListItem({
  song,
  isActive,
  isCurrentlyPlaying,
  onSelect,
  onDelete,
}: AudioPlayerListItemProps) {
  return (
    <div className={`${styles.item} ${isActive ? styles.active : ""}`} onClick={() => onSelect(song)}>
      <div className={styles.content}>
        {isCurrentlyPlaying ? (
          <span className={styles.indicator}>🎵</span>
        ) : (
          <Play size={20} className={styles.playIcon} />
        )}
        <span className={styles.title}>{song.title}</span>
      </div>

      <button
        className={styles.deleteBtn}
        onClick={(e) => {
          e.stopPropagation()
          onDelete(song.id)
        }}
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
