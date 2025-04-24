import React from "react";
import styles from "../Chat.module.css";

interface Props {
    name: string;
    avatar: string;
}

const ChatHeader: React.FC<Props> = ({ name, avatar }) => (
    <div className={styles.header}>
        <img src={avatar} alt={name} className={styles.headerAvatar} />
        <span className={styles.headerName}>{name}</span>
    </div>
);

export default ChatHeader;
