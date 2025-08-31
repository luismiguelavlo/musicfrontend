import { configureStore } from '@reduxjs/toolkit';
import playerReducer from '../features/song/store/playerSlice';
import sidebarReducer from '../shared/store/sidebarSlice';

export const store = configureStore({
  reducer: {
    player: playerReducer,
    sidebar: sidebarReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
