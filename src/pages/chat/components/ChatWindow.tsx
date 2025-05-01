// ChatWindow.tsx
import React from "react";
import { ChatMeta, Message } from "../Chat";
import styles from "../Chat.module.css";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

interface Props {
    chatMeta: ChatMeta;
    messages: Message[];
    onSendMessage: (chatId: string, text: string) => void;
}

const ChatWindow: React.FC<Props> = ({ chatMeta, messages, onSendMessage }) => (
    <div className={styles.window}>
        <ChatHeader name={chatMeta.name} avatar={chatMeta.avatar} />
        <MessageList messages={messages} />
        <MessageInput chatId={chatMeta.id} onSendMessage={onSendMessage} />
    </div>
);

export default ChatWindow;
