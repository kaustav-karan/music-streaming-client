import axios from 'axios';
import { Song } from '../types/song';

const API_BASE = "http://172.19.150.20:3000";

export const fetchSongs = async (): Promise<Song[]> => {
  const response = await axios.get(`${API_BASE}/songs`);
  return response.data;
};

export const getStreamUrl = (songId: number, quality: '128' | '192') => {
  return `${API_BASE}/stream/${songId}/${quality}`;
};