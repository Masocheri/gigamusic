import { combineReducers } from "redux";

import music_1 from "../music/track_1.m4a";
import music_2 from "../music/track_2.m4a";
import music_3 from "../music/track_3.m4a";
import music_4 from "../music/track_4.mp3";
import music_5 from "../music/track_5.m4a";

import img_1 from "../images/antarctica.jpg";
import img_2 from "../images/apocalypse.jpg";
import img_3 from "../images/darkside.jpg";
import img_4 from "../images/baixo.jpg";
import img_5 from "../images/life-in-rio.jpg";

const musics = [
  {
    id: 0,
    music: music_1,
    cover: img_1,
    name: "Antarctica",
    artist: "Masocher",
  },
  {
    id: 1,
    music: music_2,
    cover: img_2,
    name: "Apocalypse",
    artist: "Masocher",
  },
  { id: 2, music: music_3, cover: img_3, name: "Darkside", artist: "Masocher" },
  { id: 3, music: music_4, cover: img_4, name: "Baixo", artist: "Masocher" },
  {
    id: 4,
    music: music_5,
    cover: img_5,
    name: "Life in rio",
    artist: "Masocher",
  },
];

const musicsReducer = (state = musics) => {
  return state;
};

const savedState = JSON.parse(localStorage.getItem("playerState"));

const initialState = {
  currentIndex: savedState?.currentIndex || 0,
  currentTime: savedState?.currentTime || 0,
  isPlaying: false,
  volume: savedState?.volume || 0.5,
};

const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case "PLAY":
      return { ...state, isPlaying: true };
    case "PAUSE":
      return { ...state, isPlaying: false };
    case "NEXT":
      return {
        ...state,
        currentIndex: (state.currentIndex + 1) % musics.length,
        isPlaying: true,
      };
    case "PREV":
      return {
        ...state,
        currentIndex: Math.max(0, state.currentIndex - 1),
        currentTime: 0,
      };
    case "SEEK":
      return { ...state, currentTime: action.payload };
    case "SET_DURATION":
      return { ...state, duration: action.payload };
    case "SET_VOLUME":
      return { ...state, volume: action.payload };
    case "SET_INDEX":
      return {
        ...state,
        currentIndex: action.payload,
        isPlaying: true,
        currentTime: 0,
      };
    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  musics: musicsReducer,
  player: playerReducer,
});
