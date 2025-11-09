// app/(private)/chat/_components/header/header.tsx
import styles from "./styles.module.css";
import Image from "next/image";
import logo from "@/assets/logo.svg";

export default function ChatHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <div className={styles.logoImage}>
            <Image
                src={logo}
                alt="SoundBot"
                width={160}  
                height={160} 
            />
          </div>
        </div>
      </div>
    </header>
  );
}