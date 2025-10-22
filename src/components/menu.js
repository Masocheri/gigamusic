import styles from "../styles/menu.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeadphones,
  faPlayCircle,
} from "@fortawesome/free-regular-svg-icons";
import { useState } from "react";
import { Link } from "react-router-dom";
import { faClose } from "@fortawesome/free-solid-svg-icons";

export default function Menu({
  active,
  setAuthStatus,
  menuStatus,
  setMenuStatus,
}) {
  const [themeStatus, setThemeStatus] = useState(true);

  return (
    <div className={`${styles.wrapper} ${menuStatus ? styles.show : ""}`}>
      <div
        className={styles.black_background}
        onClick={() => setMenuStatus(false)}
      ></div>

      <div className={styles.container}>
        <div className={styles.top_section}>
          <div className={styles.logo}>Gigamusic</div>

          <div
            className={styles.close_btn}
            onClick={() => setMenuStatus(false)}
          >
            <FontAwesomeIcon icon={faClose} />
          </div>
        </div>

        <div className={styles.sign_buttons}>
          <div className={styles.sign_btn} onClick={() => setAuthStatus(true)}>
            Sign Up / Login
          </div>
        </div>

        <div className={styles.pages_list}>
          <Link
            to="/explore"
            className={`${styles.page_box} ${active === 2 ? styles.show : ""}`}
            onClick={() => setMenuStatus(false)}
          >
            <div className={styles.page_box_icon}>
              <FontAwesomeIcon
                icon={faHeadphones}
                className={styles.page_box_icon_content}
              />
            </div>

            <div className={styles.page_box_text}>Explore</div>
          </Link>

          <Link
            className={`${styles.page_box} ${active === 1 ? styles.show : ""}`}
            to="/"
            style={{ marginTop: 25, marginBottom: 25 }}
            onClick={() => setMenuStatus(false)}
          >
            <div className={styles.page_box_icon}>
              <FontAwesomeIcon
                icon={faPlayCircle}
                className={`${styles.page_box_icon_content}`}
              />
            </div>

            <div className={styles.page_box_text}>Playlists</div>
          </Link>
        </div>

        <div className={styles.subscribe_box}>
          <div className={styles.main_title}>Subscribe Now</div>

          <div className={styles.about}>
            SLorem ipsum dolor sit amet, consectetur adipiscing elit.
          </div>

          <div className={styles.submit_btn}>Submit</div>
        </div>

        <div
          className={`${styles.theme_box} ${themeStatus ? styles.show : ""}`}
          style={{ marginTop: 50 }}
          onClick={() => setThemeStatus(!themeStatus)}
        >
          <div className={styles.theme_btn_box}>
            <div className={styles.theme_button_swiper}></div>

            <div
              className={`${styles.theme_button} ${
                themeStatus ? styles.show : ""
              }`}
            ></div>
          </div>

          <div className={styles.page_box_text}>Dark Mode</div>
        </div>
      </div>
    </div>
  );
}
