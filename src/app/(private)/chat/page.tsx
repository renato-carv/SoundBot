"use client";

import { useState, useRef, useEffect } from "react";
import ChatHeader from "@/app/(private)/chat/_components/header/header";
import MessageList from "@/app/(private)/chat/_components/messages/messages";
import ChatInput from "@/app/(private)/chat/_components/input/input";
import { useForm } from "react-hook-form";
import styles from "./styles.module.css";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatForm {
  message: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Olá! Sou o SoundBot, seu assistente musical. Como posso te ajudar hoje?",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ChatForm>();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    reset();
    setIsLoading(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Esta é uma resposta simulada. Em breve, conectarei com a IA real!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const onSubmit = async (data: ChatForm) => {
    await handleSendMessage(data.message);
  };

  const handleExampleClick = (example: string) => {
    handleSendMessage(example);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div className={styles.container}>
      <ChatHeader />
      <MessageList
        messages={messages}
        isLoading={isLoading}
        ref={scrollRef}
        onExampleClick={handleExampleClick}
      />
      <ChatInput
        register={register}
        onKeyPress={handleKeyPress}
        onSubmit={handleSubmit(onSubmit)}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
