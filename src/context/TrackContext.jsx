import { createContext, useContext, useEffect, useState } from 'react';

const TrackContext = createContext(null);

function getInitialTrack() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const track = params.get('track');
    if (track === 'cyber' || track === 'fullstack') {
      return track;
    }
  }
  return 'cyber';
}

export function TrackProvider({ children }) {
  const [activeTrack, setActiveTrackState] = useState(getInitialTrack);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved ? saved === 'dark' : true;
    }
    return true;
  });

  const setActiveTrack = (nextTrack) => {
    setActiveTrackState(nextTrack);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('track', nextTrack);
      window.history.replaceState({}, '', url.toString());
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTrack = () => {
    setActiveTrack(activeTrack === 'cyber' ? 'fullstack' : 'cyber');
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <TrackContext.Provider
      value={{ activeTrack, setActiveTrack, toggleTrack, darkMode, toggleDarkMode }}
    >
      {children}
    </TrackContext.Provider>
  );
}

export function useTrack() {
  const ctx = useContext(TrackContext);
  if (!ctx) {
    throw new Error('useTrack must be used within a TrackProvider');
  }
  return ctx;
}
