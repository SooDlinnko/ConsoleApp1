import React from "react";
import { ChatMeta } from "../Chat";
import styles from "../Chat.module.css";
import ChatListItem from "./ChatListItem";

interface Props {
    chats: ChatMeta[];
    activeChatId: string;
    onSelectChat: (id: string) => void;
}

const ChatList: React.FC<Props> = ({ chats, activeChatId, onSelectChat }) => (
    <div className={styles.list}>
        {chats.map((chat) => (
            <ChatListItem
                key={chat.id}
                chat={chat}
                active={chat.id === activeChatId}
                onClick={() => onSelectChat(chat.id)}
            />
        ))}
    </div>
);

export default ChatList;
