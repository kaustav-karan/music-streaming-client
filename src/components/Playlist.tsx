import { useQuery } from "@tanstack/react-query";
import { fetchSongs, getStreamUrl } from "../api/player";
import usePlayer from "../hooks/usePlayer";
import SongItem from "./SongItem";
import AudioPlayer from "./AudioPlayer";

const Playlist = () => {
  const {
    data: songs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["songs"],
    queryFn: fetchSongs,
  });

  const { loadSong, playerState } = usePlayer();
  const currentSong = songs?.find((song) =>
    playerState.currentSong?.includes(`/${song.id}/`)
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading songs</div>;

  const handlePlay = (songId: number, quality: "128" | "192") => {
    const streamUrl = getStreamUrl(songId, quality);
    console.log('Attempting to play: ', streamUrl);
    loadSong(streamUrl);
  }

  return (
    <div className="playlist">
      <h3>Available Songs</h3>
      <ul>
        {songs?.map((song) => (
          <SongItem
            key={song.id}
            song={song}
            onPlay={(quality) => handlePlay(song.id, quality)}
            isPlaying={
              !!playerState.currentSong?.includes(`/${song.id}/`) &&
              !!playerState.isPlaying
            }
          />
        ))}
      </ul>

      <AudioPlayer
        currentSong={
          currentSong
            ? {
                title: currentSong.title,
                artist: currentSong.artist,
              }
            : undefined
        }
      />
    </div>
  );
};

export default Playlist;
