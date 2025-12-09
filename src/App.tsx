import { useState } from "react"
import "./styles/globalStyles.css"
import AudioPlayerList from "./components/audio-player-list/AudioPlayerList"

function App() {
  const [songs] = useState<Song[]>([
    { id: "1", title: "TITLE", src: "/under-the-moonlight-216543.mp3" },
    { id: "2", title: "TITLE", src: "/song2.mp3" },
    { id: "3", title: "TITLE", src: "/song3.mp3" },
  ])

  const [currentSongId, setCurrentSongId] = useState<string>(songs[0].id)

  const handleSongSelect = (song: Song) => {
    setCurrentSongId(song.id)
  }

  const handleSongDelete = (songId: string) => {
    console.log("Eliminar canción:", songId)
  }

  return (
    <AudioPlayerList
      songs={songs}
      currentSongId={currentSongId}
      onSongSelect={handleSongSelect}
      onSongDelete={handleSongDelete}
    />
  )
}

export default App

