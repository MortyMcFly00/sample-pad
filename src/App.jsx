function App() {
  const playSound = () => {
    const audio = new Audio("/audio/dream-chimes.mp3");
    audio.play();
  };
  return (
    <main style={{ padding: "2rem", fontFamily:
      "Arial, sans-serif"
     }}>
      <h1>Sample Pad</h1>

      <button onClick={playSound}>Play Test Sound</button>
      </main>);
}

export default App;