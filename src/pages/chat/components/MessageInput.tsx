// MessageInput.tsx
import React, { useState } from "react";
import styles from "../Chat.module.css";

interface Props {
    chatId: string;
    onSendMessage: (chatId: string, text: string) => void;
}

const MessageInput: React.FC<Props> = ({ chatId, onSendMessage }) => {
    const [text, setText] = useState<string>("");

    const handleSend = () => {
        if (text.trim()) {
            onSendMessage(chatId, text.trim());
            setText("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    return (
        <div className={styles.inputArea}>
            <img src="./src/assets/icon/add-data.png" alt="Attach" />
            <input
                type="text"
                placeholder="Сообщение"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown} // Обработчик нажатия клавиш
            />
            <img src="./src/assets/icon/emojis.png" alt="Emoji" />
            <button onClick={handleSend} disabled={!text.trim()}>
                <img src="./src/assets/icon/send.png" alt="Send" />
            </button>
        </div>
    );
};

export default MessageInput;
