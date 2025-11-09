// app/(private)/chat/_components/input/input.tsx
import { UseFormRegister } from 'react-hook-form';
import { useRef, useEffect, useState } from 'react';
import { FiSend } from 'react-icons/fi';
import styles from './styles.module.css';

interface ChatForm {
  message: string;
}

interface ChatInputProps {
  register: UseFormRegister<ChatForm>;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function ChatInput({ register, onKeyPress, onSubmit, isSubmitting }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isEmpty, setIsEmpty] = useState(true);
  
  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, []);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isEmpty) {
      e.preventDefault();
      onKeyPress(e);
    }
  };

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    adjustTextareaHeight();
    // Atualiza o estado baseado no conteúdo do textarea
    setIsEmpty(!e.currentTarget.value.trim());
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <form onSubmit={onSubmit} className={styles.form}>
          <div className={styles.inputContainer}>
            <textarea
              {...register('message', { 
                required: true,
              })}
              ref={(e) => {
                if (e) {
                  textareaRef.current = e;
                  // Verifica o estado inicial
                  setIsEmpty(!e.value?.trim());
                }
                register('message').ref(e);
              }}
              onKeyDown={handleKeyPress}
              onInput={handleInput}
              placeholder="Digite sua mensagem..."
              className={styles.textarea}
              disabled={isSubmitting}
              rows={1}
            />
            <button 
              type="submit"
              disabled={isSubmitting || isEmpty}
              className={styles.button}
            >
              <FiSend className={styles.icon} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}