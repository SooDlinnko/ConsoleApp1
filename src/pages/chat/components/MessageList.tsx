import React from "react";
import styles from "../Chat.module.css";
import MessageItem from "./MessageItem";

interface Msg {
    id: string;
    text?: string;
    time?: string;
    fromMe?: boolean;
    dateSeparator?: string;
}

const fakeMessages: Msg[] = [
    { id: "d1", dateSeparator: "12 декабря 2020" },
    {
        id: "m1",
        text: "Сообщение Сообщение Сообщение",
        time: "20:00",
        fromMe: false,
    },
    { id: "m2", text: "Сообщение Сообщение", time: "20:00", fromMe: true },
    { id: "m3", text: "Сообщение сообщ…", time: "20:01", fromMe: false },
    { id: "d2", dateSeparator: "2 апреля" },
    { id: "m4", text: "Новое сообщение", time: "00:01", fromMe: true },
];

const MessageList: React.FC = () => (
    <div className={styles.messages}>
        {fakeMessages.map((msg) =>
            msg.dateSeparator ? (
                <div key={msg.id} className={styles.dateSeparator}>
                    {msg.dateSeparator}
                </div>
            ) : (
                <MessageItem
                    key={msg.id}
                    msg={msg as Required<Pick<Msg, "text" | "time" | "fromMe">>}
                />
            ),
        )}
    </div>
);

export default MessageList;
