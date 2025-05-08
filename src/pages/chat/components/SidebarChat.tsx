// SidebarChat.tsx
import React, { useState } from "react";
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
}) => {
    // Состояние для поиска
    const [searchTerm, setSearchTerm] = useState("");

    // Фильтруем список чатов: например, по имени или последнему сообщению (без учёта регистра)
    const filteredChats = chats.filter(
        (chat) =>
            chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
        <div className={styles.sidebar}>
            <div className={styles.search}>
                <label>
                    <input
                        type="text"
                        placeholder="Поиск"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <img src="./src/assets/icon/search.png" alt="Поиск" />
                </label>
            </div>
            <ChatList
                chats={filteredChats}
                activeChatId={activeChatId}
                onSelectChat={onSelectChat}
            />
        </div>
    );
};

export default SidebarChat;

/*import React from "react";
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
*/
