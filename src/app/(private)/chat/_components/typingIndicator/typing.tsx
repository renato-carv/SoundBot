import styles from './styles.module.css';

export default function TypingIndicator() {
  return (
    <div className={styles.message}>
      <div className={styles.bubble}>
        <div className={styles.dots}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}