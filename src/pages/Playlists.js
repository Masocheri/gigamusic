import styles from "../styles/playlists.module.css";
import Menu from "../components/menu";
import SearchBox from "../components/searchBox";
import img_1 from "../images/antarctica.jpg";
import img_2 from "../images/apocalypse.jpg";
import img_3 from "../images/darkside.jpg";
import img_4 from "../images/baixo.jpg";
import img_5 from "../images/life-in-rio.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import { faHeadphones } from "@fortawesome/free-regular-svg-icons";
import { useState } from "react";
import no_data_img from "../images/contents/no-data.png";
import { useDispatch, useSelector } from "react-redux";

export default function Playlists({
  status,
  setStatus,
  setAuthStatus,
  menuStatus,
  setMenuStatus,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [openPlaylistId, setOpenPlaylistId] = useState(null);

  const dispatch = useDispatch();
  const musics = useSelector((state) => state.musics);

  const playlists = [
    { id: 0, name: "My Playlist", cover: null, tracks: 5, isUser: true },
    { id: 1, name: "Antarctica", cover: img_1, tracks: 5 },
    { id: 2, name: "Apocalypse", cover: img_2, tracks: 5 },
    { id: 3, name: "Darkside", cover: img_3, tracks: 5 },
    { id: 4, name: "Baixo", cover: img_4, tracks: 5 },
    { id: 5, name: "Life in Rio", cover: img_5, tracks: 5 },
  ];

  const filteredPlaylists = playlists.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (id) => {
    setOpenPlaylistId(openPlaylistId === id ? null : id);
  };

  const player = useSelector((state) => state.player);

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
    <div className={styles.container}>
      <Menu
        active={1}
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

        <div className={styles.playlists}>
          {filteredPlaylists.length > 0 ? (
            filteredPlaylists.map((playlist) =>
              playlist.isUser ? (
                <div
                  key={playlist.id}
                  className={`${styles.playlist_box} ${styles.user_playlist_box}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setStatus(true)}
                >
                  <FontAwesomeIcon
                    icon={faHeadphones}
                    className={styles.playlist_icon}
                  />
                  <div className={styles.playlist_name}>{playlist.name}</div>
                </div>
              ) : (
                <div
                  key={playlist.id}
                  className={styles.playlist_box}
                  style={{ cursor: "pointer", position: "relative" }}
                  onClick={() => handleToggle(playlist.id)}
                >
                  <div className={styles.playlist_cover_box}>
                    <img
                      src={playlist.cover}
                      alt="playlist cover"
                      className={styles.playlist_cover}
                    />

                    <div className={styles.blue_layer}>
                      <FontAwesomeIcon
                        icon={faPlay}
                        className={styles.blue_layer_icon}
                      />
                    </div>

                    <div className={styles.playlist_tracks}>
                      {playlist.tracks} tracks
                    </div>
                  </div>

                  <div className={styles.playlist_name}>
                    Playlist {playlist.id}
                  </div>

                  <div
                    className={`${styles.hidden_background} ${
                      openPlaylistId === playlist.id && !status
                        ? styles.show
                        : ""
                    }`}
                  ></div>

                  <div
                    className={`${styles.user_musics} ${
                      openPlaylistId === playlist.id && !status
                        ? styles.show
                        : ""
                    }`}
                  >
                    {musics.map((music) => {
                      const isActive = player.currentIndex === music.id;
                      const isPlaying = isActive && player.isPlaying;
                      return (
                        <div
                          key={music.id}
                          className={`${styles.user_music} ${
                            isActive ? styles.show : ""
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(music.id);
                          }}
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
                              <div
                                className={`${styles.bit_1} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_2} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_3} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_4} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_1} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_5} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_6} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_4} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_2} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_6} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_1} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_2} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_3} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_6} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_4} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_1} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_2} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_5} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_2} ${styles.bit}`}
                              ></div>
                              <div
                                className={`${styles.bit_1} ${styles.bit}`}
                              ></div>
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
              )
            )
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
