// MessageList.tsx
import React, { useEffect, useRef } from "react";
import styles from "../Chat.module.css";
import MessageItem from "./MessageItem";
import { Message } from "../Chat";

interface Props {
    messages: Message[];
}

function formatDateLabel(rawDate: string): string {
    const d = new Date(rawDate);
    const options: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
    };
    return d.toLocaleDateString("ru-RU", options);
}

const MessageList: React.FC<Props> = ({ messages }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    let lastDate: string | null = null;

    // После каждого рендера, когда messages изменились — скроллим вниз
    useEffect(() => {
        const el = containerRef.current;
        if (el) {
            // Прокрутить в самый низ
            el.scrollTop = el.scrollHeight;
        }
    }, [messages]);

    return (
        <div className={styles.messages} ref={containerRef}>
            {messages.map((msg) => {
                const msgDate = msg.dateISO;
                const showSeparator = lastDate !== msgDate;
                lastDate = msgDate;

                return (
                    <React.Fragment key={msg.id}>
                        {showSeparator && (
                            <div className={styles.dateSeparator}>
                                {formatDateLabel(msgDate)}
                            </div>
                        )}
                        <MessageItem msg={msg} />
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default MessageList;
