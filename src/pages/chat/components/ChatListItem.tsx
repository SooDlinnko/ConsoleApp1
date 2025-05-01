import React from "react";
import { ChatMeta } from "../Chat";
import styles from "../Chat.module.css";

interface Props {
    chat: ChatMeta;
    active: boolean;
    onClick: () => void;
}

const ChatListItem: React.FC<Props> = ({ chat, active, onClick }) => (
    <div
        className={`${styles.item} ${active ? styles.active : ""}`}
        onClick={onClick}
    >
        <img className={styles.avatar} src={chat.avatar} alt={chat.name} />
        <div className={styles.info}>
            <div className={styles.top}>
                <span className={styles.name}>{chat.name}</span>
                <span className={styles.date}>{chat.date}</span>
            </div>
            <div className={styles.bottom}>
                <span className={styles.lastMessage}>
                    {chat.lastMessage.length > 20
                        ? chat.lastMessage.slice(0, 20) + "…"
                        : chat.lastMessage}
                </span>

                {chat.unreadCount != null && (
                    <span className={styles.unread}>{chat.unreadCount}</span>
                )}
            </div>
        </div>
    </div>
);

export default ChatListItem;
