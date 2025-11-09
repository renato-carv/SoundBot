import styles from './styles.module.css';
import Image from 'next/image';
import botSvg from '@/assets/bot.svg'; // ou substitua pela logo, ex: logo.svg

interface WelcomeProps {
  onExampleClick: (message: string) => void;
}

export default function Welcome({ onExampleClick }: WelcomeProps) {
  const examples = [
    "Me recomende músicas para estudar",
    "Quero ouvir algo animado para malhar", 
    "Sugira uma playlist para relaxar",
    "Me ajude a descobrir novos artistas"
  ];

  return (
    <div className={styles.welcome}>
      <div className={styles.content}>
        <div className={styles.avatarContainer}>
          <div className={styles.avatar}>
            <Image
              src={botSvg}
              alt="SoundBot"
              width={48}
              height={48}
              className={styles.avatarImage}
            />
          </div>
        </div>

        <h1 className={styles.title}>Como posso ajudá-lo?</h1>
        
        <div className={styles.examples}>
          <div className={styles.examplesGrid}>
            {examples.map((example, index) => (
              <button
                key={index}
                className={styles.exampleButton}
                onClick={() => onExampleClick(example)}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
