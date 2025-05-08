// MessageItem.tsx
import React from "react";
import styles from "../Chat.module.css";

interface Props {
    msg: {
        id: string;
        text: string;
        time: string;
        fromMe: boolean;
        avatar: string;
    };
}

const MessageItem: React.FC<Props> = ({ msg }) => {
    const containerClass = msg.fromMe ? styles.outgoing : styles.incoming;
    return (
        <div className={`${styles.message} ${containerClass}`}>
            {!msg.fromMe && (
                <img
                    src={msg.avatar}
                    alt="avatar"
                    className={styles.avatarMessage}
                />
            )}
            <div className={styles.bubble}>
                {msg.text}
                <span className={styles.time}>{msg.time}</span>
            </div>
            {msg.fromMe && (
                <img
                    src={msg.avatar}
                    alt="avatar"
                    className={styles.avatarMessage}
                />
            )}
        </div>
    );
};

export default MessageItem;
