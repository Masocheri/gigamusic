import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Player() {
  const audioRef = useRef(null);
  const dispatch = useDispatch();

  const musics = useSelector((state) => state.musics);
  const { currentIndex, isPlaying, currentTime, duration, volume } =
    useSelector((state) => state.player);

  const currentTrack = musics[currentIndex % musics.length];

  // همگام‌سازی پخش و توقف
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [isPlaying, currentIndex]);

  // آپدیت زمان و مدت
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => {
      dispatch({ type: "SEEK", payload: audio.currentTime });
    };
    const loaded = () => {
      dispatch({ type: "SET_DURATION", payload: audio.duration });
    };
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", loaded);
    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", loaded);
    };
  }, [dispatch]);

  // کنترل ولوم
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  return (
    <div>
      <img
        src={currentTrack.cover}
        alt={currentTrack.name}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3>{currentTrack.name}</h3>
      <p>{currentTrack.artist}</p>

      <audio ref={audioRef} src={currentTrack.music} />

      {/* نوار پیشرفت */}
      <input
        type="range"
        min="0"
        max={duration || 0}
        value={currentTime}
        onChange={(e) => {
          const time = Number(e.target.value);
          audioRef.current.currentTime = time;
          dispatch({ type: "SEEK", payload: time });
        }}
        style={{ width: "100%", margin: "10px 0" }}
      />

      {/* کنترل‌ها */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={() => dispatch({ type: "PREV" })}>⏮</button>
        <button onClick={() => (audioRef.current.currentTime -= 15)}>
          -15s
        </button>

        {isPlaying ? (
          <button onClick={() => dispatch({ type: "PAUSE" })}>⏸</button>
        ) : (
          <button onClick={() => dispatch({ type: "PLAY" })}>▶️</button>
        )}

        <button onClick={() => (audioRef.current.currentTime += 15)}>
          +15s
        </button>
        <button onClick={() => dispatch({ type: "NEXT" })}>⏭</button>
      </div>

      {/* کنترل صدا */}
      <div style={{ marginTop: "15px" }}>
        <label>🔊</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) =>
            dispatch({ type: "SET_VOLUME", payload: Number(e.target.value) })
          }
        />
      </div>
    </div>
  );
}
