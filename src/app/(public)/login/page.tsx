"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import logo from "@/assets/logo.svg";
import Image from "next/image";
import styles from "./styles.module.css";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    console.log("Login:", data);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    reset();
  };

  return (
    <div className={styles.container}>
      {/* Fundo animado */}
      <div className={styles.background}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
      </div>

      <div className={styles.content}>
        {/* Logo */}
        <div className={styles.logoContainer}>
          <Image
            src={logo}
            alt="SoundBot Logo"
            className={styles.logo}
          />
        </div>

        {/* Card */}
        <div className={styles.card}>
          <div className={styles.header}>
            <h1 className={styles.title}>
              Bem-vindo ao SoundBot
            </h1>
            <p className={styles.subtitle}>
              Descubra músicas perfeitas para você com IA
            </p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="seu@email.com"
                required
                {...register("email")}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <div className={styles.passwordHeader}>
                <label htmlFor="password" className={styles.label}>
                  Senha
                </label>
                <button
                  type="button"
                  className={styles.forgotPassword}
                >
                  Esqueceu a senha?
                </button>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                {...register("password")}
                className={styles.input}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={styles.submitButton}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className={styles.footer}>
            Ao continuar, você concorda com nossos{" "}
            <button className={styles.footerButton}>
              Termos de Serviço
            </button>{" "}
            e{" "}
            <button className={styles.footerButton}>
              Política de Privacidade
            </button>
            .
          </p>
        </div>
      </div>
    </div>
  );
}