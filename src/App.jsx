import { useRef } from "react";
import SoundButton from "./components/SoundButton.jsx";
import sounds from "./data/sounds.js";

function App() {
  const activeSounds = useRef([]);

  const playAudioFile = (file, onEnded) => {
    const audio = new Audio(`/audio/${file}`);

    activeSounds.current.push(audio);

    audio.addEventListener("ended", () => {
      activeSounds.current = activeSounds.current.filter(
        (activeAudio) => activeAudio !== audio
      );

      if (onEnded) {
        onEnded();
      }
    });

    audio.play().catch((error) => {
      console.error(`Could not play ${file}`, error);
    });
  };

  const playSound = (sound) => {
    // Multiple-file sequence
    if (sound.files) {
      let fileIndex = 0;

      const playNextFile = () => {
        if (fileIndex >= sound.files.length) {
          return;
        }

        const file = sound.files[fileIndex];
        fileIndex += 1;

        playAudioFile(file, playNextFile);
      };

      playNextFile();
      return;
    }

    // Single-file sound
    playAudioFile(sound.file);
  };

  const stopAllSounds = () => {
    activeSounds.current.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });

    activeSounds.current = [];
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Sample Pad</h1>

      <button onClick={stopAllSounds}>Stop All</button>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          marginTop: "1rem",
        }}
      >
        {sounds.map((sound) => (
          <SoundButton
            key={sound.id}
            name={sound.name}
            onPlay={() => playSound(sound)}
          />
        ))}
      </div>
    </main>
  );
}

export default App;