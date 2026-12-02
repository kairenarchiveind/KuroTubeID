import { PushService, PushNotificationPayload, Unsubscribe } from '../types';

export class LocalPushService implements PushService {
  private listeners: Set<(payload: PushNotificationPayload) => void> = new Set();

  async requestPermission(): Promise<'granted' | 'denied' | 'default'> {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        return perm;
      } catch (e) {
        return 'default';
      }
    }
    return 'default';
  }

  async sendNotification(payload: PushNotificationPayload): Promise<void> {
    this.listeners.forEach((fn) => {
      try {
        fn(payload);
      } catch (e) {}
    });

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(payload.title, {
          body: payload.body,
          icon: payload.icon || '/icon.png',
          tag: payload.tag
        });
      } catch (e) {}
    }
  }

  subscribe(callback: (payload: PushNotificationPayload) => void): Unsubscribe {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }
}
