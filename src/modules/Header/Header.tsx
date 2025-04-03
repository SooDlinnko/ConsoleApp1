import  styles  from "./Header.module.css";
import { clsx } from "clsx";

export const Header = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.logotype}>
                <img src="./src/assets/icon/logo.png" className={styles.maxh_60} alt="icon" />
            </div>
            <div className={clsx(styles.notification, styles.new)}>
                <img src="./src/assets/icon/bell.png" className={styles.maxh_30} alt="icon" />
            </div>
            <div className={styles.profile}>
                <button >
                    <img src="./src/assets/icon/profile.png" className={styles.maxh_60} alt="icon" />
                </button>
            </div>
        </div>
    );
};
