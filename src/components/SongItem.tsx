import { Song } from "../types/song";

interface SongItemProps {
  song: Song;
  onPlay: (quality: "128" | "192") => void;
  isPlaying: boolean;
}

const SongItem = ({ song, onPlay, isPlaying }: SongItemProps) => {
  return (
    <li className={`song-item ${isPlaying ? "playing" : ""}`}>
      <div className="song-info">
        <h4>{song.title}</h4>
        <p>{song.artist}</p>
      </div>
      <div className="song-actions">
        <button onClick={() => onPlay("128")}>
          {isPlaying ? "Playing 128kbps" : "Play 128kbps"}
        </button>
        <button onClick={() => onPlay("192")}>
          {isPlaying ? "Playing 192kbps" : "Play 192kbps"}
        </button>
      </div>
    </li>
  );
};

export default SongItem;
