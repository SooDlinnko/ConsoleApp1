// MessageList.tsx
import React from "react";
import styles from "../Chat.module.css";
import MessageItem from "./MessageItem";
import { Message } from "../Chat";

interface Props {
    messages: Message[];
}

const MessageList: React.FC<Props> = ({ messages }) => (
    <div className={styles.messages}>
        {messages.map((msg) => (
            <MessageItem key={msg.id} msg={msg} />
        ))}
    </div>
);

export default MessageList;
