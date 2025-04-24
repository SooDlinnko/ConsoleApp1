import React, { useState } from "react";
import styles from "../Chat.module.css";

const MessageInput: React.FC = () => {
    const [text, setText] = useState<string>("");

    return (
        <div className={styles.inputArea}>
            <img src="./src/assets/icon/add-data.png" alt="Attach" />
            <input
                type="text"
                placeholder="Сообщение"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <img src="./src/assets/icon/emojis.png" alt="Emoji" />
            <button disabled={!text.trim()}>
                <img src="./src/assets/icon/send.png" alt="Send" />
            </button>
        </div>
    );
};

export default MessageInput;
