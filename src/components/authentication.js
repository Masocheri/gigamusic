import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "../styles/authentication.module.css";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export default function Authentication({ status, setStatus }) {
  const [authStatus, setAuthStatus] = useState(false);

  return (
    <div className={`${styles.container} ${status ? styles.show : ""}`}>
      <div className={styles.black_background}></div>

      <div className={styles.form}>
        <div className={styles.top_section}>
          <div className={styles.main_title}>
            {authStatus ? "Login" : "Sign Up"}
          </div>

          <div className={styles.close_btn} onClick={() => setStatus(false)}>
            <FontAwesomeIcon icon={faClose} />
          </div>
        </div>
        <div className={styles.input_box}>
          <div className={styles.input_lable}>Email address</div>

          <input type="email" placeholder="Enter your email ..." />
        </div>
        <div className={styles.input_box}>
          <div className={styles.password_lable_box}>
            <div className={styles.input_lable}>Password</div>

            {authStatus && (
              <div className={styles.forgot_password}>Forgot password ?</div>
            )}
          </div>

          <input type="password" placeholder="Enter your password ..." />
        </div>

        <div className={styles.submit_btn}>
          {authStatus ? "Login" : "Sign Up"}
        </div>

        {authStatus ? (
          <div className={styles.have_account}>
            Don't have an account yet?{" "}
            <span onClick={() => setAuthStatus(false)}>Sign Up</span>
          </div>
        ) : (
          <div className={styles.have_account}>
            Already have an account ?{" "}
            <span onClick={() => setAuthStatus(true)}>Login</span>
          </div>
        )}
      </div>
    </div>
  );
}
