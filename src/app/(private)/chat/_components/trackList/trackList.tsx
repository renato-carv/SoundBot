// app/(private)/chat/_components/trackList/trackList.tsx
import TrackCard from '../trackCard/trackCard';
import styles from './styles.module.css';

interface TrackListProps {
  tracks: Array<any>; 
}

export default function TrackList({ tracks }: TrackListProps) {
  if (!tracks || tracks.length === 0) return null;

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {tracks.map((track, index) => (
          <TrackCard key={track.id || index} track={track} />
        ))}
      </div>
    </div>
  );
}