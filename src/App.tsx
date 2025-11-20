import {useRef } from "react";
import AudioPlayer from "./components/AudioPlayer"
import "./styles/globalStyles.css";
import type { AudioPlayerRef } from "./components/types/AudioPlayer.type";

function App() {
  const audioPlayerRef = useRef<AudioPlayerRef | null>(null);
  return(
    <AudioPlayer ref={audioPlayerRef} src="/under-the-moonlight-216543.mp3"/>
  )
}

export default App
