import styles from "./Header.module.css";
import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import { Notification } from "./components/Notification";

const mockNotifications = [
    { name: "Петров Иван", date: "20.20.2020", text: "Выполнено задание" },
    { name: "Петров Иван", date: "20.20.2020", text: "Выполнено задание" },
    { name: "Петров Иван", date: "20.20.2020", text: "Выполнено задание" },
    { name: "Петров Иван", date: "20.20.2020", text: "Выполнено задание" },
];

export const Header = () => {
    const [open, setOpen] = useState(false);
    const notifRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                notifRef.current &&
                !notifRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={styles.wrapper}>
            <div className={styles.logotype}>
                <img
                    src="./src/assets/icon/logo.png"
                    className={styles.maxh_60}
                    alt="icon"
                />
            </div>

            <div className={styles.notificationWrapper} ref={notifRef}>
                <button
                    className={clsx(styles.notification, {
                        [styles.new]: true,
                    })}
                    onClick={() => setOpen(!open)}
                >
                    <img
                        src="./src/assets/icon/bell.png"
                        className={styles.maxh_30}
                        alt="icon"
                    />
                </button>

                {open && (
                    <div className={styles.popup}>
                        <div className={styles.title}>Уведомления</div>
                        <div className={styles.subtitle}>
                            Сегодня у вас 2 занятия
                        </div>
                        <div className={styles.list}>
                            {mockNotifications.map((item, i) => (
                                <Notification key={i} {...item} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className={styles.profile}>
                <button>
                    <img
                        src="./src/assets/icon/profile.png"
                        className={styles.maxh_60}
                        alt="icon"
                    />
                </button>
            </div>
        </div>
    );
};
