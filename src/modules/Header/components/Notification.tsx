import styles from "./Notification.module.css";

type NotificationProps = {
    name: string;
    date: string;
    text: string;
};

export const Notification = ({ name, date, text }: NotificationProps) => {
    return (
        <div className={styles.notification}>
            <div className={styles.text}>{text}</div>
            <div className={styles.footer}>
                <span className={styles.name}>{name}</span>
                <span className={styles.date}>{date}</span>
            </div>
        </div>
    );
};
