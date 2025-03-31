import usePlayer from "../hooks/usePlayer";

interface AudioPlayerProps {
  currentSong?: {
    title: string;
    artist: string;
  };
}

const AudioPlayer = ({ currentSong }: AudioPlayerProps) => {
  const { playerState, togglePlay, setVolume, seek } = usePlayer();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="audio-player">
      {currentSong && (
        <div className="now-playing">
          <h4>{currentSong.title}</h4>
          <p>{currentSong.artist}</p>
        </div>
      )}

      <div className="progress-container">
        <span>{formatTime(playerState.progress)}</span>
        <input
          type="range"
          min="0"
          max={playerState.duration || 100}
          value={playerState.progress}
          onChange={(e) => seek(Number(e.target.value))}
          className="progress-bar"
        />
        <span>{formatTime(playerState.duration)}</span>
      </div>

      <div className="controls">
        <button onClick={togglePlay}>
          {playerState.isPlaying ? "Pause" : "Play"}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={playerState.volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="volume-control"
        />
      </div>
    </div>
  );
};

export default AudioPlayer;
