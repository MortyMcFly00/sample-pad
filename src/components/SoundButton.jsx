function SoundButton({ name, onPlay }) {
    return (
        <button onClick={onPlay}>
            {name}
        </button>
    );
}

export default SoundButton;