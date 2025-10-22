import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "../styles/musicBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBackward,
  faForward,
  faPlay,
  faPause,
  faRotateLeft,
  faRotateRight,
  faVolumeHigh,
  faVolumeXmark,
  faVolumeLow,
  faVolumeOff,
} from "@fortawesome/free-solid-svg-icons";

export default function MusicBar({ menuStatus }) {
  const audioRef = useRef(null);
  const dispatch = useDispatch();

  const musics = useSelector((state) => state.musics);
  const { currentIndex, isPlaying, volume } = useSelector(
    (state) => state.player
  );

  const currentTrack = musics[currentIndex % musics.length];

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [seekTime, setSeekTime] = useState(0);
  const [previousVolume, setPreviousVolume] = useState(volume);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play();
    else audio.pause();
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      if (!seeking) setCurrentTime(audio.currentTime);
    };

    const setDur = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setDur);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setDur);
    };
  }, [seeking]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = volume === 0;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      dispatch({ type: "NEXT", payload: musics.length });
    };

    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [dispatch, musics.length]);

  const handleSeekStart = () => setSeeking(true);
  const handleSeekChange = (e) => setSeekTime(Number(e.target.value));
  const handleSeekEnd = () => {
    if (audioRef.current) audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
    setSeeking(false);
  };
  const displayedTime = seeking ? seekTime : currentTime;

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? "0" + s : s}`;
  };

  const toggleMute = () => {
    if (volume === 0) {
      dispatch({ type: "SET_VOLUME", payload: previousVolume || 0.5 });
    } else {
      setPreviousVolume(volume);
      dispatch({ type: "SET_VOLUME", payload: 0 });
    }
  };

  useEffect(() => {
    localStorage.setItem(
      "playerState",
      JSON.stringify({
        currentIndex,
        currentTime,
        volume,
        isPlaying,
      })
    );
  }, [currentIndex, currentTime, volume, isPlaying]);

  return (
    <div className={`${styles.container} ${menuStatus ? styles.show : ""}`}>
      <div className={styles.track_info}>
        <img
          src={currentTrack.cover}
          alt="cover"
          className={`${styles.music_cover} ${isPlaying ? styles.playing : ""}`}
        />

        <div className={styles.info}>
          <div className={styles.music_name}>{currentTrack.name}</div>
          <div className={styles.artist_name}>{currentTrack.artist}</div>
        </div>
      </div>

      <div className={styles.controllers_box}>
        <div className={styles.controllers}>
          <FontAwesomeIcon
            icon={faBackward}
            onClick={() => dispatch({ type: "PREV" })}
            className={styles.icon}
            style={{ cursor: "pointer" }}
          />

          <FontAwesomeIcon
            icon={faRotateLeft}
            onClick={() => (audioRef.current.currentTime -= 15)}
            className={styles.icon}
            style={{ marginLeft: 20, cursor: "pointer" }}
          />

          {isPlaying ? (
            <FontAwesomeIcon
              icon={faPause}
              onClick={() => dispatch({ type: "PAUSE" })}
              className={`${styles.icon} ${styles.play_icon}`}
              style={{ cursor: "pointer" }}
            />
          ) : (
            <FontAwesomeIcon
              icon={faPlay}
              onClick={() => dispatch({ type: "PLAY" })}
              className={`${styles.icon} ${styles.play_icon}`}
              style={{ cursor: "pointer" }}
            />
          )}

          <FontAwesomeIcon
            icon={faRotateRight}
            onClick={() => (audioRef.current.currentTime += 15)}
            className={styles.icon}
            style={{ marginRight: 20, cursor: "pointer" }}
          />

          <FontAwesomeIcon
            icon={faForward}
            onClick={() => dispatch({ type: "NEXT", payload: musics.length })}
            className={styles.icon}
            style={{ cursor: "pointer" }}
          />
        </div>

        <div className={styles.progress_container}>
          <span className={styles.time}>{formatTime(displayedTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={displayedTime}
            onMouseDown={handleSeekStart}
            onChange={handleSeekChange}
            onMouseUp={handleSeekEnd}
            onTouchStart={handleSeekStart}
            onTouchEnd={handleSeekEnd}
            className={styles.progress_bar}
          />

          <span className={styles.time}>{formatTime(duration)}</span>
        </div>
      </div>

      <div className={styles.volume_section}>
        <div className={styles.volume_icon_box}>
          {volume === 0 ? (
            <FontAwesomeIcon
              icon={faVolumeXmark}
              onClick={toggleMute}
              className={styles.volume_icon}
              style={{ color: "#b6bbc299" }}
            />
          ) : volume < 0.2 ? (
            <FontAwesomeIcon
              icon={faVolumeOff}
              onClick={toggleMute}
              className={styles.volume_icon}
            />
          ) : volume < 0.6 ? (
            <FontAwesomeIcon
              icon={faVolumeLow}
              onClick={toggleMute}
              className={styles.volume_icon}
            />
          ) : (
            <FontAwesomeIcon
              icon={faVolumeHigh}
              onClick={toggleMute}
              className={styles.volume_icon}
            />
          )}
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) =>
            dispatch({ type: "SET_VOLUME", payload: Number(e.target.value) })
          }
          className={styles.volume_slider}
        />
      </div>

      <audio ref={audioRef} src={currentTrack.music} />
    </div>
  );
}
