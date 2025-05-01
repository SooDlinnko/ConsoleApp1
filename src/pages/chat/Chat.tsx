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
    fromMe: boolean;
}

// инициализация чатов
const initialChats: ChatMeta[] = [
    {
        id: "1",
        name: "Ольга Петрова",
        avatar: "./src/assets/icon/temp-avatar.png",
        lastMessage: "Всё отлично!",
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

// инициализация сообщений для каждого чата
const initialMessages: { [chatId: string]: Message[] } = {
    "1": [
        {
            id: "m1",
            text: "Привет, как дела?",
            time: "20:00",
            fromMe: false,
        },
        {
            id: "m2",
            text: "Всё отлично!",
            time: "20:01",
            fromMe: true,
        },
    ],
    "2": [
        {
            id: "m3",
            text: "Привет!",
            time: "19:50",
            fromMe: false,
        },
    ],
    "3": [
        {
            id: "m4",
            text: "Пока!",
            time: "18:30",
            fromMe: false,
        },
    ],
};

export const Chat: React.FC = () => {
    const [chats, setChats] = useState<ChatMeta[]>(initialChats);
    const [messages, setMessages] = useState<{ [chatId: string]: Message[] }>(
        initialMessages,
    );
    const [activeChatId, setActiveChatId] = useState<string>(
        initialChats[0].id,
    );

    // Функция для отправки сообщения
    const handleSendMessage = (chatId: string, text: string) => {
        const newMessage: Message = {
            id: Date.now().toString(), // можно улучшить генерацию ID
            text,
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
            fromMe: true,
        };

        // Обновляем массив сообщений для нужного чата
        setMessages((prevMessages) => {
            const updated = prevMessages[chatId]
                ? [...prevMessages[chatId], newMessage]
                : [newMessage];
            return { ...prevMessages, [chatId]: updated };
        });

        // Обновляем список чатов: последнее сообщение
        setChats((prevChats) =>
            prevChats.map((chat) =>
                chat.id === chatId
                    ? { ...chat, lastMessage: newMessage.text }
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
            />
        </div>
    );
};
