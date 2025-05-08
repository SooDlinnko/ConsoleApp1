// Chat.tsx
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

export interface Message {
    id: string;
    text: string;
    time: string;
    dateISO: string; // для разделителей по дате
    fromMe: boolean;
    avatar: string;
}

// Список чатов
const initialChats: ChatMeta[] = [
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

// Начальные сообщения
const initialMessages: Record<string, Message[]> = {
    "1": [
        {
            id: "m1",
            text: "Привет, как дела?",
            time: "20:00",
            dateISO: "2020-12-12",
            fromMe: false,
            avatar: initialChats[0].avatar,
        },
        {
            id: "m2",
            text: "Всё отлично!",
            time: "20:01",
            dateISO: "2020-12-12",
            fromMe: true,
            avatar: "./src/assets/icon/profile.png",
        },
        {
            id: "m3",
            text: "2 апреля я был в Москве",
            time: "00:01",
            dateISO: "2021-04-02",
            fromMe: true,
            avatar: "./src/assets/icon/profile.png",
        },
    ],
    "2": [
        {
            id: "m4",
            text: "Привет!",
            time: "19:50",
            dateISO: "2020-12-10",
            fromMe: false,
            avatar: initialChats[1].avatar,
        },
    ],
    "3": [
        {
            id: "m5",
            text: "Пока!",
            time: "18:30",
            dateISO: "2020-12-08",
            fromMe: false,
            avatar: initialChats[2].avatar,
        },
    ],
};

export const Chat: React.FC = () => {
    const [chats, setChats] = useState<ChatMeta[]>(initialChats);
    const [messages, setMessages] =
        useState<Record<string, Message[]>>(initialMessages);
    const [activeChatId, setActiveChatId] = useState<string>(
        initialChats[0].id,
    );

    const myAvatar = "./src/assets/icon/profile.png";

    // Отправка сообщения
    const handleSendMessage = (chatId: string, text: string) => {
        const now = new Date();
        const newMsg: Message = {
            id: now.getTime().toString(),
            text,
            time: now.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
            dateISO: now.toISOString().slice(0, 10),
            fromMe: true,
            avatar: myAvatar,
        };

        // Добавляем новое сообщение
        setMessages((prev) => ({
            ...prev,
            [chatId]: [...(prev[chatId] || []), newMsg],
        }));

        // Обновляем lastMessage и дату
        setChats((prev) =>
            prev.map((chat) =>
                chat.id === chatId
                    ? { ...chat, lastMessage: text, date: newMsg.time }
                    : chat,
            ),
        );
    };

    const activeChat = chats.find((c) => c.id === activeChatId)!;
    const activeMessages = messages[activeChatId] || [];

    return (
        <div className={styles.container}>
            <SidebarChat
                chats={chats}
                activeChatId={activeChatId}
                onSelectChat={setActiveChatId}
            />
            <ChatWindow
                chatMeta={activeChat}
                messages={activeMessages}
                onSendMessage={handleSendMessage}
                myAvatar={myAvatar}
            />
        </div>
    );
};
