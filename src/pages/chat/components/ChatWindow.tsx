import React from "react";
import { ChatMeta } from "../Chat";
import styles from "../Chat.module.css";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

interface Props {
    chatMeta: ChatMeta;
}

const ChatWindow: React.FC<Props> = ({ chatMeta }) => (
    <div className={styles.window}>
        <ChatHeader name={chatMeta.name} avatar={chatMeta.avatar} />
        <MessageList />
        <MessageInput />
    </div>
);

export default ChatWindow;
