import { forwardRef } from "react";
import { Message } from "@/app/(private)/chat/page";
import MessageItem from "../messageItem/item";
import TypingIndicator from "../typingIndicator/typing";
import Welcome from "../welcome/welcome";
import styles from "./styles.module.css";

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  onExampleClick: (message: string) => void;
}

const MessageList = forwardRef<HTMLDivElement, MessageListProps>(
  ({ messages, isLoading, onExampleClick }, ref) => {
    const showWelcome =
      messages.length <= 1 && messages[0]?.role === "assistant";

    return (
      <div className={styles.messages} ref={ref}>
        <div className={styles.container}>
          {showWelcome ? (
            <Welcome onExampleClick={onExampleClick} />
          ) : (
            <>
              {messages.map((message) => (
                <MessageItem key={message.id} message={message} />
              ))}

              {isLoading && <TypingIndicator />}
            </>
          )}
        </div>
      </div>
    );
  }
);

MessageList.displayName = "MessageList";

export default MessageList;
