import { useState } from "react"
import "./styles/globalStyles.css"
import AudioPlayerList from "./components/audio-player-list/AudioPlayerList"
// IMPORTANTE: 'type' aquí evita el error que tenías
import type { Song } from "./components/audio-player/types/Audio.type" 

function App() {
  const [songs, setSongs] = useState<Song[]>([
    { id: "1", title: "Under the Moonlight", src: "/under-the-moonlight-216543.mp3" },
    { id: "2", title: "Canción Ejemplo 2", src: "/song2.mp3" },
  ])

  // Inicializamos con la primera canción
  const [currentSong, setCurrentSong] = useState<Song>(songs[0])

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song)
  }

  const handleSongDelete = (songId: string) => {
    const newSongs = songs.filter((s) => s.id !== songId)
    setSongs(newSongs)
    
    // Si borramos la canción que suena, pasar a la primera disponible
    if (currentSong.id === songId && newSongs.length > 0) {
      setCurrentSong(newSongs[0])
    }
  }

  const handleNext = () => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % songs.length
    setCurrentSong(songs[nextIndex])
  }

  const handlePrev = () => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id)
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1
    setCurrentSong(songs[prevIndex])
  }

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newSongs: Song[] = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      title: file.name.replace(/\.[^/.]+$/, ""), // Eliminar extensión
      src: URL.createObjectURL(file),
    }))

    setSongs((prev) => [...prev, ...newSongs])
  }

  return (
    <AudioPlayerList
      songs={songs}
      currentSong={currentSong}
      onSongSelect={handleSongSelect}
      onSongDelete={handleSongDelete}
      onNext={handleNext}
      onPrev={handlePrev}
      onUpload={handleUpload}
    />
  )
}

export default App