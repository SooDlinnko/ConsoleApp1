import React from "react";
import styles from "../Chat.module.css";

interface Props {
    msg: {
        text: string;
        time: string;
        fromMe: boolean;
    };
}

const MessageItem: React.FC<Props> = ({ msg }) => {
    const containerClass = msg.fromMe ? styles.outgoing : styles.incoming;
    return (
        <div className={`${styles.message} ${containerClass}`}>
            <div className={styles.bubble}>
                {msg.text}
                <span className={styles.time}>{msg.time}</span>
            </div>
        </div>
    );
};

export default MessageItem;
