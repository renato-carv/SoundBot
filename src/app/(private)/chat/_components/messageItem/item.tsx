// app/(private)/chat/_components/messageItem/item.tsx
import { Message } from '@/app/(private)/chat/page';
import styles from './styles.module.css';
import { useTypewriter } from '@/app/(private)/chat/_hooks/typeWriter';
import { useEffect } from 'react';

interface MessageItemProps {
  message: Message;
  isTyping?: boolean;
  onTypingComplete?: () => void;
}

export default function MessageItem({ message, isTyping = false, onTypingComplete }: MessageItemProps) {
  const isUser = message.role === 'user';
  
  const { displayedText, isComplete } = useTypewriter(
    isTyping ? message.content : '', 
    10
  );

  useEffect(() => {
    if (isComplete && onTypingComplete) {
      onTypingComplete();
    }
  }, [isComplete, onTypingComplete]);

  const contentToShow = isTyping ? displayedText : message.content;
  const showCursor = isTyping && !isComplete;

  return (
    <div className={`${styles.message} ${isUser ? styles.user : styles.assistant}`}>
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.assistantBubble}`}>
        <p className={styles.content}>
          {contentToShow}
          {showCursor && (
            <span className={styles.cursor}>|</span>
          )}
        </p>
        {!isTyping && (
          <span className={styles.time}>
            {message.timestamp.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
    </div>
  );
}