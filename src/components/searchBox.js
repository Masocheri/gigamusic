import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "../styles/searchBox.module.css";
import { faBars, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function SearchBox({
  value,
  onChange,
  setAuthStatus,
  setMenuStatus,
}) {
  return (
    <div className={styles.container}>
      <div className={styles.logo}>Gigamusic</div>

      <div className={styles.menu_btn} onClick={() => setMenuStatus(true)}>
        <FontAwesomeIcon icon={faBars} />
      </div>

      <div className={styles.search_form}>
        <input
          type="text"
          className={styles.search_input}
          placeholder="Search tracks..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <FontAwesomeIcon
          className={styles.search_icon}
          icon={faMagnifyingGlass}
        />
      </div>

      <div className={styles.sign_buttons}>
        <div className={styles.sign_btn} onClick={() => setAuthStatus(true)}>
          Sign Up / Login
        </div>
      </div>
    </div>
  );
}
