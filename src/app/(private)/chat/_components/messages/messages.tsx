// app/(private)/chat/_components/messages/messages.tsx
import { forwardRef } from "react";
import { Message } from "@/app/(private)/chat/page";
import MessageItem from "../messageItem/item";
import TrackList from "../trackList/trackList";
import TypingIndicator from "../typingIndicator/typing";
import Welcome from "../welcome/welcome";
import styles from "./styles.module.css";

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  onExampleClick: (message: string) => void;
  typingMessageId?: string | null;
  onTypingComplete?: (messageId: string) => void;
}

const MessageList = forwardRef<HTMLDivElement, MessageListProps>(
  ({ messages, isLoading, onExampleClick, typingMessageId, onTypingComplete }, ref) => {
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
                <div key={message.id}>
                  <MessageItem 
                    message={message}
                    isTyping={message.id === typingMessageId}
                    onTypingComplete={() => onTypingComplete?.(message.id)}
                  />
                  
                  {/* Mostrar recomendações após a mensagem do assistente */}
                  {message.role === 'assistant' && message.recommendations && (
                    <div className={styles.recommendations}>
                      <TrackList 
                        tracks={message.recommendations} 
                      />
                    </div>
                  )}
                </div>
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