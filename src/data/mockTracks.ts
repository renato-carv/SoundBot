// src/data/mockTracks.ts
import { Track } from '@/types/spotify';

export const mockTracks: Track[] = [
  {
    id: "1",
    name: "Blinding Lights",
    artists: [{ name: "The Weeknd" }],
    album: {
      name: "After Hours",
      images: [
        { 
          // URL real de imagem do Spotify
          url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
          height: 640,
          width: 640
        },
        { 
          url: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36", 
          height: 300,
          width: 300
        },
        { 
          url: "https://i.scdn.co/image/ab67616d000048518863bc11d2aa12b54f5aeb36",
          height: 64,
          width: 64
        }
      ]
    },
    preview_url: "https://p.scdn.co/mp3-preview/fa2e36c4872c29d2b26b0b2a36b3b8e9e9c8e8e9",
    external_urls: {
      spotify: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b"
    },
    duration_ms: 200000
  },
  {
    id: "2",
    name: "Save Your Tears",
    artists: [{ name: "The Weeknd" }],
    album: {
      name: "After Hours",
      images: [
        { 
          url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
          height: 640,
          width: 640
        },
        { 
          url: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
          height: 300,
          width: 300
        },
        { 
          url: "https://i.scdn.co/image/ab67616d000048518863bc11d2aa12b54f5aeb36",
          height: 64,
          width: 64
        }
      ]
    },
    preview_url: "https://p.scdn.co/mp3-preview/fa2e36c4872c29d2b26b0b2a36b3b8e9e9c8e8e9",
    external_urls: {
      spotify: "https://open.spotify.com/track/5QO79kh1waicV47BqGRL3g"
    },
    duration_ms: 215000
  },
  {
    id: "3", 
    name: "Levitating",
    artists: [{ name: "Dua Lipa" }],
    album: {
      name: "Future Nostalgia",
      images: [
        { 
          url: "https://i.scdn.co/image/ab67616d0000b2732a038d3bf875d23e4aeaa84e",
          height: 640,
          width: 640
        },
        { 
          url: "https://i.scdn.co/image/ab67616d00001e022a038d3bf875d23e4aeaa84e",
          height: 300,
          width: 300
        },
        { 
          url: "https://i.scdn.co/image/ab67616d000048512a038d3bf875d23e4aeaa84e",
          height: 64,
          width: 64
        }
      ]
    },
    preview_url: null,
    external_urls: {
      spotify: "https://open.spotify.com/track/39LLxExYz6ewLAcYrzQQyP"
    },
    duration_ms: 203000
  }
];