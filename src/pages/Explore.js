import Menu from "../components/menu";
import SearchBox from "../components/searchBox";
import styles from "../styles/explore.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import no_data_img from "../images/contents/no-data.png";

export default function Explore({ setAuthStatus, menuStatus, setMenuStatus }) {
  const musics = useSelector((state) => state.musics);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const handlePlayClick = (id) => {
    dispatch({ type: "SET_INDEX", payload: id });
    dispatch({ type: "PLAY" });
  };

  const filteredMusics = musics.filter(
    (music) =>
      music.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      music.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <Menu
        active={2}
        setAuthStatus={setAuthStatus}
        menuStatus={menuStatus}
        setMenuStatus={setMenuStatus}
      />

      <div className={styles.right_content}>
        <SearchBox
          value={searchTerm}
          onChange={setSearchTerm}
          setAuthStatus={setAuthStatus}
          setMenuStatus={setMenuStatus}
        />

        <div className={styles.musics}>
          {filteredMusics.length > 0 ? (
            filteredMusics.map((music) => (
              <div
                className={styles.music_box}
                key={music.id}
                onClick={() => handlePlayClick(music.id)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.music_cover_box}>
                  <img
                    src={music.cover}
                    alt="music cover"
                    className={styles.music_cover}
                  />

                  <div className={styles.blue_layer}>
                    <FontAwesomeIcon
                      icon={faPlay}
                      className={styles.blue_layer_icon}
                    />
                  </div>

                  <div className={styles.music_time}>02:00</div>
                </div>

                <div className={styles.music_name}>{music.name}</div>
                <div className={styles.music_artist}>{music.artist}</div>
              </div>
            ))
          ) : (
            <div className={styles.no_result}>
              <img src={no_data_img} alt="No data" />
              <div>No playlists found.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
