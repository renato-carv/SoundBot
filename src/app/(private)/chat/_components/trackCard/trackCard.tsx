'use client';

import Image from 'next/image';
import { FiExternalLink, FiMusic } from 'react-icons/fi';
import styles from './styles.module.css';

interface TrackCardProps {
  track: {
    name: string;
    artists: Array<{ name: string }>;
    album: {
      name: string;
      images: Array<{ url: string }>;
    };
    external_urls: {
      spotify: string;
    };
  };
}

export default function TrackCard({ track }: TrackCardProps) {
  const imageUrl = track.album.images[0]?.url;
  const artistNames = track.artists.map(artist => artist.name).join(', ');

  return (
    <div className={styles.card}>
      {/* Imagem do álbum */}
      <div className={styles.imageContainer}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Capa do álbum ${track.album.name}`}
            width={80}
            height={80}
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholderImage}>
            <FiMusic size={24} />
          </div>
        )}
      </div>

      {/* Informações da música */}
      <div className={styles.info}>
        <h3 className={styles.trackName} title={track.name}>
          {track.name}
        </h3>
        <p className={styles.artist} title={artistNames}>
          {artistNames}
        </p>
        <p className={styles.album} title={track.album.name}>
          {track.album.name}
        </p>
      </div>

      {/* Link para o Spotify */}
      <a
        href={track.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.spotifyLink}
        aria-label="Abrir no Spotify"
      >
        <FiExternalLink size={18} />
      </a>
    </div>
  );
}
