import { useRef, useState } from "react";
import SoundButton from "./components/SoundButton.jsx";
import sounds from "./data/sounds.js";
import "./App.css";

function App() {
  const activeSounds = useRef([]);

  const [activeSoundIds, setActiveSoundIds] = useState([]);
  const [loopingSoundIds, setLoopingSoundIds] = useState([]);

  const refreshButtonState = (soundId) => {
    const remainingInstances = activeSounds.current.filter(
      (activeSound) => activeSound.id === soundId
    );

    const isStillActive = remainingInstances.length > 0;
    const isStillLooping = remainingInstances.some(
      (activeSound) => activeSound.isLooping
    );

    setActiveSoundIds((currentIds) => {
      if (isStillActive) {
        return currentIds.includes(soundId)
          ? currentIds
          : [...currentIds, soundId];
      }

      return currentIds.filter((id) => id !== soundId);
    });

    setLoopingSoundIds((currentIds) => {
      if (isStillLooping) {
        return currentIds.includes(soundId)
          ? currentIds
          : [...currentIds, soundId];
      }

      return currentIds.filter((id) => id !== soundId);
    });
  };

  const stopSound = (soundId) => {
    const matchingSounds = activeSounds.current.filter(
      (activeSound) => activeSound.id === soundId
    );

    matchingSounds.forEach(({ audio }) => {
      audio.pause();
      audio.currentTime = 0;
    });

    activeSounds.current = activeSounds.current.filter(
      (activeSound) => activeSound.id !== soundId
    );

    refreshButtonState(soundId);
  };

  const startSound = (sound, shouldLoop) => {
    const audio = new Audio(`/normalized-audio/${sound.file}`);

    audio.loop = shouldLoop;

    const activeSound = {
      id: sound.id,
      audio,
      isLooping: shouldLoop,
    };

    activeSounds.current.push(activeSound);
    refreshButtonState(sound.id);

    audio.addEventListener("ended", () => {
      activeSounds.current = activeSounds.current.filter(
        (currentSound) => currentSound !== activeSound
      );

      refreshButtonState(sound.id);
    });

    audio.play().catch((error) => {
      console.error(`Unable to play ${sound.file}:`, error);

      activeSounds.current = activeSounds.current.filter(
        (currentSound) => currentSound !== activeSound
      );

      refreshButtonState(sound.id);
    });
  };

  const handleSoundButton = (sound, shouldLoop = false) => {
    const isAlreadyActive = activeSounds.current.some(
      (activeSound) => activeSound.id === sound.id
    );

    /*
      Shift-click always adds another looping instance.
      This allows sounds such as Missile Whistle to stack.
    */
    if (shouldLoop) {
      startSound(sound, true);
      return;
    }

    /*
      A regular click stops every active instance of this sound.
      If it is inactive, a regular click plays it once.
    */
    if (isAlreadyActive) {
      stopSound(sound.id);
      return;
    }

    startSound(sound, false);
  };

  const stopAllSounds = () => {
    activeSounds.current.forEach(({ audio }) => {
      audio.pause();
      audio.currentTime = 0;
    });

    activeSounds.current = [];
    setActiveSoundIds([]);
    setLoopingSoundIds([]);
  };

  return (
    <main className="app">
      <h1>Children&apos;s Church Soundboard</h1>

      <button
        type="button"
        className="stop-button"
        onClick={stopAllSounds}
      >
        Stop All Sounds
      </button>

      <p className="loop-instructions">
        Click to play or stop. Shift-click repeatedly to stack loops.
      </p>

      <section className="soundboard">
        {sounds.map((sound) => (
          <SoundButton
            key={sound.id}
            sound={sound}
            isActive={activeSoundIds.includes(sound.id)}
            isLooping={loopingSoundIds.includes(sound.id)}
            onPlay={handleSoundButton}
          />
        ))}
      </section>
    </main>
  );
}

export default App;