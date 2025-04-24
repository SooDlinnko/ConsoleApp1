import React from "react";
import { ChatMeta } from "../Chat";
import styles from "../Chat.module.css";
import ChatList from "./ChatList";

interface Props {
    chats: ChatMeta[];
    activeChatId: string;
    onSelectChat: (id: string) => void;
}

const SidebarChat: React.FC<Props> = ({
    chats,
    activeChatId,
    onSelectChat,
}) => (
    <div className={styles.sidebar}>
        <div className={styles.search}>
            <input type="text" placeholder="Поиск" />
            <img src="./src/assets/icon/search.png" alt="Поиск" />
        </div>
        <ChatList
            chats={chats}
            activeChatId={activeChatId}
            onSelectChat={onSelectChat}
        />
    </div>
);

export default SidebarChat;
