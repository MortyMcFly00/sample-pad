import { useRef } from "react";
import SoundButton from "./components/SoundButton.jsx";
import sounds from "./data/sounds.js";

function App() {
  const activeSounds = useRef([]);
    const playSound = (file) => {
  const audio = new Audio(`/audio/${file}`);

  activeSounds.current.push(audio);

  audio.addEventListener("ended",() => {
    activeSounds.current = activeSounds.current.filter((activeAudio) => activeAudio !== audio);
  });

  audio.play().catch((error) => {
    console.error("Could not play ${file}", error);
  });
};

const stopAllSounds = () => {
  activeSounds.current.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
  activeSounds.current = [];
};

return (
  <main style={{ padding: "2Rem", fontFamily: "Ariel, sans-serif" }}>
    <h1>Sample Pad</h1>
    
    <button onClick={stopAllSounds}>Stop All</button>

    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1rem" }}>
      {sounds.map((sound) => (
        <SoundButton
          key={sound.id}
          name={sound.name}
          onPlay={() => playSound(sound.file)}
        />
      ))}
    </div>
  </main>
);
}

export default App;