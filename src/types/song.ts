// Song data received from the API
export interface Song {
  id: number;
  title: string;
  artist: string;
  original_name: string;
  upload_time: string;
}

// Data structure for the currently playing song
export interface NowPlaying {
  songId: number;
  title: string;
  artist: string;
  quality: "128" | "192";
  url: string;
}

// Player state type
export interface PlayerState {
  isPlaying: boolean;
  duration: number;
  progress: number;
  volume: number;
  currentSong: NowPlaying | null;
}

// Playlist type
export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

// API response types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}

// Song upload response (matches your server response)
export interface UploadResponse {
  id: number;
  message: string;
}

// Stream statistics type (for analytics)
export interface StreamStats {
  song_id: number;
  quality: string;
  stream_time: string;
}

// Quality options type
export type Quality = "128" | "192";

// Song metadata for display
export interface SongMetadata {
  id: number;
  title: string;
  artist: string;
  duration: number;
  uploadDate: Date;
}

// Audio player event types
export type PlayerEvent = 
  | 'play' 
  | 'pause' 
  | 'stop' 
  | 'end' 
  | 'load' 
  | 'progress' 
  | 'volume';