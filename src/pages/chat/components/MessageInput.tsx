// MessageInput.tsx
import React, { useState, useRef, useEffect } from "react";
import styles from "../Chat.module.css";

interface Props {
    chatId: string;
    onSendMessage: (chatId: string, text: string) => void;
    userAvatar: string;
}

const MessageInput: React.FC<Props> = ({ chatId, onSendMessage }) => {
    const [text, setText] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const ta = textareaRef.current;
        if (ta) {
            ta.style.height = "auto";
            ta.style.height = ta.scrollHeight + "px";
        }
    }, [text]);

    const handleSend = () => {
        if (text.trim()) {
            onSendMessage(chatId, text.trim());
            setText("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.inputArea}>
            <img src="./src/assets/icon/add-data.png" alt="Attach" />
            <textarea
                ref={textareaRef}
                className={styles.textarea}
                placeholder="Сообщение"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <img src="./src/assets/icon/emojis.png" alt="Emoji" />
            <button onClick={handleSend} disabled={!text.trim()}>
                <img src="./src/assets/icon/send.png" alt="Send" />
            </button>
        </div>
    );
};

export default MessageInput;
