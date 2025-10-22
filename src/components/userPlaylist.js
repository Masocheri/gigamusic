import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "../styles/userPlayList.module.css";
import {
  faClose,
  faMagnifyingGlass,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

export default function UserPlayList({ status, setStatus }) {
  const musics = useSelector((state) => state.musics);
  const player = useSelector((state) => state.player);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const filteredMusics = musics.filter((music) =>
    music.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (id) => {
    if (id !== player.currentIndex) {
      dispatch({ type: "SET_INDEX", payload: id });
      dispatch({ type: "PLAY" });
    } else {
      if (player.isPlaying) dispatch({ type: "PAUSE" });
      else dispatch({ type: "PLAY" });
    }
  };

  return (
    <div className={`${styles.container} ${status ? styles.show : ""}`}>
      <div
        className={styles.black_background}
        onClick={() => setStatus(false)}
      ></div>

      <div className={styles.menu}>
        <div className={styles.top_section}>
          <div className={styles.main_title}>My Playlist</div>

          <div className={styles.close_btn} onClick={() => setStatus(false)}>
            <FontAwesomeIcon icon={faClose} />
          </div>
        </div>

        <div className={styles.search_box}>
          <input
            type="text"
            className={styles.search_input}
            placeholder="Search tracks ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <FontAwesomeIcon
            className={styles.search_icon}
            icon={faMagnifyingGlass}
          />
        </div>

        <div className={styles.user_musics}>
          {filteredMusics.map((music) => {
            const isActive = player.currentIndex === music.id;
            const isPlaying = isActive && player.isPlaying;

            return (
              <div
                key={music.id}
                className={`${styles.user_music} ${
                  isActive ? styles.show : ""
                }`}
                onClick={() => handleSelect(music.id)}
              >
                <img src={music.cover} alt="music cover" />

                <div className={styles.music_information}>
                  <div
                    className={`${styles.music_name} ${
                      isActive ? styles.show : ""
                    }`}
                  >
                    {music.name}
                  </div>

                  <div
                    className={`${styles.music_artist} ${
                      isActive ? styles.show : ""
                    }`}
                  >
                    {music.artist}
                  </div>

                  <div
                    className={`${styles.bit_slider} ${
                      isActive ? styles.show : ""
                    } ${!isPlaying ? styles.pause : ""}`}
                  >
                    <div className={`${styles.bit_1} ${styles.bit}`}></div>
                    <div className={`${styles.bit_2} ${styles.bit}`}></div>
                    <div className={`${styles.bit_3} ${styles.bit}`}></div>
                    <div className={`${styles.bit_4} ${styles.bit}`}></div>
                    <div className={`${styles.bit_1} ${styles.bit}`}></div>
                    <div className={`${styles.bit_5} ${styles.bit}`}></div>
                    <div className={`${styles.bit_6} ${styles.bit}`}></div>
                    <div className={`${styles.bit_4} ${styles.bit}`}></div>
                    <div className={`${styles.bit_2} ${styles.bit}`}></div>
                    <div className={`${styles.bit_6} ${styles.bit}`}></div>
                    <div className={`${styles.bit_1} ${styles.bit}`}></div>
                    <div className={`${styles.bit_2} ${styles.bit}`}></div>
                    <div className={`${styles.bit_3} ${styles.bit}`}></div>
                    <div className={`${styles.bit_6} ${styles.bit}`}></div>
                    <div className={`${styles.bit_4} ${styles.bit}`}></div>
                    <div className={`${styles.bit_1} ${styles.bit}`}></div>
                    <div className={`${styles.bit_2} ${styles.bit}`}></div>
                    <div className={`${styles.bit_5} ${styles.bit}`}></div>
                    <div className={`${styles.bit_2} ${styles.bit}`}></div>
                    <div className={`${styles.bit_1} ${styles.bit}`}></div>
                  </div>
                </div>

                <FontAwesomeIcon
                  icon={isPlaying ? faPause : faPlay}
                  className={`${styles.play_icon} ${
                    isActive ? styles.show : ""
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
