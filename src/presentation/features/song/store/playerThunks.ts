import { createAsyncThunk } from '@reduxjs/toolkit';
import { setCurrentSong, setPlaying } from './playerSlice';
import { audioService } from '../services/audioService';
import type { AppDispatch } from '../../../store';

interface Song {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  audioUrl: string;
  duration: string;
}

export const playSong = createAsyncThunk(
  'player/playSong',
  async (song: Song, { dispatch }) => {
    dispatch(setCurrentSong(song));
    dispatch(setPlaying(false));

    try {
      await audioService.playSong(song.audioUrl);
      dispatch(setPlaying(true));
    } catch (error) {
      console.error('Error playing song:', error);
    }
  }
);

export const togglePlayPause = createAsyncThunk(
  'player/togglePlayPause',
  async (_, { dispatch, getState }) => {
    const state = getState() as any;
    const { player } = state;

    if (!player.currentSong) return;

    try {
      await audioService.togglePlayPause();
      dispatch(setPlaying(!player.isPlaying));
    } catch (error) {
      console.error('Error toggling play/pause:', error);
    }
  }
);

export const initializeAudioCallbacks = () => (dispatch: AppDispatch) => {
  audioService.setCallbacks(
    () => dispatch(setPlaying(true)),
    () => dispatch(setPlaying(false)),
    () => {
      // Handle song ended
      console.log('Song ended');
    }
  );
};
