import { useState, useRef, useEffect } from "react";
import { Howl } from "howler";

interface PlayerState {
  isPlaying: boolean;
  duration: number;
  progress: number;
  volume: number;
  currentSong: string | null;
}

export default function usePlayer() {
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    duration: 0,
    progress: 0,
    volume: 0.7,
    currentSong: null,
  });

  const playerRef = useRef<Howl | null>(null);

  const loadSong = (url: string) => {
    // Clean up previous player
    if (playerRef.current) {
      playerRef.current.unload();
    }

    console.log("Loading song from URL:", url);

    playerRef.current = new Howl({
      src: [url],
      html5: true,
      format: ["opus", "ogg"],
      volume: playerState.volume,
      onplay: () => {
        console.log("Playback started");
        setPlayerState((prev) => ({ ...prev, isPlaying: true }));
      },
      onpause: () => setPlayerState((prev) => ({ ...prev, isPlaying: false })),
      onstop: () =>
        setPlayerState((prev) => ({ ...prev, isPlaying: false, progress: 0 })),
      onend: () =>
        setPlayerState((prev) => ({ ...prev, isPlaying: false, progress: 0 })),
      onload: () => {
        console.log("Song loaded");
        if (playerRef.current) {
          setPlayerState((prev) => ({
            ...prev,
            duration: playerRef.current?.duration() || 0,
          }));
        }
      },
      onloaderror: (error) => {
        console.error("Error loading song:", error);
        setPlayerState((prev) => ({ ...prev, isPlaying: false }));
      },
      onplayerror: (error) => {
        console.error("Error playing song:", error);
        setPlayerState((prev) => ({ ...prev, isPlaying: false }));
      },
    });

    playerRef.current.once("load", () => {
      console.log("Song loaded successfully");
      playerRef.current?.play();
      setPlayerState((prev) => ({ ...prev, isPlaying: true }));
    });

    setPlayerState((prev) => ({
      ...prev,
      currentSong: url,
      progress: 0,
      isPlaying: false,
    }));
  };

  const togglePlay = () => {
    if (!playerRef.current) return;

    if (playerState.isPlaying) {
      playerRef.current.pause();
    } else {
      playerRef.current.play();
    }
  };

  const setVolume = (volume: number) => {
    const clampedVolume = Math.min(1, Math.max(0, volume));
    if (playerRef.current) {
      playerRef.current.volume(clampedVolume);
    }
    setPlayerState((prev) => ({ ...prev, volume: clampedVolume }));
  };

  const seek = (position: number) => {
    if (playerRef.current) {
      playerRef.current.seek(position);
    }
  };

  // Update progress
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (playerState.isPlaying && playerRef.current) {
      interval = setInterval(() => {
        const currentPos = playerRef.current?.seek() || 0;
        setPlayerState((prev) => ({
          ...prev,
          progress: currentPos,
        }));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [playerState.isPlaying]);

  return {
    playerState,
    loadSong,
    togglePlay,
    setVolume,
    seek,
  };
}
