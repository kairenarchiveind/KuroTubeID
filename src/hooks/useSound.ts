import { useCallback, useEffect, useState } from 'react';
import { Difficulty, SoundKey } from '../config/sfxConfig';
import {
  AchievementBatchItem,
  SfxLoadingState,
  SfxSettingsSnapshot,
  playFriendAcceptedSFX as triggerFriendAcceptedSFX,
  soundManager,
} from '../services/soundManager';

export function useSound() {
  const [settings, setSettings] = useState<SfxSettingsSnapshot>(() => soundManager.getSettings());
  const [loadingState, setLoadingState] = useState<SfxLoadingState>(() =>
    soundManager.getLoadingState()
  );

  useEffect(() => {
    const unsubSettings = soundManager.subscribeSettings(setSettings);
    const unsubLoading = soundManager.subscribeLoadingState(setLoadingState);
    return () => {
      unsubSettings();
      unsubLoading();
    };
  }, []);

  const playSound = useCallback((sound: SoundKey) => {
    soundManager.playSound(sound);
  }, []);

  const playRegular = useCallback(() => {
    soundManager.playRegular();
  }, []);

  const playNavigation = useCallback(() => {
    soundManager.playNavigation();
  }, []);

  const playConfirm = useCallback(() => {
    soundManager.playConfirm();
  }, []);

  const playCancel = useCallback(() => {
    soundManager.playCancel();
  }, []);

  const playToggleOn = useCallback(() => {
    soundManager.playToggleOn();
  }, []);

  const playToggleOff = useCallback(() => {
    soundManager.playToggleOff();
  }, []);

  const playSend = useCallback(() => {
    soundManager.playSend();
  }, []);

  const playReceive = useCallback(() => {
    soundManager.playReceive();
  }, []);

  const playNotification = useCallback(() => {
    soundManager.playNotification();
  }, []);

  const playFriendAccepted = useCallback(() => {
    soundManager.playFriendAccepted();
  }, []);

  const playFriendAcceptedSFX = useCallback(() => {
    triggerFriendAcceptedSFX();
  }, []);

  const playAchievement = useCallback((level: Difficulty) => {
    soundManager.playAchievement(level);
  }, []);

  const playAchievementSound = useCallback((difficulty: Difficulty) => {
    soundManager.playAchievementSound(difficulty);
  }, []);

  const playAchievementBatch = useCallback((items: AchievementBatchItem[]) => {
    soundManager.playAchievementBatch(items);
  }, []);

  const setEnabled = useCallback((enabled: boolean) => {
    soundManager.setEnabled(enabled);
  }, []);

  const setMasterVolume = useCallback((volume: number) => {
    soundManager.setMasterVolume(volume);
  }, []);

  return {
    playSound,
    playRegular,
    playNavigation,
    playConfirm,
    playCancel,
    playToggleOn,
    playToggleOff,
    playSend,
    playReceive,
    playNotification,
    playFriendAccepted,
    playFriendAcceptedSFX,
    playAchievement,
    playAchievementSound,
    playAchievementBatch,
    enabled: settings.enabled,
    masterVolume: settings.masterVolume,
    deviceVolumeRatio: settings.deviceVolumeRatio,
    deviceBoostMultiplier: settings.deviceBoostMultiplier,
    setEnabled,
    setMasterVolume,
    loadingState,
  };
}
