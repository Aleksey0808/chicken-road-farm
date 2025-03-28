import React, { createContext, useContext, useState, useEffect } from 'react';
import { Audio } from 'expo-av';

const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
  const [music, setMusic] = useState(null);
  const [isMusicOn, setIsMusicOn] = useState(false); 

  const playMusic = async () => {
    if (music) return;  
    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/music/lofi-boy-night-waves-lofi-relax-instrumental-278248.mp3'),
      { isLooping: true }
    );
    setMusic(sound);
    if (isMusicOn) {
      await sound.playAsync();
    }
  };

  const stopMusic = async () => {
    if (music) {
      await music.stopAsync();
      await music.unloadAsync();
      setMusic(null);
    }
  };

  useEffect(() => {
    if (isMusicOn) {
      playMusic();
    } else {
      stopMusic();
    }

    return () => {
      if (music) music.unloadAsync();
    };
  }, [isMusicOn]);

  return (
    <SoundContext.Provider value={{ playMusic, stopMusic, isMusicOn, setIsMusicOn }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);