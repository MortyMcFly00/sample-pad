import SoundButton from "./components/SoundButton.jsx";
import sounds from "./data/sounds.js";

function App() {
  const playSound = (file) => {
    const audio = new Audio(`/audio/${file}`);
    audio.play();
  };
  return (
    <main style={{ padding: "2rem", fontFamily:
      "Arial, sans-serif"
     }}>
      <h1>Sample Pad</h1>

      <div style={{ display: "flex", gap: "1rem" }}>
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