"use client";

import { useState, useRef, useEffect } from "react";
import ChatHeader from "@/app/(private)/chat/_components/header/header";
import TrackList from "@/app/(private)/chat/_components/trackList/trackList";
import { mockTracks } from "@/data/mockTracks";
import MessageList from "@/app/(private)/chat/_components/messages/messages";
import ChatInput from "@/app/(private)/chat/_components/input/input";
import { useForm } from "react-hook-form";
import styles from "./styles.module.css";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  recommendations?: any[];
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
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showMockTracks, setShowMockTracks] = useState(false);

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
  }, [messages, typingMessageId]);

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

    // Simula a resposta da API (substituir por api real)
    setTimeout(() => {
      const assistantMessageId = (Date.now() + 1).toString();
      const responseContent =
        "Esta é uma resposta simulada com efeito de digitação! Em breve, conectarei com a IA real para fornecer recomendações musicais personalizadas.";

      // Cria a mensagem do assistente com o conteúdo completo
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setTypingMessageId(assistantMessageId);
      setIsLoading(false);
    }, 1000);
  };

  const handleTypingComplete = (messageId: string) => {
    if (messageId === typingMessageId) {
      setTypingMessageId(null);
    }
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

  // Função para mostrar tracks mockadas
  const handleShowMockTracks = () => {
    const mockMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: "Aqui estão algumas recomendações musicais para você! 🎵",
      timestamp: new Date(),
      recommendations: mockTracks,
    };

    setMessages((prev) => [...prev, mockMessage]);
    setShowMockTracks(true);
  };

  return (
    <div className={styles.container}>
      <ChatHeader />

      <div
        style={{
          position: "fixed",
          top: "100px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        <button
          onClick={handleShowMockTracks}
          style={{
            padding: "10px 16px",
            background: "linear-gradient(135deg, #ec4899 0%, #a855f7 100%)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          Testar Cards
        </button>
      </div>

      <MessageList
        messages={messages}
        isLoading={isLoading}
        ref={scrollRef}
        onExampleClick={handleExampleClick}
        typingMessageId={typingMessageId}
        onTypingComplete={handleTypingComplete}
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
