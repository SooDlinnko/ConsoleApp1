import React, { useState } from "react";
import SidebarChat from "./components/SidebarChat";
import ChatWindow from "./components/ChatWindow";
import styles from "./Chat.module.css";

export interface ChatMeta {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    date: string;
    unreadCount?: number;
}

const fakeChats: ChatMeta[] = [
    {
        id: "1",
        name: "Ольга Петрова",
        avatar: "./src/assets/icon/temp-avatar.png",
        lastMessage: "Это последнее сообщение",
        date: "12.12.2020",
        unreadCount: 12,
    },
    {
        id: "2",
        name: "Алексей Иванов",
        avatar: "./src/assets/icon/temp-avatar.png",
        lastMessage: "Привет!",
        date: "10.12.2020",
    },
    {
        id: "3",
        name: "Мария Смирнова",
        avatar: "./src/assets/icon/temp-avatar.png",
        lastMessage: "Пока!",
        date: "08.12.2020",
        unreadCount: 3,
    },
];

export const Chat: React.FC = () => {
    const [activeChatId, setActiveChatId] = useState<string>(fakeChats[0].id);
    const activeChat = fakeChats.find((c) => c.id === activeChatId)!;

    return (
        <div className={styles.container}>
            <SidebarChat
                chats={fakeChats}
                activeChatId={activeChatId}
                onSelectChat={setActiveChatId}
            />
            <ChatWindow chatMeta={activeChat} />
        </div>
    );
};
