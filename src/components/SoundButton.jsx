function SoundButton({ sound, isActive, isLooping, onPlay }) {
  const handleClick = (event) => {
    onPlay(sound, event.shiftKey);
  };

  const buttonClasses = [
    "sound-button",
    isActive ? "sound-button--active" : "",
    isLooping ? "sound-button--looping" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={buttonClasses}
      onClick={handleClick}
      aria-pressed={isActive}
      title="Click to play or stop. Shift-click repeatedly to stack loops."
    >
      {sound.name}
    </button>
  );
}

export default SoundButton;